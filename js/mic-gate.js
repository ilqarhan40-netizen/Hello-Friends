// ============================================================
// MODULE: UNIVERSAL VOCAL MIC GATE & ANTI-ECHO (js/mic-gate.js v3)
// - Высокая вокальная чувствительность (эффект студийного/сценического микрофона)
// - Бесконфликтная синхронизация с js/voice.js и js/microphones.js
// - Один общий AudioContext для стабильной работы на планшетах/Android
// - Работает во всех комнатах: чаты, Сообщества, звонки, конференции, Live
// ============================================================

(function () {
    'use strict';

    if (window.HF_MIC_GATE) return;

    const STATE = {
        activeBlocks: new Map(), // key -> expiryTs (исключает двойную блокировку и залипания)
        blockUntilTs: 0,
        recentPlaybackTexts: [],
        recentCommittedPhrases: [],
        activeRecognition: null,
        sensitivity: 'normal' // 'soft' | 'normal' (вокальная чувствительность) | 'strict'
    };

    // Общий AudioContext, разблокируемый при первом касании (защита от блокировки на планшетах)
    let sharedAudioCtx = null;

    function getSharedAudioContext() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
            try { sharedAudioCtx = new AudioCtx(); } catch (e) { return null; }
        }
        return sharedAudioCtx;
    }

    function unlockSharedAudioContext() {
        const ctx = getSharedAudioContext();
        if (ctx && ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
    }

    ['pointerdown', 'touchstart', 'click'].forEach(evt => {
        document.addEventListener(evt, unlockSharedAudioContext, { passive: true });
    });

    // --- 1. ТЕКСТОВЫЕ ФИЛЬТРЫ (АНТИ-ЭХО И АНТИ-ДУБЛЬ) ---
    function normText(str) {
        return String(str || '')
            .toLowerCase()
            .replace(/[^\p{L}\p{N}\s]/gu, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function isCJK(str) {
        return /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(str);
    }

    function pruneQueues() {
        const now = Date.now();
        STATE.recentPlaybackTexts = STATE.recentPlaybackTexts.filter(x => (now - x.ts) < 15000);
        STATE.recentCommittedPhrases = STATE.recentCommittedPhrases.filter(x => (now - x.ts) < 6000);
        for (const [k, exp] of STATE.activeBlocks.entries()) {
            if (now > exp) STATE.activeBlocks.delete(k);
        }
    }

    function wordOverlapRatio(aNorm, bNorm) {
        if (!aNorm || !bNorm) return 0;
        if (aNorm === bNorm) return 1;
        if (aNorm.length >= 6 && (bNorm.includes(aNorm) || aNorm.includes(bNorm))) return 0.9;

        const aWords = aNorm.split(' ').filter(w => w.length >= 2);
        const bSet = new Set(bNorm.split(' ').filter(w => w.length >= 2));
        if (!aWords.length || !bSet.size) return 0;

        let hits = 0;
        for (let i = 0; i < aWords.length; i++) {
            if (bSet.has(aWords[i])) hits++;
        }
        return hits / aWords.length;
    }

    function isPlaybackBlocked() {
        pruneQueues();
        return STATE.activeBlocks.size > 0 || Date.now() < STATE.blockUntilTs;
    }

    function isEchoOfPlayback(rawText) {
        const norm = normText(rawText);
        if (!norm) return true;
        pruneQueues();
        const now = Date.now();
        return STATE.recentPlaybackTexts.some(item => {
            if ((now - item.ts) > 13000) return false;
            return wordOverlapRatio(norm, item.norm) >= 0.55;
        });
    }

    function isRecentDuplicate(rawText, windowMs) {
        const norm = normText(rawText);
        if (!norm) return true;
        pruneQueues();
        const now = Date.now();
        return STATE.recentCommittedPhrases.some(item => {
            if ((now - item.ts) > windowMs) return false;
            if (item.norm === norm) return true;
            if (norm.length >= 6 && wordOverlapRatio(norm, item.norm) >= 0.88) return true;
            return false;
        });
    }

    function rememberCommittedPhrase(rawText) {
        const norm = normText(rawText);
        if (!norm) return;
        pruneQueues();
        STATE.recentCommittedPhrases.push({ norm, ts: Date.now() });
    }

    function blockForPlayback(spokenText, maxMs, sourceKey) {
        const key = sourceKey || 'tts';
        const safeMax = Math.max(1500, Math.min(30000, Number(maxMs) || 12000));
        STATE.activeBlocks.set(key, Date.now() + safeMax);

        const norm = normText(spokenText);
        if (norm) {
            pruneQueues();
            STATE.recentPlaybackTexts.push({ norm, ts: Date.now() });
        }
    }

    function unblockAfterPlayback(cooldownMs, sourceKey) {
        const key = sourceKey || 'tts';
        STATE.activeBlocks.delete(key);
        if (STATE.activeBlocks.size === 0) {
            const cd = (typeof cooldownMs === 'number') ? cooldownMs : 520;
            const until = Date.now() + cd;
            if (until > STATE.blockUntilTs) STATE.blockUntilTs = until;
        }
    }

    // Авто-блокировка при воспроизведении голосовых сообщений в любых <audio>
    let audioBlockSeq = 0;
    document.addEventListener('play', (e) => {
        const el = e.target;
        if (!el || el.tagName !== 'AUDIO') return;
        const src = String(el.currentSrc || el.src || '').toLowerCase();
        if (/(message|cash|email|missed|ringtone|calling)\.mp3/i.test(src)) return;
        if (!el._hfGateKey) {
            el._hfGateKey = 'audio_' + (++audioBlockSeq);
        }
        blockForPlayback('', 25000, el._hfGateKey);
    }, true);

    ['ended', 'pause', 'error'].forEach(evtName => {
        document.addEventListener(evtName, (e) => {
            const el = e.target;
            if (el && el.tagName === 'AUDIO' && el._hfGateKey) {
                unblockAfterPlayback(450, el._hfGateKey);
            }
        }, true);
    });

    // Бесконфликтный перехват speechSynthesis.speak и speechSynthesis.cancel
    if (window.speechSynthesis && typeof window.speechSynthesis.speak === 'function' && !window.speechSynthesis._hfGateHooked) {
        const origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
        const origCancel = window.speechSynthesis.cancel ? window.speechSynthesis.cancel.bind(window.speechSynthesis) : null;

        window.speechSynthesis.speak = function (utter) {
            if (utter && !utter._hfGateTracked) {
                utter._hfGateTracked = true;
                const txt = utter.text || '';
                const estMs = Math.max(4500, txt.length * 130);
                blockForPlayback(txt, estMs, 'tts');

                let released = false;
                const release = () => {
                    if (released) return;
                    released = true;
                    unblockAfterPlayback(520, 'tts');
                };

                const origEnd = utter.onend;
                const origErr = utter.onerror;
                utter.onend = function () {
                    release();
                    if (typeof origEnd === 'function') return origEnd.apply(this, arguments);
                };
                utter.onerror = function () {
                    release();
                    if (typeof origErr === 'function') return origErr.apply(this, arguments);
                };
            }
            return origSpeak(utter);
        };

        if (origCancel) {
            window.speechSynthesis.cancel = function () {
                unblockAfterPlayback(220, 'tts');
                return origCancel();
            };
        }

        window.speechSynthesis._hfGateHooked = true;
    }

    // --- 2. ОБЁРТКА ДЛЯ SpeechRecognition (ВСЕ КОМНАТЫ) ---
    const NativeSpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (NativeSpeechRec && !NativeSpeechRec._hfGateWrapped) {
        function GatedSpeechRecognition() {
            const nativeRec = new NativeSpeechRec();
            this._native = nativeRec;
            this._handlers = {};
            this._listeners = { result: [] };
            this._abortedByGate = false;

            const self = this;

            nativeRec.onresult = function (event) {
                if (self._abortedByGate || isPlaybackBlocked()) return;
                if (!event || !event.results || !event.results.length) return;

                let finalTxt = '';
                let interimTxt = '';
                let maxFinalConf = 0;

                for (let i = event.resultIndex || 0; i < event.results.length; i++) {
                    const res = event.results[i];
                    const alt = res && res[0];
                    if (!alt) continue;
                    const chunk = String(alt.transcript || '');
                    if (res.isFinal) {
                        finalTxt += ' ' + chunk;
                        if (typeof alt.confidence === 'number' && alt.confidence > maxFinalConf) {
                            maxFinalConf = alt.confidence;
                        }
                    } else {
                        interimTxt += ' ' + chunk;
                    }
                }

                finalTxt = finalTxt.trim();
                interimTxt = interimTxt.trim();

                if (finalTxt) {
                    const cleanNorm = normText(finalTxt);
                    if (!cleanNorm) return;
                    if (cleanNorm.length < 2 && !isCJK(cleanNorm)) return;
                    // Деликатный порог уверенности — пропускает даже тихий голос, отсекает явный шум
                    if (maxFinalConf > 0 && maxFinalConf < 0.20 && cleanNorm.length < 8) return;
                    if (isEchoOfPlayback(finalTxt)) return;
                    if (isRecentDuplicate(finalTxt, 1400)) return;

                    rememberCommittedPhrase(finalTxt);
                } else if (interimTxt) {
                    const cleanInterim = normText(interimTxt);
                    if (!cleanInterim) return;
                    if (isEchoOfPlayback(interimTxt)) return;
                    if (isRecentDuplicate(interimTxt, 1000)) return;
                } else {
                    return;
                }

                if (typeof self._handlers.onresult === 'function') {
                    self._handlers.onresult.call(self, event);
                }
                self._listeners.result.forEach(fn => {
                    try { fn.call(self, event); } catch (e) {}
                });
            };

            ['onstart', 'onaudiostart', 'onsoundstart', 'onspeechstart', 'onspeechend', 'onsoundend', 'onaudioend', 'onnomatch', 'onerror', 'onend'].forEach(prop => {
                nativeRec[prop] = function () {
                    if (prop === 'onend' && STATE.activeRecognition === self) {
                        STATE.activeRecognition = null;
                    }
                    if (self._abortedByGate && prop !== 'onend') return;
                    if (typeof self._handlers[prop] === 'function') {
                        return self._handlers[prop].apply(self, arguments);
                    }
                };
            });
        }

        ['lang', 'continuous', 'interimResults', 'maxAlternatives', 'grammars'].forEach(prop => {
            Object.defineProperty(GatedSpeechRecognition.prototype, prop, {
                get() { return this._native[prop]; },
                set(v) { this._native[prop] = v; }
            });
        });

        ['onresult', 'onstart', 'onaudiostart', 'onsoundstart', 'onspeechstart', 'onspeechend', 'onsoundend', 'onaudioend', 'onnomatch', 'onerror', 'onend'].forEach(prop => {
            Object.defineProperty(GatedSpeechRecognition.prototype, prop, {
                get() { return this._handlers[prop] || null; },
                set(fn) { this._handlers[prop] = (typeof fn === 'function') ? fn : null; }
            });
        });

        GatedSpeechRecognition.prototype.start = function () {
            if (STATE.activeRecognition && STATE.activeRecognition !== this) {
                try {
                    STATE.activeRecognition._abortedByGate = true;
                    STATE.activeRecognition._native.abort();
                } catch (e) {}
            }
            this._abortedByGate = false;
            STATE.activeRecognition = this;
            return this._native.start();
        };

        GatedSpeechRecognition.prototype.stop = function () {
            if (STATE.activeRecognition === this) STATE.activeRecognition = null;
            if (!this._handlers.onresult && !this._handlers.onend) {
                this._abortedByGate = true;
                try { return this._native.abort(); } catch (e) {}
            }
            return this._native.stop();
        };

        GatedSpeechRecognition.prototype.abort = function () {
            this._abortedByGate = true;
            if (STATE.activeRecognition === this) STATE.activeRecognition = null;
            return this._native.abort();
        };

        GatedSpeechRecognition.prototype.addEventListener = function (type, fn, opts) {
            if (type === 'result' && typeof fn === 'function') {
                this._listeners.result.push(fn);
                return;
            }
            return this._native.addEventListener(type, fn, opts);
        };

        GatedSpeechRecognition.prototype.removeEventListener = function (type, fn, opts) {
            if (type === 'result') {
                this._listeners.result = this._listeners.result.filter(f => f !== fn);
                return;
            }
            return this._native.removeEventListener(type, fn, opts);
        };

        GatedSpeechRecognition._hfGateWrapped = true;
        if (window.SpeechRecognition) window.SpeechRecognition = GatedSpeechRecognition;
        if (window.webkitSpeechRecognition) window.webkitSpeechRecognition = GatedSpeechRecognition;
    }

    // --- 3. АППАРАТНОЕ ШУМО- И ЭХОПОДАВЛЕНИЕ ДЛЯ ВСЕХ getUserMedia ---
    function buildCleanAudioConstraints(rawAudio) {
        const base = {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
            channelCount: 1,
            googEchoCancellation: true,
            googAutoGainControl: true,
            googNoiseSuppression: true,
            googHighpassFilter: true,
            googTypingNoiseDetection: true
        };
        if (rawAudio === true) return base;
        if (rawAudio && typeof rawAudio === 'object') {
            return Object.assign({}, base, rawAudio, {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
            });
        }
        return rawAudio;
    }

    const origGetUserMedia = (navigator.mediaDevices && navigator.mediaDevices.getUserMedia)
        ? navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices)
        : null;

    if (origGetUserMedia && !navigator.mediaDevices._hfGateWrapped) {
        navigator.mediaDevices.getUserMedia = function (constraints) {
            if (constraints && constraints.audio) {
                const patched = Object.assign({}, constraints, {
                    audio: buildCleanAudioConstraints(constraints.audio)
                });
                return origGetUserMedia(patched).catch(() => origGetUserMedia(constraints));
            }
            return origGetUserMedia(constraints);
        };
        navigator.mediaDevices._hfGateWrapped = true;
    }

    // --- 4. ЧУВСТВИТЕЛЬНЫЙ ВОКАЛЬНЫЙ ТРАКТ + NOISE GATE ДЛЯ AGORA ---
    function getGateThresholds(noiseFloor) {
        if (STATE.sensitivity === 'strict') {
            return {
                open: Math.max(0.014, noiseFloor * 2.1 + 0.007),
                close: Math.max(0.008, noiseFloor * 1.4 + 0.004)
            };
        }
        if (STATE.sensitivity === 'soft') {
            return {
                open: Math.max(0.004, noiseFloor * 1.3 + 0.002),
                close: Math.max(0.002, noiseFloor * 1.05 + 0.001)
            };
        }
        // 'normal': высокая вокальная чувствительность — уверенно берёт тихую речь и шёпот, режет фон
        return {
            open: Math.max(0.006, noiseFloor * 1.45 + 0.003),
            close: Math.max(0.0035, noiseFloor * 1.15 + 0.0015)
        };
    }

    async function createVocalProcessedAgoraTrack(origCreateMicTrack, config) {
        const ctx = getSharedAudioContext();
        if (!ctx || !origGetUserMedia || !window.AgoraRTC || typeof window.AgoraRTC.createCustomAudioTrack !== 'function') {
            return origCreateMicTrack(config);
        }

        if (ctx.state === 'suspended') {
            try { await ctx.resume(); } catch (e) {}
        }
        if (ctx.state !== 'running') {
            return origCreateMicTrack(config);
        }

        const audioConstraints = buildCleanAudioConstraints(true);
        let rawStream = await origGetUserMedia({ audio: audioConstraints, video: false });

        // Вокальный тракт: срез гула (80 Гц) -> чёткость речи (2.6 кГц) -> срез шипения (6.5 кГц) ->
        // подъём тихого голоса (+3.2 дБ) -> мягкий студийный компрессор -> вокальный затвор
        const highpass = ctx.createBiquadFilter();
        highpass.type = 'highpass';
        highpass.frequency.value = 80;
        highpass.Q.value = 0.7;

        const presence = ctx.createBiquadFilter();
        presence.type = 'peaking';
        presence.frequency.value = 2600;
        presence.Q.value = 0.9;
        presence.gain.value = 2.5;

        const lowpass = ctx.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.value = 6500;
        lowpass.Q.value = 0.7;

        const softVoiceBoost = ctx.createGain();
        softVoiceBoost.gain.value = 1.45;

        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -32;
        compressor.knee.value = 24;
        compressor.ratio.value = 3.5;
        compressor.attack.value = 0.003;
        compressor.release.value = 0.16;

        const gateGain = ctx.createGain();
        gateGain.gain.value = 0.0;

        const dest = ctx.createMediaStreamDestination();

        // Ветка детектора голоса (140–3800 Гц): ловит тихую речь, игнорирует гул и стуки
        const detectBandpass = ctx.createBiquadFilter();
        detectBandpass.type = 'bandpass';
        detectBandpass.frequency.value = 900;
        detectBandpass.Q.value = 0.5;

        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;

        const silentSink = ctx.createGain();
        silentSink.gain.value = 0.0;

        highpass.connect(presence);
        presence.connect(lowpass);

        lowpass.connect(softVoiceBoost);
        softVoiceBoost.connect(compressor);
        compressor.connect(gateGain);
        gateGain.connect(dest);

        lowpass.connect(detectBandpass);
        detectBandpass.connect(analyser);
        analyser.connect(silentSink);
        silentSink.connect(dest);

        let sourceNode = ctx.createMediaStreamSource(rawStream);
        sourceNode.connect(highpass);

        const timeData = new Uint8Array(analyser.fftSize);
        let noiseFloor = 0.004;
        let isGateOpen = false;
        let lastVoiceTs = 0;
        let isDisposed = false;
        let isPausedByUser = false;

        const gateTimer = setInterval(() => {
            if (isDisposed || isPausedByUser) return;

            const now = ctx.currentTime;
            if (isPlaybackBlocked()) {
                if (isGateOpen) {
                    isGateOpen = false;
                    gateGain.gain.setTargetAtTime(0.0, now, 0.012);
                }
                return;
            }

            analyser.getByteTimeDomainData(timeData);
            let sumSq = 0;
            for (let i = 0; i < timeData.length; i++) {
                const v = (timeData[i] - 128) / 128;
                sumSq += v * v;
            }
            const rms = Math.sqrt(sumSq / timeData.length);

            // Автоподстройка под фон комнаты в тишине
            if (rms < noiseFloor) {
                noiseFloor = Math.max(0.0015, noiseFloor * 0.90 + rms * 0.10);
            } else if (!isGateOpen && rms < noiseFloor * 1.7) {
                noiseFloor = Math.min(0.06, noiseFloor * 0.992 + rms * 0.008);
            }

            const th = getGateThresholds(noiseFloor);
            const nowMs = Date.now();

            if (rms >= th.open) {
                lastVoiceTs = nowMs;
                if (!isGateOpen) {
                    isGateOpen = true;
                    gateGain.gain.setTargetAtTime(1.0, now, 0.004); // Мгновенное открытие на 4 мс
                }
            } else if (isGateOpen) {
                if (rms >= th.close) {
                    lastVoiceTs = nowMs;
                } else if ((nowMs - lastVoiceTs) > 550) {
                    // Заминка / пауза — плавный уход в тишину без обрезки тихих окончаний
                    isGateOpen = false;
                    gateGain.gain.setTargetAtTime(0.0, now, 0.075);
                }
            }
        }, 20);

        const outTrack = dest.stream.getAudioTracks()[0];
        const customTrack = await window.AgoraRTC.createCustomAudioTrack({
            mediaStreamTrack: outTrack,
            encoderConfig: 'speech_standard'
        });

        const stopRawHardware = () => {
            if (sourceNode) {
                try { sourceNode.disconnect(); } catch (e) {}
                sourceNode = null;
            }
            if (rawStream) {
                rawStream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} });
                rawStream = null;
            }
        };

        const origSetEnabled = customTrack.setEnabled ? customTrack.setEnabled.bind(customTrack) : null;
        if (origSetEnabled) {
            customTrack.setEnabled = async function (enabled) {
                if (!enabled) {
                    isPausedByUser = true;
                    isGateOpen = false;
                    try { gateGain.gain.setTargetAtTime(0.0, ctx.currentTime, 0.01); } catch (e) {}
                    stopRawHardware();
                    return origSetEnabled(false);
                } else {
                    isPausedByUser = false;
                    if (!rawStream && !isDisposed) {
                        try {
                            rawStream = await origGetUserMedia({ audio: audioConstraints, video: false });
                            if (ctx.state === 'suspended') await ctx.resume();
                            sourceNode = ctx.createMediaStreamSource(rawStream);
                            sourceNode.connect(highpass);
                        } catch (e) {}
                    }
                    return origSetEnabled(true);
                }
            };
        }

        const origSetMuted = customTrack.setMuted ? customTrack.setMuted.bind(customTrack) : null;
        if (origSetMuted) {
            customTrack.setMuted = async function (muted) {
                isPausedByUser = Boolean(muted);
                if (muted) {
                    isGateOpen = false;
                    try { gateGain.gain.setTargetAtTime(0.0, ctx.currentTime, 0.01); } catch (e) {}
                }
                return origSetMuted(muted);
            };
        }

        const origClose = customTrack.close ? customTrack.close.bind(customTrack) : null;
        customTrack.close = function () {
            isDisposed = true;
            clearInterval(gateTimer);
            stopRawHardware();
            [highpass, presence, lowpass, softVoiceBoost, compressor, gateGain, detectBandpass, analyser, silentSink].forEach(node => {
                try { node.disconnect(); } catch (e) {}
            });
            try { outTrack.stop(); } catch (e) {}
            if (origClose) return origClose();
        };

        return customTrack;
    }

    function patchAgoraSDK() {
        if (!window.AgoraRTC || typeof window.AgoraRTC.createMicrophoneAudioTrack !== 'function') return false;
        if (window.AgoraRTC._hfVocalGatePatched) return true;

        const origCreateMicTrack = window.AgoraRTC.createMicrophoneAudioTrack.bind(window.AgoraRTC);
        window.AgoraRTC.createMicrophoneAudioTrack = async function (config) {
            const safeConfig = Object.assign({ AEC: true, ANS: true, AGC: true }, config || {}, {
                AEC: true,
                ANS: true,
                AGC: true
            });
            try {
                return await createVocalProcessedAgoraTrack(origCreateMicTrack, safeConfig);
            } catch (err) {
                console.warn('Vocal gate fallback to native Agora AEC/ANS:', err);
                return origCreateMicTrack(safeConfig);
            }
        };

        window.AgoraRTC._hfVocalGatePatched = true;
        return true;
    }

    if (!patchAgoraSDK()) {
        let tries = 0;
        const agoraWatcher = setInterval(() => {
            tries++;
            if (patchAgoraSDK() || tries > 120) clearInterval(agoraWatcher);
        }, 300);
        window.addEventListener('load', patchAgoraSDK);
    }

    window.HF_MIC_GATE = {
        blockForPlayback,
        unblockAfterPlayback,
        isPlaybackBlocked,
        rememberCommittedPhrase,
        setSensitivity: function (mode) {
            if (mode === 'soft' || mode === 'normal' || mode === 'strict') {
                STATE.sensitivity = mode;
            }
        }
    };
})();
