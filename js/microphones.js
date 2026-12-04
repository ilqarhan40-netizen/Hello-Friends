// ============================================================
// ЕДИНЫЙ МОДУЛЬ МИКРОФОНОВ (js/microphones.js v7 — FAST & SENSITIVE)
// 1. Меню 4 независимых комнат (Global / Private / Conference / Video-Audio)
// 2. Мгновенный отклик SpeechRecognition (interimResults насквозь, без задержки 2-го наговора)
// 3. Чистый штатный шумодав Agora (AEC/ANS/AGC) без глушения обычного голоса
// 4. Локальный Mute перед красной трубкой в Конференции и Live
// ============================================================

(function () {
    'use strict';

    // =========================================================================
    // ЧАСТЬ 1. МЕНЮ И ЯЗЫКИ 4 КОМНАТ (ДИЗАЙН БЕЗ ИЗМЕНЕНИЙ)
    // =========================================================================
    const HF_MIC_I18N = {
        en: { mic_lang_title: 'Mic Language', mic_lang_auto: '🤖 Auto (Profile)', voice_msg_ai: 'Voice Message (AI)', voice_text: 'Voice Text', room_global: '🌍 Global', room_private: '🔒 Private', room_conf: '🎥 Conference', room_video: '📞 Audio / Video', toast_saved: 'Saved for this room' },
        ru: { mic_lang_title: 'Язык микрофона', mic_lang_auto: '🤖 Авто (профиль)', voice_msg_ai: 'Голосовое (AI)', voice_text: 'Текст голосом', room_global: '🌍 Глобальный', room_private: '🔒 Приват', room_conf: '🎥 Конференция', room_video: '📞 Аудио / Видео', toast_saved: 'Сохранено для этой комнаты' },
        az: { mic_lang_title: 'Mikrofon dili', mic_lang_auto: '🤖 Avto (profil)', voice_msg_ai: 'Səsli mesaj (AI)', voice_text: 'Səslə mətn', room_global: '🌍 Qlobal', room_private: '🔒 Şəxsi', room_conf: '🎥 Konfrans', room_video: '📞 Audio / Video', toast_saved: 'Bu otaq üçün yadda saxlanıldı' },
        kk: { mic_lang_title: 'Микрофон тілі', mic_lang_auto: '🤖 Авто (профиль)', voice_msg_ai: 'Дауыстық хабар (AI)', voice_text: 'Дауыспен мәтін', room_global: '🌍 Ғаламдық', room_private: '🔒 Жеке', room_conf: '🎥 Конференция', room_video: '📞 Аудио / Бейне', toast_saved: 'Осы бөлме үшін сақталды' },
        tr: { mic_lang_title: 'Mikrofon dili', mic_lang_auto: '🤖 Otomatik (profil)', voice_msg_ai: 'Sesli Mesaj (AI)', voice_text: 'Sesle Metin', room_global: '🌍 Global', room_private: '🔒 Özel', room_conf: '🎥 Konferans', room_video: '📞 Ses / Video', toast_saved: 'Bu oda için kaydedildi' },
        de: { mic_lang_title: 'Mikrofonsprache', mic_lang_auto: '🤖 Auto (Profil)', voice_msg_ai: 'Sprachnachricht (AI)', voice_text: 'Sprache zu Text', room_global: '🌍 Global', room_private: '🔒 Privat', room_conf: '🎥 Konferenz', room_video: '📞 Audio / Video', toast_saved: 'Für diesen Raum gespeichert' },
        ar: { mic_lang_title: 'لغة الميكروفون', mic_lang_auto: '🤖 تلقائي (الملف)', voice_msg_ai: 'رسالة صوتية (AI)', voice_text: 'نص بالصوت', room_global: '🌍 عام', room_private: '🔒 خاص', room_conf: '🎥 مؤتمر', room_video: '📞 صوت / فيديو', toast_saved: 'تم الحفظ لهذه الغرفة' },
        it: { mic_lang_title: 'Lingua microfono', mic_lang_auto: '🤖 Auto (profilo)', voice_msg_ai: 'Messaggio vocale (AI)', voice_text: 'Testo vocale', room_global: '🌍 Globale', room_private: '🔒 Privato', room_conf: '🎥 Conferenza', room_video: '📞 Audio / Video', toast_saved: 'Salvato per questa stanza' },
        es: { mic_lang_title: 'Idioma del micrófono', mic_lang_auto: '🤖 Auto (perfil)', voice_msg_ai: 'Mensaje de voz (AI)', voice_text: 'Texto por voz', room_global: '🌍 Global', room_private: '🔒 Privado', room_conf: '🎥 Conferencia', room_video: '📞 Audio / Video', toast_saved: 'Guardado para esta sala' },
        fr: { mic_lang_title: 'Langue du micro', mic_lang_auto: '🤖 Auto (profil)', voice_msg_ai: 'Message vocal (AI)', voice_text: 'Texte vocal', room_global: '🌍 Global', room_private: '🔒 Privé', room_conf: '🎥 Conférence', room_video: '📞 Audio / Vidéo', toast_saved: 'Enregistré pour cette salle' },
        pt: { mic_lang_title: 'Idioma do microfone', mic_lang_auto: '🤖 Auto (perfil)', voice_msg_ai: 'Mensagem de voz (AI)', voice_text: 'Texto por voz', room_global: '🌍 Global', room_private: '🔒 Privado', room_conf: '🎥 Conferência', room_video: '📞 Áudio / Vídeo', toast_saved: 'Salvo para esta sala' },
        ja: { mic_lang_title: 'マイク言語', mic_lang_auto: '🤖 自動 (プロフィール)', voice_msg_ai: '音声メッセージ (AI)', voice_text: '音声テキスト', room_global: '🌍 グローバル', room_private: '🔒 プライベート', room_conf: '🎥 会議', room_video: '📞 音声 / ビデオ', toast_saved: 'このルームに保存しました' },
        zh: { mic_lang_title: '麦克风语言', mic_lang_auto: '🤖 自动 (个人资料)', voice_msg_ai: '语音消息 (AI)', voice_text: '语音转文字', room_global: '🌍 全球', room_private: '🔒 私聊', room_conf: '🎥 会议', room_video: '📞 语音 / 视频', toast_saved: '已保存到此房间' }
    };

    const MIC_LANG_OPTIONS = [
        { code: 'en', label: '🇬🇧 English' },
        { code: 'ru', label: '🇷🇺 Русский' },
        { code: 'az', label: '🇦🇿 Azərbaycanca' },
        { code: 'kk', label: '🇰🇿 Қазақша' },
        { code: 'tr', label: '🇹🇷 Türkçe' },
        { code: 'de', label: '🇩🇪 Deutsch' },
        { code: 'ar', label: '🇦🇪 العربية' },
        { code: 'it', label: '🇮🇹 Italiano' },
        { code: 'es', label: '🇪🇸 Español' },
        { code: 'fr', label: '🇫🇷 Français' },
        { code: 'pt', label: '🇵🇹 Português' },
        { code: 'ja', label: '🇯🇵 日本語' },
        { code: 'zh', label: '🇨🇳 中文' }
    ];

    const BCP47_MAP = {
        en: 'en-US', ru: 'ru-RU', az: 'az-AZ', tr: 'tr-TR', de: 'de-DE',
        kk: 'kk-KZ', ar: 'ar-AE', it: 'it-IT', es: 'es-ES', fr: 'fr-FR',
        pt: 'pt-PT', ja: 'ja-JP', zh: 'zh-CN'
    };

    const ROOM_CONFIGS = [
        { key: 'global',  popupId: 'global-mic-popup',  selectId: 'global-mic-lang',  roomLabelKey: 'room_global' },
        { key: 'private', popupId: 'private-mic-popup', selectId: 'private-mic-lang', roomLabelKey: 'room_private' },
        { key: 'conf',    popupId: 'conf-mic-popup',    selectId: 'conf-mic-lang',    roomLabelKey: 'room_conf' },
        { key: 'video',   popupId: 'video-mic-popup',   selectId: 'video-mic-lang',   roomLabelKey: 'room_video' }
    ];

    function normLangCode(raw) {
        if (!raw) return '';
        const s = String(raw).trim().toLowerCase();
        if (!s || s === 'auto' || s === 'un') return '';
        const base = s.split(/[-_]/)[0].substring(0, 2);
        const fix = { kz: 'kk', cn: 'zh', jp: 'ja', ae: 'ar', sa: 'ar', eg: 'ar', gb: 'en', us: 'en', uk: 'en', br: 'pt', mx: 'es' };
        return fix[base] || base;
    }

    function getUiLang() {
        let code = (window.appLang || localStorage.getItem('hf_app_lang') || navigator.language || 'en');
        if (code === 'auto') code = navigator.language || 'en';
        code = normLangCode(code) || 'en';
        return HF_MIC_I18N[code] ? code : 'en';
    }

    function t(key) {
        const lang = getUiLang();
        return (HF_MIC_I18N[lang] && HF_MIC_I18N[lang][key]) || HF_MIC_I18N.en[key] || key;
    }

    function getPrivateRoomIdSafe() {
        const r = window.currentRoomId || '';
        if (!r || r === 'global' || r === 'video_room_global' || r === 'private_ai_bot' || r.startsWith('private_me_')) {
            return null;
        }
        return r;
    }

    function detectRoomType(inputId) {
        const idStr = inputId ? String(inputId).toLowerCase() : '';
        if (window.currentIndex === 2 || idStr.includes('conf') || window.currentRoomId === 'video_room_global') return 'conf';
        if (window.currentIndex === 1 || idStr.includes('video') || idStr.includes('voice') || idStr.includes('call')) return 'video';
        if (getPrivateRoomIdSafe()) return 'private';
        return 'global';
    }

    function getProfileFlagLang() {
        const p = window.myProfileInfo;
        if (p) {
            const flagMap = {
                '🇬🇧': 'en', '🇺🇸': 'en', '🇷🇺': 'ru', '🇦🇿': 'az',
                '🇹🇷': 'tr', '🇩🇪': 'de', '🇰🇿': 'kk', '🇦🇪': 'ar',
                '🇸🇦': 'ar', '🇮🇹': 'it', '🇪🇸': 'es', '🇫🇷': 'fr',
                '🇵🇹': 'pt', '🇧🇷': 'pt', '🇯🇵': 'ja', '🇨🇳': 'zh'
            };
            const f = String(p.flag || '').trim();
            if (flagMap[f]) return flagMap[f];
            const byCode = normLangCode(p.flagCode || p.langCode || p.lang);
            if (byCode) return byCode;
        }
        return normLangCode(window.appLang || localStorage.getItem('hf_app_lang')) || 'en';
    }

    function getActiveRoomSelectedLang() {
        const room = detectRoomType();
        let saved = '';
        if (room === 'global') saved = localStorage.getItem('hf_global_mic_lang') || '';
        else if (room === 'private') {
            const rId = getPrivateRoomIdSafe();
            if (rId) saved = localStorage.getItem('hf_priv_mic_lang_' + rId) || '';
        } else if (room === 'conf') saved = localStorage.getItem('hf_conf_mic_lang') || '';
        else if (room === 'video') {
            const vRoom = window.HF_VIDEO_ROOM && window.HF_VIDEO_ROOM.activeMsgRoom;
            saved = (vRoom && localStorage.getItem('hf_vid_mic_lang_' + vRoom))
                || localStorage.getItem('hf_video_mic_lang') || '';
        }
        return normLangCode(saved) || getProfileFlagLang();
    }

    function injectMicStyles() {
        if (document.getElementById('hf-microphones-styles')) return;
        const style = document.createElement('style');
        style.id = 'hf-microphones-styles';
        style.textContent = `
            .hf-mic-popup {
                position: absolute; bottom: calc(65px + env(safe-area-inset-bottom, 0px)); right: 10px; background: #111b21;
                border: 1px solid #2a3942; border-radius: 20px; padding: 12px;
                display: none; flex-direction: column; gap: 8px; z-index: 9999;
                min-width: 235px; box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55);
            }
            .hf-mic-popup.active { display: flex; }
            .hf-mic-lang-card {
                background: #202c33; border: 1px solid #2a3942; border-radius: 14px;
                padding: 10px 12px; display: flex; flex-direction: column; gap: 6px;
            }
            .hf-mic-lang-head {
                display: flex; align-items: center; justify-content: space-between; gap: 8px;
                font-size: 0.72rem; font-weight: 700; letter-spacing: 0.03em;
                color: #00a884; text-transform: uppercase;
            }
            .hf-mic-room-badge { font-size: 0.65rem; color: #8696a0; text-transform: none; font-weight: 600; }
            .hf-mic-select {
                width: 100%; background: #111b21; color: #ffffff; border: 1px solid #2a3942;
                border-radius: 10px; padding: 8px 10px; font-size: 16px; font-weight: 600;
                outline: none; cursor: pointer;
            }
            .hf-mic-select:focus { border-color: #00a884; }
            .light-theme .hf-mic-popup { background: #ffffff; border-color: #d1d7db; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15); }
            .light-theme .hf-mic-lang-card { background: #f0f2f5; border-color: #d1d7db; }
            .light-theme .hf-mic-select { background: #ffffff; color: #111b21; border-color: #d1d7db; }
            .light-theme .hf-mic-popup .mic-option-btn { background: #f0f2f5; color: #111b21; }
            .light-theme .hf-mic-popup .mic-option-btn:hover { background: #e2e8f0; }
        `;
        document.head.appendChild(style);
    }

    function cleanupLegacyMicUI() {
        let mountTarget = null;
        const oldPopup = document.getElementById('universal-mic-popup');
        if (oldPopup) {
            mountTarget = oldPopup.parentNode;
            oldPopup.remove();
        }
        const oldRhombusSelect = document.getElementById('plus-mic-lang');
        if (oldRhombusSelect) {
            const prev = oldRhombusSelect.previousElementSibling;
            if (prev && /mic|микроф/i.test(prev.textContent || '')) prev.remove();
            oldRhombusSelect.remove();
        }
        if (!mountTarget) {
            const msgEl = document.getElementById('message');
            mountTarget = (msgEl && msgEl.parentNode) ? msgEl.parentNode : document.body;
        }
        return mountTarget;
    }

    function buildMicPopupHTML(cfg) {
        const optionsHtml =
            `<option value="auto" data-mic-i18n="mic_lang_auto">${t('mic_lang_auto')}</option>` +
            MIC_LANG_OPTIONS.map(o => `<option value="${o.code}">${o.label}</option>`).join('');

        return `
            <div class="hf-mic-lang-card">
                <div class="hf-mic-lang-head">
                    <span><i class="fa-solid fa-language mr-1"></i> <span data-mic-i18n="mic_lang_title">${t('mic_lang_title')}</span></span>
                    <span class="hf-mic-room-badge" data-mic-i18n="${cfg.roomLabelKey}">${t(cfg.roomLabelKey)}</span>
                </div>
                <select id="${cfg.selectId}" class="hf-mic-select" onchange="window.hfSaveRoomMic('${cfg.key}', this.value)">
                    ${optionsHtml}
                </select>
            </div>
            <button class="mic-option-btn" onclick="window.hfRunRoomMic('${cfg.key}', 'ai-audio')">
                <i class="fa-solid fa-robot mic-opt-ai"></i>
                <span data-mic-i18n="voice_msg_ai">${t('voice_msg_ai')}</span>
            </button>
            <button class="mic-option-btn" onclick="window.hfRunRoomMic('${cfg.key}', 'text')">
                <i class="fa-solid fa-microphone mic-opt-text"></i>
                <span data-mic-i18n="voice_text">${t('voice_text')}</span>
            </button>
        `;
    }

    function mountIndependentPopups() {
        injectMicStyles();
        const mountTarget = cleanupLegacyMicUI();
        ROOM_CONFIGS.forEach(cfg => {
            if (document.getElementById(cfg.popupId)) return;
            const div = document.createElement('div');
            div.id = cfg.popupId;
            div.className = 'hf-mic-popup';
            div.setAttribute('onclick', 'event.stopPropagation();');
            div.innerHTML = buildMicPopupHTML(cfg);
            mountTarget.appendChild(div);
        });
        syncMicLangUIImpl();
        window.updateMicPopupsI18n();
    }

    window.closeAllMicPopups = function () {
        ROOM_CONFIGS.forEach(cfg => {
            const el = document.getElementById(cfg.popupId);
            if (el) el.classList.remove('active');
        });
    };

    window.hfOpenRoomMic = function (roomKey, e, inputId) {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        if (inputId) window.currentMicInputTarget = inputId;

        const cfg = ROOM_CONFIGS.find(c => c.key === roomKey) || ROOM_CONFIGS[0];
        let popup = document.getElementById(cfg.popupId);
        if (!popup) {
            mountIndependentPopups();
            popup = document.getElementById(cfg.popupId);
        }
        if (!popup) return;

        const wasActive = popup.classList.contains('active');
        window.closeAllMicPopups();
        if (!wasActive) {
            syncMicLangUIImpl();
            window.updateMicPopupsI18n();
            popup.classList.add('active');
        }
    };

    window.hfSaveRoomMic = function (roomKey, val) {
        const cleanVal = (!val || val === 'auto') ? 'auto' : val;

        if (roomKey === 'global') {
            if (cleanVal === 'auto') localStorage.removeItem('hf_global_mic_lang');
            else localStorage.setItem('hf_global_mic_lang', cleanVal);
            if (typeof window.syncMyGlobalChannelLang === 'function') window.syncMyGlobalChannelLang('mic');
            if (typeof window.onGlobalMicLangChanged === 'function') window.onGlobalMicLangChanged();
        } else if (roomKey === 'private') {
            const rId = getPrivateRoomIdSafe();
            if (rId) {
                if (cleanVal === 'auto') localStorage.removeItem('hf_priv_mic_lang_' + rId);
                else localStorage.setItem('hf_priv_mic_lang_' + rId, cleanVal);
                if (typeof window.syncMyPrivateChannelLang === 'function') window.syncMyPrivateChannelLang(rId, 'mic');
                if (typeof window.onPrivateMicLangChanged === 'function') { try { window.onPrivateMicLangChanged(); } catch (e) {} }
            }
        } else if (roomKey === 'conf') {
            if (cleanVal === 'auto') localStorage.removeItem('hf_conf_mic_lang');
            else localStorage.setItem('hf_conf_mic_lang', cleanVal);
            if (typeof window.saveConfMicLang === 'function') { try { window.saveConfMicLang(cleanVal); } catch (e) {} }
        } else if (roomKey === 'video') {
            if (cleanVal === 'auto') localStorage.removeItem('hf_video_mic_lang');
            else localStorage.setItem('hf_video_mic_lang', cleanVal);
            if (typeof window.saveVideoMicLang === 'function') { try { window.saveVideoMicLang(cleanVal); } catch (e) {} }
        }

        if (typeof window.showToast === 'function') {
            window.showToast(t('mic_lang_title'), t('toast_saved'), '', '');
        }
    };

    window.hfRunRoomMic = function (roomKey, mode) {
        window.closeAllMicPopups();
        if (typeof window.closeAllMenus === 'function') { try { window.closeAllMenus(); } catch (e) {} }

        if (roomKey === 'global') {
            if (typeof window.startUniversalMic === 'function') return window.startUniversalMic(mode);
        } else if (roomKey === 'private') {
            if (typeof window.startPrivateMic === 'function') return window.startPrivateMic(mode);
            if (typeof window.startUniversalMic === 'function') return window.startUniversalMic(mode);
        } else if (roomKey === 'conf') {
            if (typeof window.startConfMic === 'function') return window.startConfMic(mode);
            if (typeof window.startUniversalMic === 'function') return window.startUniversalMic(mode);
        } else if (roomKey === 'video') {
            if (typeof window.startVideoRoomMic === 'function') return window.startVideoRoomMic(mode);
            if (typeof window.startVoiceRoomMic === 'function') return window.startVoiceRoomMic(mode);
        }
    };

    function syncMicLangUIImpl() {
        if (typeof window.updateChatMicMenuButtons === 'function') {
            try { window.updateChatMicMenuButtons(); } catch (e) {}
        }
        const gSel = document.getElementById('global-mic-lang');
        if (gSel) gSel.value = localStorage.getItem('hf_global_mic_lang') || 'auto';

        const pSel = document.getElementById('private-mic-lang');
        const rId = getPrivateRoomIdSafe();
        if (pSel) {
            pSel.value = rId ? (localStorage.getItem('hf_priv_mic_lang_' + rId) || 'auto') : 'auto';
            if (rId && typeof window.initPrivateLiveLangSync === 'function') window.initPrivateLiveLangSync(rId);
        }

        const cSel = document.getElementById('conf-mic-lang');
        if (cSel) cSel.value = localStorage.getItem('hf_conf_mic_lang') || 'auto';

        const vSel = document.getElementById('video-mic-lang');
        if (vSel) vSel.value = localStorage.getItem('hf_video_mic_lang') || 'auto';
    }

    function saveRoomMicLangImpl(val) {
        window.hfSaveRoomMic(detectRoomType(), val);
    }

    window.syncMicLangUI = syncMicLangUIImpl;
    window.saveRoomMicLang = saveRoomMicLangImpl;

    window.updateMicPopupsI18n = function () {
        window.i18n = window.i18n || {};
        Object.keys(HF_MIC_I18N).forEach(code => {
            window.i18n[code] = Object.assign({}, window.i18n[code] || {}, HF_MIC_I18N[code]);
        });
        document.querySelectorAll('.hf-mic-popup [data-mic-i18n]').forEach(el => {
            const key = el.getAttribute('data-mic-i18n');
            if (key) el.textContent = t(key);
        });
    };

    function bindMenuHooks() {
        window.syncMicLangUI = syncMicLangUIImpl;
        window.saveRoomMicLang = saveRoomMicLangImpl;
        window.toggleUniversalMic = function (e, inputId) {
            window.hfOpenRoomMic(detectRoomType(inputId), e, inputId);
        };
        if (!window._hfMicCloseHooked && typeof window.closeAllMenus === 'function') {
            const origClose = window.closeAllMenus;
            window.closeAllMenus = function () {
                window.closeAllMicPopups();
                return origClose.apply(this, arguments);
            };
            window._hfMicCloseHooked = true;
        }
        if (!window._hfMicI18nHooked && typeof window.applyTranslations === 'function') {
            const origApply = window.applyTranslations;
            window.applyTranslations = function () {
                const res = origApply.apply(this, arguments);
                window.updateMicPopupsI18n();
                return res;
            };
            window._hfMicI18nHooked = true;
        }
        if (!window._hfMicChangeLangHooked && typeof window.changeAppLanguage === 'function') {
            const origChange = window.changeAppLanguage;
            window.changeAppLanguage = function () {
                const res = origChange.apply(this, arguments);
                setTimeout(window.updateMicPopupsI18n, 50);
                return res;
            };
            window._hfMicChangeLangHooked = true;
        }
    }

    document.addEventListener('click', function () {
        window.closeAllMicPopups();
    });

    // =========================================================================
    // ЧАСТЬ 2. БЫСТРЫЙ SPEECHRECOGNITION (INTERIM НАСКВОЗЬ) + АНТИ-ЭХО
    // =========================================================================
    const GATE = {
        activeBlocks: new Map(),
        blockUntilTs: 0,
        recentPlaybackTexts: [],
        recentCommittedPhrases: [],
        activeRecognition: null,
        transCache: new Map(),
        sensitivity: 'normal'
    };

    function normText(str) {
        return String(str || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
    }

    function isCJK(str) {
        return /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(str);
    }

    function pruneQueues() {
        const now = Date.now();
        GATE.recentPlaybackTexts = GATE.recentPlaybackTexts.filter(x => (now - x.ts) < 9000);
        GATE.recentCommittedPhrases = GATE.recentCommittedPhrases.filter(x => (now - x.ts) < 3500);
        for (const [k, exp] of GATE.activeBlocks.entries()) {
            if (now > exp) GATE.activeBlocks.delete(k);
        }
    }

    function wordOverlapRatio(aNorm, bNorm) {
        if (!aNorm || !bNorm) return 0;
        if (aNorm === bNorm) return 1;
        if (aNorm.length >= 5 && (bNorm.includes(aNorm) || aNorm.includes(bNorm))) return 0.9;
        const aWords = aNorm.split(' ').filter(w => w.length >= 2);
        const bSet = new Set(bNorm.split(' ').filter(w => w.length >= 2));
        if (!aWords.length || !bSet.size) return 0;
        let hits = 0;
        for (let i = 0; i < aWords.length; i++) if (bSet.has(aWords[i])) hits++;
        return hits / aWords.length;
    }

    function isPlaybackBlocked() {
        pruneQueues();
        try { if (window.speechSynthesis && window.speechSynthesis.speaking) return true; } catch (e) {}
        return GATE.activeBlocks.size > 0 || Date.now() < GATE.blockUntilTs;
    }

    function isEchoOfPlayback(rawText) {
        const norm = normText(rawText);
        if (!norm) return true;
        pruneQueues();
        const now = Date.now();
        return GATE.recentPlaybackTexts.some(item => (now - item.ts) <= 8500 && wordOverlapRatio(norm, item.norm) >= 0.60);
    }

    function isRecentDuplicate(rawText, windowMs) {
        const norm = normText(rawText);
        if (!norm) return true;
        pruneQueues();
        const now = Date.now();
        return GATE.recentCommittedPhrases.some(item => {
            if ((now - item.ts) > windowMs) return false;
            if (item.norm === norm) return true;
            if (norm.length >= 6 && wordOverlapRatio(norm, item.norm) >= 0.90) return true;
            return false;
        });
    }

    function rememberCommittedPhrase(rawText) {
        const norm = normText(rawText);
        if (!norm) return;
        pruneQueues();
        GATE.recentCommittedPhrases.push({ norm, ts: Date.now() });
    }

    function blockForPlayback(spokenText, maxMs, sourceKey) {
        const key = sourceKey || 'tts';
        // Ограничиваем максимум до 12 сек, чтобы на мобильных браузерах микрофон не залипал надолго
        const safeMax = Math.max(1200, Math.min(12000, Number(maxMs) || 6000));
        GATE.activeBlocks.set(key, Date.now() + safeMax);
        const norm = normText(spokenText);
        if (norm) {
            pruneQueues();
            GATE.recentPlaybackTexts.push({ norm, ts: Date.now() });
        }
    }

    function unblockAfterPlayback(cooldownMs, sourceKey) {
        const key = sourceKey || 'tts';
        GATE.activeBlocks.delete(key);
        if (GATE.activeBlocks.size === 0) {
            const cd = (typeof cooldownMs === 'number') ? cooldownMs : 550;
            const until = Date.now() + cd;
            if (until > GATE.blockUntilTs) GATE.blockUntilTs = until;
        }
    }

    async function translateToFlagLang(text, targetLang) {
        const clean = String(text || '').trim();
        if (!clean || !targetLang) return clean;

        const tl = targetLang === 'zh' ? 'zh-CN' : targetLang;
        const cacheKey = tl + '|' + normText(clean);
        if (GATE.transCache.has(cacheKey)) return GATE.transCache.get(cacheKey);

        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 1400) : null;

        try {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(clean)}`;
            const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
            const data = await res.json();
            if (data && Array.isArray(data[0])) {
                const translated = data[0].map(s => (s && s[0]) ? s[0] : '').join('').trim();
                if (translated) {
                    if (GATE.transCache.size > 250) GATE.transCache.clear();
                    GATE.transCache.set(cacheKey, translated);
                    return translated;
                }
            }
        } catch (e) {
        } finally {
            if (timer) clearTimeout(timer);
        }
        return clean;
    }

    function buildSyntheticResultEvent(origEvent, text, isFinal) {
        const alt = { transcript: text, confidence: 0.99 };
        const resItem = [alt];
        resItem.isFinal = Boolean(isFinal);
        return {
            resultIndex: 0,
            results: [resItem],
            timeStamp: origEvent ? origEvent.timeStamp : Date.now(),
            type: 'result'
        };
    }

    // Блок микрофона при прослушивании <audio> (системные звуки игнорируем)
    let audioSeq = 0;
    document.addEventListener('play', (e) => {
        const el = e.target;
        if (!el || el.tagName !== 'AUDIO') return;
        const src = String(el.currentSrc || el.src || '').toLowerCase();
        if (/(message|cash|email|missed|ringtone|calling)\.mp3/i.test(src)) return;
        if (!el._hfGateKey) el._hfGateKey = 'audio_' + (++audioSeq);
        const durMs = (el.duration && isFinite(el.duration)) ? Math.ceil(el.duration * 1000) + 500 : 10000;
        blockForPlayback('', durMs, el._hfGateKey);
    }, true);

    ['ended', 'pause', 'error'].forEach(evtName => {
        document.addEventListener(evtName, (e) => {
            const el = e.target;
            if (el && el.tagName === 'AUDIO' && el._hfGateKey) {
                unblockAfterPlayback(500, el._hfGateKey);
            }
        }, true);
    });

    // Блок микрофона при озвучке speechSynthesis
    if (window.speechSynthesis && typeof window.speechSynthesis.speak === 'function' && !window.speechSynthesis._hfMicHooked) {
        const origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
        const origCancel = window.speechSynthesis.cancel ? window.speechSynthesis.cancel.bind(window.speechSynthesis) : null;

        window.speechSynthesis.speak = function (utter) {
            if (utter && !utter._hfMicTracked) {
                utter._hfMicTracked = true;
                const txt = utter.text || '';
                const estMs = Math.max(2500, txt.length * 115);
                blockForPlayback(txt, estMs, 'tts');

                let released = false;
                const release = () => {
                    if (released) return;
                    released = true;
                    unblockAfterPlayback(550, 'tts');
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
                unblockAfterPlayback(250, 'tts');
                return origCancel();
            };
        }
        window.speechSynthesis._hfMicHooked = true;
    }

    // Обёртка SpeechRecognition: пропускает interim насквозь, не тормозит onend
    const NativeSpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (NativeSpeechRec && !NativeSpeechRec._hfMicWrapped) {
        function FastSpeechRecognition() {
            const nativeRec = new NativeSpeechRec();
            this._native = nativeRec;
            this._handlers = {};
            this._listeners = { result: [] };
            this._abortedByGate = false;

            const self = this;

            function emitResult(origEvent, text, isFinal, capturedHandler, capturedListeners) {
                if (self._abortedByGate || isPlaybackBlocked()) return;
                const out = String(text || '').trim();
                const cleanNorm = normText(out);
                if (!cleanNorm) return;
                if (isFinal) {
                    if (cleanNorm.length < 2 && !isCJK(cleanNorm)) return;
                    if (isEchoOfPlayback(out)) return;
                    if (isRecentDuplicate(out, 1400)) return;
                    rememberCommittedPhrase(out);
                } else {
                    if (isEchoOfPlayback(out)) return;
                }

                const synEvent = buildSyntheticResultEvent(origEvent, out, isFinal);
                const fn = capturedHandler || self._handlers.onresult;
                if (typeof fn === 'function') {
                    try { fn.call(self, synEvent); } catch (e) {}
                }
                const list = capturedListeners || self._listeners.result;
                list.forEach(l => {
                    try { l.call(self, synEvent); } catch (e) {}
                });
            }

            nativeRec.onresult = function (event) {
                if (self._abortedByGate || isPlaybackBlocked()) return;
                if (!event || !event.results || !event.results.length) return;

                let finalTxt = '';
                let interimTxt = '';

                for (let i = event.resultIndex || 0; i < event.results.length; i++) {
                    const res = event.results[i];
                    const alt = res && res[0];
                    if (!alt) continue;
                    const chunk = String(alt.transcript || '');
                    if (res.isFinal) finalTxt += ' ' + chunk;
                    else interimTxt += ' ' + chunk;
                }

                finalTxt = finalTxt.trim();
                interimTxt = interimTxt.trim();

                if (finalTxt) {
                    const cleanNorm = normText(finalTxt);
                    if (!cleanNorm || (cleanNorm.length < 2 && !isCJK(cleanNorm))) return;
                    if (isEchoOfPlayback(finalTxt)) return;

                    // Захватываем обработчики, чтобы фоновый перевод доставился даже после мгновенного onend
                    const savedHandler = self._handlers.onresult;
                    const savedListeners = self._listeners.result.slice();
                    const targetLang = normLangCode(nativeRec.lang) || getActiveRoomSelectedLang();

                    translateToFlagLang(finalTxt, targetLang).then((translated) => {
                        emitResult(event, translated || finalTxt, true, savedHandler, savedListeners);
                    });
                } else if (interimTxt) {
                    // Пропускаем промежуточный текст сразу — плашка и нарезка работают без задержки
                    emitResult(event, interimTxt, false);
                }
            };

            nativeRec.onend = function () {
                if (GATE.activeRecognition === self) GATE.activeRecognition = null;
                if (self._abortedByGate) return;
                if (typeof self._handlers.onend === 'function') {
                    self._handlers.onend.apply(self, arguments);
                }
            };

            ['onstart', 'onaudiostart', 'onsoundstart', 'onspeechstart', 'onspeechend', 'onsoundend', 'onaudioend', 'onnomatch', 'onerror'].forEach(prop => {
                nativeRec[prop] = function () {
                    if (self._abortedByGate) return;
                    if (typeof self._handlers[prop] === 'function') {
                        return self._handlers[prop].apply(self, arguments);
                    }
                };
            });
        }

        ['lang', 'continuous', 'interimResults', 'maxAlternatives', 'grammars'].forEach(prop => {
            Object.defineProperty(FastSpeechRecognition.prototype, prop, {
                get() { return this._native[prop]; },
                set(v) { this._native[prop] = v; }
            });
        });

        ['onresult', 'onstart', 'onaudiostart', 'onsoundstart', 'onspeechstart', 'onspeechend', 'onsoundend', 'onaudioend', 'onnomatch', 'onerror', 'onend'].forEach(prop => {
            Object.defineProperty(FastSpeechRecognition.prototype, prop, {
                get() { return this._handlers[prop] || null; },
                set(fn) { this._handlers[prop] = (typeof fn === 'function') ? fn : null; }
            });
        });

        FastSpeechRecognition.prototype.start = function () {
            if (GATE.activeRecognition && GATE.activeRecognition !== this) {
                try {
                    GATE.activeRecognition._abortedByGate = true;
                    GATE.activeRecognition._native.abort();
                } catch (e) {}
            }
            if (!normLangCode(this._native.lang)) {
                const langCode = getActiveRoomSelectedLang();
                this._native.lang = BCP47_MAP[langCode] || 'en-US';
            }
            this._abortedByGate = false;
            GATE.activeRecognition = this;
            return this._native.start();
        };

        FastSpeechRecognition.prototype.stop = function () {
            if (GATE.activeRecognition === this) GATE.activeRecognition = null;
            if (!this._handlers.onresult && !this._handlers.onend) {
                this._abortedByGate = true;
                try { return this._native.abort(); } catch (e) {}
            }
            return this._native.stop();
        };

        FastSpeechRecognition.prototype.abort = function () {
            this._abortedByGate = true;
            if (GATE.activeRecognition === this) GATE.activeRecognition = null;
            return this._native.abort();
        };

        FastSpeechRecognition.prototype.addEventListener = function (type, fn, opts) {
            if (type === 'result' && typeof fn === 'function') {
                this._listeners.result.push(fn);
                return;
            }
            return this._native.addEventListener(type, fn, opts);
        };

        FastSpeechRecognition.prototype.removeEventListener = function (type, fn, opts) {
            if (type === 'result') {
                this._listeners.result = this._listeners.result.filter(f => f !== fn);
                return;
            }
            return this._native.removeEventListener(type, fn, opts);
        };

        FastSpeechRecognition._hfMicWrapped = true;
        if (window.SpeechRecognition) window.SpeechRecognition = FastSpeechRecognition;
        if (window.webkitSpeechRecognition) window.webkitSpeechRecognition = FastSpeechRecognition;
    }

    // =========================================================================
    // ЧАСТЬ 3. ЧИСТЫЙ ШТАТНЫЙ ШУМОДАВ AGORA (БЕЗ ГЛУШЕНИЯ ОБЫЧНОГО ГОЛОСА)
    // =========================================================================
    function patchAgoraSDK() {
        if (!window.AgoraRTC || typeof window.AgoraRTC.createMicrophoneAudioTrack !== 'function') return false;
        if (window.AgoraRTC._hfQuietMicPatched) return true;

        const origCreateMicTrack = window.AgoraRTC.createMicrophoneAudioTrack.bind(window.AgoraRTC);
        window.AgoraRTC.createMicrophoneAudioTrack = async function (config) {
            const safeConfig = Object.assign(
                { AEC: true, ANS: true, AGC: true, encoderConfig: 'speech_standard' },
                config || {},
                { AEC: true, ANS: true, AGC: true }
            );
            return origCreateMicTrack(safeConfig);
        };
        window.AgoraRTC._hfQuietMicPatched = true;
        return true;
    }

    // =========================================================================
    // ЧАСТЬ 4. ЛОКАЛЬНЫЙ MUTE ПЕРЕД КРАСНОЙ ТРУБКОЙ (КОНФЕРЕНЦИЯ И LIVE)
    // =========================================================================
    const MUTE_DEBOUNCE_MS = 300;
    const muteState = {
        liveMuted: false, liveBusy: false, liveLastTap: 0,
        confMuted: false, confBusy: false, confLastTap: 0
    };

    async function setLocalTrackMuted(track, muted, allowUnmute) {
        if (!track) return;
        if (muted) {
            try { const mt = track.getMediaStreamTrack && track.getMediaStreamTrack(); if (mt) mt.enabled = false; } catch (e) {}
            try { await track.setMuted(true); } catch (e) { try { await track.setEnabled(false); } catch (err) {} }
        } else if (allowUnmute) {
            try {
                if (typeof track.setEnabled === 'function' && track.enabled === false) await track.setEnabled(true);
                await track.setMuted(false);
            } catch (e) { try { await track.setEnabled(true); } catch (err) {} }
            try { const mt = track.getMediaStreamTrack && track.getMediaStreamTrack(); if (mt) mt.enabled = true; } catch (e) {}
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

    function mountLiveMuteBtn() {
        if (document.getElementById('live-mute-btn')) return;
        const hangup = document.getElementById('live-hangup-btn');
        if (!hangup || !hangup.parentNode) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'live-mute-btn';
        btn.title = 'Mute Mic';
        btn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); window.toggleLiveMute(); });
        hangup.parentNode.insertBefore(btn, hangup);
        paintMuteButton(btn, muteState.liveMuted);
    }

    async function applyLiveMute() {
        const LV = window.HF_LIVE_ROOM;
        if (!LV || !LV.localAudioTrack) return;
        await setLocalTrackMuted(LV.localAudioTrack, muteState.liveMuted, !LV.agoraPausedForTranslation);
    }

    window.toggleLiveMute = async function () {
        const now = Date.now();
        if (muteState.liveBusy || (now - muteState.liveLastTap) < MUTE_DEBOUNCE_MS) return;
        muteState.liveLastTap = now;
        muteState.liveBusy = true;
        try {
            muteState.liveMuted = !muteState.liveMuted;
            if (window.HF_LIVE_ROOM) window.HF_LIVE_ROOM.micMuted = muteState.liveMuted;
            paintMuteButton(document.getElementById('live-mute-btn'), muteState.liveMuted);
            if (muteState.liveMuted && window.HF_LIVE_ROOM && window.HF_LIVE_ROOM.micActive && typeof window.stopLiveRoomMic === 'function') {
                await window.stopLiveRoomMic(true);
            }
            await applyLiveMute();
        } finally {
            muteState.liveBusy = false;
        }
    };

    function mountConfMuteBtn() {
        if (document.getElementById('conf-mute-btn')) return;
        const page = document.getElementById('conference');
        if (!page) return;
        const hangup = (page.querySelector('.fa-phone-slash') ? page.querySelector('.fa-phone-slash').closest('button') : null)
            || page.querySelector('button[onclick*="leaveConference"]')
            || page.querySelector('#conf-hangup-btn');
        if (!hangup || !hangup.parentNode) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'conf-mute-btn';
        btn.title = 'Mute Mic';
        btn.addEventListener('click', (e) => {
            e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
            window.toggleConfMute();
        });
        hangup.parentNode.insertBefore(btn, hangup);
        paintMuteButton(btn, muteState.confMuted);
    }

    async function applyConfMute() {
        const CF = window.HF_CONF_ROOM;
        if (!CF || !CF.localAudioTrack) return;
        await setLocalTrackMuted(CF.localAudioTrack, muteState.confMuted, !CF.agoraPausedForTranslation);
    }

    window.toggleConfMute = async function () {
        const now = Date.now();
        if (muteState.confBusy || (now - muteState.confLastTap) < MUTE_DEBOUNCE_MS) return;
        muteState.confLastTap = now;
        muteState.confBusy = true;
        try {
            muteState.confMuted = !muteState.confMuted;
            if (window.HF_CONF_ROOM) window.HF_CONF_ROOM.micMuted = muteState.confMuted;
            paintMuteButton(document.getElementById('conf-mute-btn'), muteState.confMuted);
            if (muteState.confMuted && window.HF_CONF_ROOM && window.HF_CONF_ROOM.micActive && typeof window.stopConfRoomMic === 'function') {
                await window.stopConfRoomMic(true);
            }
            await applyConfMute();
        } finally {
            muteState.confBusy = false;
        }
    };

    function wrapRoomMuteHooks() {
        if (typeof window.startLiveRoomMic === 'function' && !window.startLiveRoomMic._hfMicUni) {
            const orig = window.startLiveRoomMic;
            window.startLiveRoomMic = async function () {
                if (muteState.liveMuted) {
                    muteState.liveMuted = false;
                    if (window.HF_LIVE_ROOM) window.HF_LIVE_ROOM.micMuted = false;
                    paintMuteButton(document.getElementById('live-mute-btn'), false);
                }
                return orig.apply(this, arguments);
            };
            window.startLiveRoomMic._hfMicUni = true;
        }
        if (typeof window.stopLiveRoomMic === 'function' && !window.stopLiveRoomMic._hfMicUni) {
            const orig = window.stopLiveRoomMic;
            window.stopLiveRoomMic = async function () {
                const res = await orig.apply(this, arguments);
                if (muteState.liveMuted) await applyLiveMute();
                return res;
            };
            window.stopLiveRoomMic._hfMicUni = true;
        }
        if (typeof window.toggleLiveCamera === 'function' && !window.toggleLiveCamera._hfMicUni) {
            const orig = window.toggleLiveCamera;
            window.toggleLiveCamera = async function () {
                const res = await orig.apply(this, arguments);
                if (muteState.liveMuted) await applyLiveMute();
                return res;
            };
            window.toggleLiveCamera._hfMicUni = true;
        }
        if (typeof window.leaveLiveRoom === 'function' && !window.leaveLiveRoom._hfMicUni) {
            const orig = window.leaveLiveRoom;
            window.leaveLiveRoom = async function () {
                muteState.liveMuted = false;
                if (window.HF_LIVE_ROOM) window.HF_LIVE_ROOM.micMuted = false;
                paintMuteButton(document.getElementById('live-mute-btn'), false);
                return orig.apply(this, arguments);
            };
            window.leaveLiveRoom._hfMicUni = true;
        }
        if (typeof window.startConfRoomMic === 'function' && !window.startConfRoomMic._hfMicUni) {
            const orig = window.startConfRoomMic;
            window.startConfRoomMic = async function () {
                if (muteState.confMuted) {
                    muteState.confMuted = false;
                    if (window.HF_CONF_ROOM) window.HF_CONF_ROOM.micMuted = false;
                    paintMuteButton(document.getElementById('conf-mute-btn'), false);
                }
                return orig.apply(this, arguments);
            };
            window.startConfRoomMic._hfMicUni = true;
        }
        if (typeof window.stopConfRoomMic === 'function' && !window.stopConfRoomMic._hfMicUni) {
            const orig = window.stopConfRoomMic;
            window.stopConfRoomMic = async function () {
                const res = await orig.apply(this, arguments);
                if (muteState.confMuted) await applyConfMute();
                return res;
            };
            window.stopConfRoomMic._hfMicUni = true;
        }
        if (typeof window.leaveConferenceRoom === 'function' && !window.leaveConferenceRoom._hfMicUni) {
            const orig = window.leaveConferenceRoom;
            window.leaveConferenceRoom = async function () {
                muteState.confMuted = false;
                if (window.HF_CONF_ROOM) window.HF_CONF_ROOM.micMuted = false;
                paintMuteButton(document.getElementById('conf-mute-btn'), false);
                return orig.apply(this, arguments);
            };
            window.leaveConferenceRoom._hfMicUni = true;
        }
    }

    function syncRoomsTick() {
        patchAgoraSDK();
        mountLiveMuteBtn();
        mountConfMuteBtn();
        wrapRoomMuteHooks();

        const LV = window.HF_LIVE_ROOM;
        if (LV) {
            if (!LV.isActive && muteState.liveMuted) {
                muteState.liveMuted = false;
                LV.micMuted = false;
                paintMuteButton(document.getElementById('live-mute-btn'), false);
            } else if (muteState.liveMuted && LV.localAudioTrack) {
                const mt = LV.localAudioTrack.getMediaStreamTrack && LV.localAudioTrack.getMediaStreamTrack();
                if ((mt && mt.enabled) || !LV.localAudioTrack.muted) applyLiveMute();
            }
        }

        const CF = window.HF_CONF_ROOM;
        if (CF) {
            if (!CF.isActive && muteState.confMuted) {
                muteState.confMuted = false;
                CF.micMuted = false;
                paintMuteButton(document.getElementById('conf-mute-btn'), false);
            } else if (muteState.confMuted && CF.localAudioTrack) {
                const mt = CF.localAudioTrack.getMediaStreamTrack && CF.localAudioTrack.getMediaStreamTrack();
                if ((mt && mt.enabled) || !CF.localAudioTrack.muted) applyConfMute();
            }
        }
    }

    // Совместимость со старыми ссылками в других файлах
    window.HF_MIC_GATE = {
        blockForPlayback,
        unblockAfterPlayback,
        isPlaybackBlocked,
        rememberCommittedPhrase,
        setSensitivity: function (mode) { GATE.sensitivity = mode; }
    };
    window.HF_ROOMS_MIC = {
        pauseForPlayback: (ms) => blockForPlayback('', ms || 1200, 'manual'),
        resumeAfterPlayback: () => unblockAfterPlayback(550, 'manual'),
        toggleLiveMute: window.toggleLiveMute,
        toggleConfMute: window.toggleConfMute
    };

    function initAll() {
        mountIndependentPopups();
        bindMenuHooks();
        syncRoomsTick();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }

    window.addEventListener('load', function () {
        initAll();
        setTimeout(() => {
            syncMicLangUIImpl();
            window.updateMicPopupsI18n();
        }, 600);
    });

    setInterval(syncRoomsTick, 600);
})();
