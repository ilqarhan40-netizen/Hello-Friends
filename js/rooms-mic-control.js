// =========================================================================
// ФАЙЛ: js/rooms-mic-control.js
// Единый модуль для:
// - Локального Mute (только своё устройство: телефон, планшет, ноутбук, ПК)
//   в Видеоконференции (#conf-mute-btn) и Live (#live-mute-btn)
// - Анти-эхо / анти-дубля при прослушивании в Глобальном чате, Приватном чате
//   и во всех разделах/комнатах Сообществ (без вмешательства в calls.js)
// =========================================================================
(function () {
    'use strict';

    if (window.HF_ROOMS_MIC) return;

    const ECHO_RESUME_DELAY_MS = 650;
    const MUTE_DEBOUNCE_MS = 300;

    const state = {
        liveMuted: false,
        liveBusy: false,
        liveLastTap: 0,

        confMuted: false,
        confBusy: false,
        confLastTap: 0,

        playbackPausedMic: false,
        resumeTimer: null,
        trackedRecognitions: new WeakSet(),
        activeRecognitions: new Set(),
        mediaSnapshot: new WeakMap()
    };

    // ---------------------------------------------------------------------
    // 1. АНТИ-ДУБЛЬ ПРИ ПРОСЛУШИВАНИИ (Глобал, Приват, все Сообщества)
    // ---------------------------------------------------------------------
    function isCallRoomActive() {
        return Boolean(window.agoraClient || window.currentActiveCallType === 'video' || window.voiceFriend);
    }

    function abortAllSpeechRecognitions() {
        state.activeRecognitions.forEach((rec) => {
            try { rec.abort(); } catch (e) {}
        });

        // Перехватываем глобальные инстансы, если они лежат на window
        ['recognition', 'micRecognition', 'chatRecognition', 'communityRecognition', 'speechRec'].forEach((key) => {
            const inst = window[key];
            if (inst && typeof inst.abort === 'function') {
                try { inst.abort(); } catch (e) {}
            }
        });
    }

    function pauseForPlayback(holdMs = ECHO_RESUME_DELAY_MS) {
        if (isCallRoomActive()) return;
        clearTimeout(state.resumeTimer);
        state.playbackPausedMic = true;

        abortAllSpeechRecognitions();

        if (window.micGate && typeof window.micGate.pause === 'function') {
            try { window.micGate.pause(); } catch (e) {}
        }

        state.resumeTimer = setTimeout(() => {
            resumeAfterPlayback();
        }, Math.max(400, holdMs));
    }

    function resumeAfterPlayback() {
        clearTimeout(state.resumeTimer);
        state.resumeTimer = null;
        if (!state.playbackPausedMic) return;
        state.playbackPausedMic = false;

        if (window.micGate && typeof window.micGate.resume === 'function') {
            try { window.micGate.resume(); } catch (e) {}
        }
    }

    function hookSpeechRecognitionConstructor() {
        const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!Ctor || Ctor._hfRoomsMicHooked) return;

        function WrappedSpeechRecognition() {
            const inst = new Ctor();
            state.trackedRecognitions.add(inst);

            const origStart = inst.start.bind(inst);
            inst.start = function () {
                if (!isCallRoomActive() && state.playbackPausedMic) {
                    return;
                }
                state.activeRecognitions.add(inst);
                return origStart.apply(inst, arguments);
            };

            const origStop = inst.stop.bind(inst);
            inst.stop = function () {
                state.activeRecognitions.delete(inst);
                return origStop.apply(inst, arguments);
            };

            const origAbort = inst.abort.bind(inst);
            inst.abort = function () {
                state.activeRecognitions.delete(inst);
                return origAbort.apply(inst, arguments);
            };

            inst.addEventListener('end', () => {
                state.activeRecognitions.delete(inst);
            });
            inst.addEventListener('error', () => {
                state.activeRecognitions.delete(inst);
            });

            return inst;
        }

        WrappedSpeechRecognition.prototype = Ctor.prototype;
        WrappedSpeechRecognition._hfRoomsMicHooked = true;

        if (window.SpeechRecognition) window.SpeechRecognition = WrappedSpeechRecognition;
        if (window.webkitSpeechRecognition) window.webkitSpeechRecognition = WrappedSpeechRecognition;
    }

    function hookSpeechSynthesis() {
        const synth = window.speechSynthesis;
        if (!synth || synth._hfRoomsMicHooked) return;
        synth._hfRoomsMicHooked = true;

        const origSpeak = synth.speak.bind(synth);
        synth.speak = function (utterance) {
            if (!isCallRoomActive()) {
                pauseForPlayback(1200);
                if (utterance) {
                    const origEnd = utterance.onend;
                    const origErr = utterance.onerror;
                    const finish = () => {
                        clearTimeout(state.resumeTimer);
                        state.resumeTimer = setTimeout(resumeAfterPlayback, ECHO_RESUME_DELAY_MS);
                    };
                    utterance.onend = function (ev) {
                        finish();
                        if (typeof origEnd === 'function') origEnd.call(this, ev);
                    };
                    utterance.onerror = function (ev) {
                        finish();
                        if (typeof origErr === 'function') origErr.call(this, ev);
                    };
                }
            }
            return origSpeak.apply(synth, arguments);
        };
    }

    function hookHtmlMediaPlayback() {
        const origPlay = HTMLMediaElement.prototype.play;
        if (!origPlay || origPlay._hfRoomsMicHooked) return;

        HTMLMediaElement.prototype.play = function () {
            const el = this;
            if (!isCallRoomActive()) {
                // Игнорируем системные звуки звонков calls.js
                const src = String(el.currentSrc || el.src || '');
                const isRingSound = /ringtone|calling|missed/i.test(src);
                if (!isRingSound) {
                    pauseForPlayback(1200);
                    const onDone = () => {
                        el.removeEventListener('ended', onDone);
                        el.removeEventListener('pause', onDone);
                        clearTimeout(state.resumeTimer);
                        state.resumeTimer = setTimeout(resumeAfterPlayback, ECHO_RESUME_DELAY_MS);
                    };
                    el.addEventListener('ended', onDone, { once: true });
                    el.addEventListener('pause', onDone, { once: true });
                }
            }
            return origPlay.apply(el, arguments);
        };
        HTMLMediaElement.prototype.play._hfRoomsMicHooked = true;
    }

    // Дополнительно ловим клики по кнопкам озвучки / прослушивания в чатах и сообществах
    function bindPlaybackTriggers() {
        if (document._hfRoomsPlaybackBound) return;
        document._hfRoomsPlaybackBound = true;

        document.addEventListener('click', (e) => {
            if (isCallRoomActive()) return;
            const target = e.target.closest(
                '[onclick*="speak"], [onclick*="playAudio"], [onclick*="listen"], [onclick*="tts"], [onclick*="readAloud"], [data-action*="play"], [data-action*="speak"]'
            );
            if (target) {
                pauseForPlayback(1200);
            }
        }, true);
    }

    // ---------------------------------------------------------------------
    // 2. ОБЩИЙ ПОМОЩНИК ЛОКАЛЬНОГО MUTE ДЛЯ WEBRTC-ТРЕКА УСТРОЙСТВА
    // ---------------------------------------------------------------------
    async function setLocalTrackMuted(track, muted, allowUnmute) {
        if (!track) return;
        if (muted) {
            try {
                const mt = track.getMediaStreamTrack && track.getMediaStreamTrack();
                if (mt) mt.enabled = false;
            } catch (e) {}
            try {
                await track.setMuted(true);
            } catch (e) {
                try { await track.setEnabled(false); } catch (err) {}
            }
        } else if (allowUnmute) {
            try {
                if (typeof track.setEnabled === 'function' && track.enabled === false) {
                    await track.setEnabled(true);
                }
                await track.setMuted(false);
            } catch (e) {
                try { await track.setEnabled(true); } catch (err) {}
            }
            try {
                const mt = track.getMediaStreamTrack && track.getMediaStreamTrack();
                if (mt) mt.enabled = true;
            } catch (e) {}
        }
    }

    function paintMuteButton(btn, isMuted) {
        if (!btn) return;
        if (isMuted) {
            btn.className = 'w-[44px] h-[44px] rounded-full flex justify-center items-center text-xl transition';
            btn.style.backgroundColor = 'rgba(239, 68, 68, 0.22)';
            btn.style.color = '#f87171';
            btn.style.border = '1px solid rgba(239, 68, 68, 0.6)';
            btn.innerHTML = '<i class="fa-solid fa-microphone-slash"></i>';
        } else {
            btn.className = 'w-[44px] h-[44px] rounded-full bg-[#202c33] text-white flex justify-center items-center text-xl hover:bg-[#2a3942] transition';
            btn.style.backgroundColor = '';
            btn.style.color = '';
            btn.style.border = '';
            btn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
        }
    }

    // ---------------------------------------------------------------------
    // 3. ЛОКАЛЬНЫЙ MUTE В LIVE (HF_LIVE_ROOM)
    // ---------------------------------------------------------------------
    function mountLiveMuteBtn() {
        if (document.getElementById('live-mute-btn')) return;
        const hangup = document.getElementById('live-hangup-btn');
        if (!hangup || !hangup.parentNode) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'live-mute-btn';
        btn.title = 'Mute Mic';
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            window.toggleLiveMute();
        });
        hangup.parentNode.insertBefore(btn, hangup);
        paintMuteButton(btn, state.liveMuted);
    }

    async function applyLiveMute() {
        const LV = window.HF_LIVE_ROOM;
        if (!LV || !LV.localAudioTrack) return;
        await setLocalTrackMuted(LV.localAudioTrack, state.liveMuted, !LV.agoraPausedForTranslation);
    }

    window.toggleLiveMute = async function () {
        const now = Date.now();
        if (state.liveBusy || (now - state.liveLastTap) < MUTE_DEBOUNCE_MS) return;
        state.liveLastTap = now;
        state.liveBusy = true;
        try {
            state.liveMuted = !state.liveMuted;
            if (window.HF_LIVE_ROOM) window.HF_LIVE_ROOM.micMuted = state.liveMuted;
            paintMuteButton(document.getElementById('live-mute-btn'), state.liveMuted);

            if (state.liveMuted && window.HF_LIVE_ROOM && window.HF_LIVE_ROOM.micActive && typeof window.stopLiveRoomMic === 'function') {
                await window.stopLiveRoomMic(true);
            }
            await applyLiveMute();
        } finally {
            state.liveBusy = false;
        }
    };

    function wrapLiveRoomHooks() {
        if (typeof window.startLiveRoomMic === 'function' && !window.startLiveRoomMic._hfRoomsMuted) {
            const orig = window.startLiveRoomMic;
            window.startLiveRoomMic = async function () {
                if (state.liveMuted) {
                    state.liveMuted = false;
                    if (window.HF_LIVE_ROOM) window.HF_LIVE_ROOM.micMuted = false;
                    paintMuteButton(document.getElementById('live-mute-btn'), false);
                }
                return orig.apply(this, arguments);
            };
            window.startLiveRoomMic._hfRoomsMuted = true;
        }

        if (typeof window.stopLiveRoomMic === 'function' && !window.stopLiveRoomMic._hfRoomsMuted) {
            const orig = window.stopLiveRoomMic;
            window.stopLiveRoomMic = async function () {
                const res = await orig.apply(this, arguments);
                if (state.liveMuted) await applyLiveMute();
                return res;
            };
            window.stopLiveRoomMic._hfRoomsMuted = true;
        }

        if (typeof window.toggleLiveCamera === 'function' && !window.toggleLiveCamera._hfRoomsMuted) {
            const orig = window.toggleLiveCamera;
            window.toggleLiveCamera = async function () {
                const res = await orig.apply(this, arguments);
                if (state.liveMuted) await applyLiveMute();
                return res;
            };
            window.toggleLiveCamera._hfRoomsMuted = true;
        }

        if (typeof window.leaveLiveRoom === 'function' && !window.leaveLiveRoom._hfRoomsMuted) {
            const orig = window.leaveLiveRoom;
            window.leaveLiveRoom = async function () {
                state.liveMuted = false;
                if (window.HF_LIVE_ROOM) window.HF_LIVE_ROOM.micMuted = false;
                paintMuteButton(document.getElementById('live-mute-btn'), false);
                return orig.apply(this, arguments);
            };
            window.leaveLiveRoom._hfRoomsMuted = true;
        }
    }

    // ---------------------------------------------------------------------
    // 4. ЛОКАЛЬНЫЙ MUTE В ВИДЕОКОНФЕРЕНЦИИ (HF_CONF_ROOM)
    // ---------------------------------------------------------------------
    function mountConfMuteBtn() {
        if (document.getElementById('conf-mute-btn')) return;
        const page = document.getElementById('conference');
        if (!page) return;
        const hangup = (page.querySelector('.fa-phone-slash') ? page.querySelector('.fa-phone-slash').closest('button') : null)
            || page.querySelector('button[onclick*="leaveConference"]');
        if (!hangup || !hangup.parentNode) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'conf-mute-btn';
        btn.title = 'Mute Mic';
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            window.toggleConfMute();
        });
        hangup.parentNode.insertBefore(btn, hangup);
        paintMuteButton(btn, state.confMuted);
    }

    async function applyConfMute() {
        const CF = window.HF_CONF_ROOM;
        if (!CF || !CF.localAudioTrack) return;
        await setLocalTrackMuted(CF.localAudioTrack, state.confMuted, !CF.agoraPausedForTranslation);
    }

    window.toggleConfMute = async function () {
        const now = Date.now();
        if (state.confBusy || (now - state.confLastTap) < MUTE_DEBOUNCE_MS) return;
        state.confLastTap = now;
        state.confBusy = true;
        try {
            state.confMuted = !state.confMuted;
            if (window.HF_CONF_ROOM) window.HF_CONF_ROOM.micMuted = state.confMuted;
            paintMuteButton(document.getElementById('conf-mute-btn'), state.confMuted);

            if (state.confMuted && window.HF_CONF_ROOM && window.HF_CONF_ROOM.micActive && typeof window.stopConfRoomMic === 'function') {
                await window.stopConfRoomMic(true);
            }
            await applyConfMute();
        } finally {
            state.confBusy = false;
        }
    };

    function wrapConfRoomHooks() {
        if (typeof window.startConfRoomMic === 'function' && !window.startConfRoomMic._hfRoomsMuted) {
            const orig = window.startConfRoomMic;
            window.startConfRoomMic = async function () {
                if (state.confMuted) {
                    state.confMuted = false;
                    if (window.HF_CONF_ROOM) window.HF_CONF_ROOM.micMuted = false;
                    paintMuteButton(document.getElementById('conf-mute-btn'), false);
                }
                return orig.apply(this, arguments);
            };
            window.startConfRoomMic._hfRoomsMuted = true;
        }

        if (typeof window.stopConfRoomMic === 'function' && !window.stopConfRoomMic._hfRoomsMuted) {
            const orig = window.stopConfRoomMic;
            window.stopConfRoomMic = async function () {
                const res = await orig.apply(this, arguments);
                if (state.confMuted) await applyConfMute();
                return res;
            };
            window.stopConfRoomMic._hfRoomsMuted = true;
        }

        if (typeof window.leaveConferenceRoom === 'function' && !window.leaveConferenceRoom._hfRoomsMuted) {
            const orig = window.leaveConferenceRoom;
            window.leaveConferenceRoom = async function () {
                state.confMuted = false;
                if (window.HF_CONF_ROOM) window.HF_CONF_ROOM.micMuted = false;
                paintMuteButton(document.getElementById('conf-mute-btn'), false);
                return orig.apply(this, arguments);
            };
            window.leaveConferenceRoom._hfRoomsMuted = true;
        }
    }

    // ---------------------------------------------------------------------
    // 5. ФОНОВЫЙ СИНХРОН СОСТОЯНИЯ ДЛЯ ВСЕХ УСТРОЙСТВ
    // ---------------------------------------------------------------------
    function tick() {
        hookSpeechRecognitionConstructor();
        hookSpeechSynthesis();
        hookHtmlMediaPlayback();
        bindPlaybackTriggers();

        mountLiveMuteBtn();
        mountConfMuteBtn();
        wrapLiveRoomHooks();
        wrapConfRoomHooks();

        const LV = window.HF_LIVE_ROOM;
        if (LV) {
            if (!LV.isActive && state.liveMuted) {
                state.liveMuted = false;
                LV.micMuted = false;
                paintMuteButton(document.getElementById('live-mute-btn'), false);
            } else if (state.liveMuted && LV.localAudioTrack) {
                const mt = LV.localAudioTrack.getMediaStreamTrack && LV.localAudioTrack.getMediaStreamTrack();
                if ((mt && mt.enabled) || !LV.localAudioTrack.muted) applyLiveMute();
            }
        }

        const CF = window.HF_CONF_ROOM;
        if (CF) {
            if (!CF.isActive && state.confMuted) {
                state.confMuted = false;
                CF.micMuted = false;
                paintMuteButton(document.getElementById('conf-mute-btn'), false);
            } else if (state.confMuted && CF.localAudioTrack) {
                const mt = CF.localAudioTrack.getMediaStreamTrack && CF.localAudioTrack.getMediaStreamTrack();
                if ((mt && mt.enabled) || !CF.localAudioTrack.muted) applyConfMute();
            }
        }
    }

    window.HF_ROOMS_MIC = {
        pauseForPlayback,
        resumeAfterPlayback,
        toggleLiveMute: window.toggleLiveMute,
        toggleConfMute: window.toggleConfMute
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tick);
    } else {
        tick();
    }
    setInterval(tick, 500);
})();
