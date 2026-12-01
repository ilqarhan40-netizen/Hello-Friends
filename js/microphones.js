// ============================================================
// ЕДИНЫЙ МОДУЛЬ МИКРОФОНОВ (js/microphones.js)
// 1. Меню 4 независимых комнат (Global / Private / Conference / Video-Audio)
// 2. Тихий микрофон + защита от эха при прослушивании (совместим с js/voice.js)
// 3. Жёсткий замок языка строго по активному флагу (13 языков)
// 4. Локальный Mute перед красной трубкой в Конференции и Live (без calls.js)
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
        else if (room === 'video') saved = localStorage.getItem('hf_video_mic_lang') || '';
        return normLangCode(saved) || getProfileFlagLang();
    }

    function injectMicStyles() {
        if (document.getElementById('hf-microphones-styles')) return;
        const style = document.createElement('style');
        style.id = 'hf-microphones-styles';
        style.textContent = `
            .hf-mic-popup {
                position: absolute; bottom: 65px; right: 10px; background: #111b21;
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
                border-radius: 10px; padding: 8px 10px; font-size: 0.85rem; font-weight: 600;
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
        window.syncMicLangUI();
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
            window.syncMicLangUI();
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
        } else if (roomKey === 'private') {
            const rId = getPrivateRoomIdSafe();
            if (rId) {
                if (cleanVal === 'auto') localStorage.removeItem('hf_priv_mic_lang_' + rId);
                else localStorage.setItem('hf_priv_mic_lang_' + rId, cleanVal);
                if (typeof window.syncMyPrivateChannelLang === 'function') window.syncMyPrivateChannelLang(rId, 'mic');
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

    window.syncMicLangUI = function () {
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
    };

    window.saveRoomMicLang = function (val) {
        window.hfSaveRoomMic(detectRoomType(), val);
    };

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
    // ЧАСТЬ 2. ТИХИЙ МИКРОФОН + ЖЁСТКИЙ ЗАМОК ЯЗЫКА ПО ФЛАГУ (ВСЕ 13 ЯЗЫКОВ)
    // =========================================================================
    const GATE = {
        activeBlocks: new Map(),
        blockUntilTs: 0,
        recentPlaybackTexts: [],
        recentCommittedPhrases: [],
        activeRecognition: null,
        langCache: new Map(),
        sensitivity: 'strict' // тихий микрофон по умолчанию
    };

    const LATIN_LANGS = new Set(['en', 'de', 'tr', 'az', 'it', 'es', 'fr', 'pt']);

    const LANG_MARKERS = {
        en: new Set(['the', 'this', 'that', 'these', 'those', 'what', 'where', 'when', 'why', 'how', 'who', 'hello', 'hey', 'morning', 'evening', 'please', 'thank', 'thanks', 'sorry', 'yeah', 'your', 'our', 'their', 'they', 'she', 'have', 'has', 'had', 'does', 'did', 'were', 'could', 'would', 'should', 'going', 'want', 'need', 'know', 'think', 'speak', 'speaking', 'english', 'today', 'tomorrow', 'friend', 'friends', 'because', 'really', 'right', 'just', 'love', 'listen', 'message', 'good', 'very', 'much', 'with', 'from', 'about', 'there', 'here', 'yes', 'you', 'are', 'my', 'we', 'not', 'can', 'will']),
        de: new Set(['ich', 'nicht', 'und', 'der', 'die', 'das', 'ein', 'eine', 'einen', 'einem', 'einer', 'ist', 'sind', 'war', 'haben', 'habe', 'hat', 'wir', 'ihr', 'euch', 'uns', 'mein', 'dein', 'sein', 'aber', 'oder', 'auch', 'noch', 'schon', 'sehr', 'gut', 'guten', 'morgen', 'abend', 'hallo', 'danke', 'bitte', 'entschuldigung', 'wie', 'geht', 'gehts', 'was', 'wer', 'wo', 'wann', 'warum', 'weil', 'wenn', 'dass', 'kann', 'kannst', 'muss', 'möchte', 'spreche', 'deutsch', 'heute', 'nein', 'dir', 'mir', 'dich', 'mich']),
        fr: new Set(['bonjour', 'bonsoir', 'salut', 'merci', 'oui', 'je', 'tu', 'nous', 'vous', 'ils', 'elles', 'suis', 'sommes', 'êtes', 'sont', 'avec', 'pour', 'dans', 'mais', 'très', 'comment', 'allez', 'ça', 'quoi', 'pourquoi', 'quand', 'beaucoup', 'parle', 'français', 'demain', 'aujourd', 'pardon', 'excusez', 'mon', 'ton', 'votre', 'notre', 'pas', 'rien', 'tout']),
        es: new Set(['hola', 'buenos', 'buenas', 'días', 'tardes', 'noches', 'gracias', 'favor', 'cómo', 'estás', 'estoy', 'estamos', 'qué', 'quién', 'dónde', 'cuándo', 'pero', 'también', 'muy', 'mucho', 'hablo', 'español', 'quiero', 'tengo', 'puedo', 'mañana', 'hoy', 'perdón', 'sí', 'nosotros', 'ustedes', 'vosotros']),
        it: new Set(['ciao', 'buongiorno', 'buonasera', 'grazie', 'prego', 'scusa', 'scusi', 'stai', 'sto', 'bene', 'molto', 'perché', 'dove', 'cosa', 'chi', 'sono', 'siamo', 'siete', 'questo', 'questa', 'quello', 'anche', 'sempre', 'oggi', 'domani', 'parlo', 'italiano', 'voglio', 'posso', 'tutto', 'niente', 'allora', 'adesso']),
        pt: new Set(['olá', 'oi', 'bom', 'boa', 'tarde', 'noite', 'obrigado', 'obrigada', 'você', 'vocês', 'estou', 'está', 'estamos', 'tudo', 'bem', 'muito', 'onde', 'quem', 'também', 'agora', 'hoje', 'amanhã', 'falo', 'português', 'quero', 'tenho', 'não', 'sim', 'meu', 'minha', 'nosso', 'nossa']),
        tr: new Set(['merhaba', 'nasılsın', 'nasılsınız', 'iyiyim', 'teşekkür', 'teşekkürler', 'lütfen', 'evet', 'hayır', 'tamam', 'değil', 'şimdi', 'bugün', 'yarın', 'nerede', 'neden', 'nasıl', 'çok', 'güzel', 'istiyorum', 'biliyorum', 'konuşuyorum', 'türkçe', 'arkadaş', 'görüşürüz', 'günaydın', 'benim', 'senin', 'bizim']),
        az: new Set(['salam', 'necəsən', 'necəsiz', 'necəsiniz', 'yaxşıyam', 'yaxşı', 'çox', 'sağ', 'təşəkkür', 'zəhmət', 'olmasa', 'bəli', 'xeyr', 'yox', 'mən', 'sən', 'deyil', 'indi', 'sabah', 'harada', 'niyə', 'necə', 'nə', 'istəyirəm', 'bilirəm', 'danışıram', 'azərbaycan', 'dost', 'görüşərik', 'axşamın', 'xeyir', 'mənim', 'sənin']),
        ru: new Set(['привет', 'здравствуйте', 'спасибо', 'пожалуйста', 'хорошо', 'плохо', 'почему', 'сегодня', 'завтра', 'вчера', 'сейчас', 'здесь', 'там', 'когда', 'куда', 'откуда', 'очень', 'можно', 'нужно', 'хочу', 'знаю', 'говорю', 'русский', 'друг', 'друзья', 'дела', 'как', 'что', 'это', 'нет']),
        kk: new Set(['сәлем', 'сәлеметсіз', 'рахмет', 'жақсы', 'жаман', 'неге', 'бүгін', 'ертең', 'кеше', 'қазір', 'мұнда', 'сонда', 'қашан', 'қайда', 'өте', 'болады', 'керек', 'қалайсың', 'қалайсыз', 'қазақша', 'дос', 'достар', 'иә', 'жоқ', 'мен', 'сен', 'бұл'])
    };

    function normText(str) {
        return String(str || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
    }

    function isCJK(str) {
        return /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(str);
    }

    function pruneQueues() {
        const now = Date.now();
        GATE.recentPlaybackTexts = GATE.recentPlaybackTexts.filter(x => (now - x.ts) < 12000);
        GATE.recentCommittedPhrases = GATE.recentCommittedPhrases.filter(x => (now - x.ts) < 4000);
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
        return GATE.recentPlaybackTexts.some(item => (now - item.ts) <= 11000 && wordOverlapRatio(norm, item.norm) >= 0.55);
    }

    function isRecentDuplicate(rawText, windowMs) {
        const norm = normText(rawText);
        if (!norm) return true;
        pruneQueues();
        const now = Date.now();
        return GATE.recentCommittedPhrases.some(item => {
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
        GATE.recentCommittedPhrases.push({ norm, ts: Date.now() });
    }

    function blockForPlayback(spokenText, maxMs, sourceKey) {
        const key = sourceKey || 'tts';
        const safeMax = Math.max(1500, Math.min(25000, Number(maxMs) || 10000));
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
            const cd = (typeof cooldownMs === 'number') ? cooldownMs : 750;
            const until = Date.now() + cd;
            if (until > GATE.blockUntilTs) GATE.blockUntilTs = until;
        }
    }

    // Проверка языка речи строго по активному флагу: 'allow' | 'reject' | 'check'
    function quickLangCheck(text, expectedLang) {
        if (!expectedLang) return 'allow';
        const clean = String(text || '').trim();
        if (!clean) return 'reject';

        const lettersOnly = clean.replace(/[^\p{L}]/gu, '');
        if (!lettersOnly) return 'allow';

        const total = lettersOnly.length;
        const countRe = (re) => (lettersOnly.match(re) || []).length;
        const cyr = countRe(/[\u0400-\u04FF]/g);
        const lat = countRe(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/g);
        const ar  = countRe(/[\u0600-\u06FF]/g);
        const kana = countRe(/[\u3040-\u30FF]/g);
        const han  = countRe(/[\u4E00-\u9FFF]/g);

        // 1. Строгая проверка алфавита
        if (expectedLang === 'ru' || expectedLang === 'kk') {
            if (cyr / total < 0.7) return 'reject';
            const hasKk = /[әғқңөұүһі]/i.test(clean);
            if (expectedLang === 'ru' && hasKk) return 'reject';
            if (expectedLang === 'kk' && hasKk) return 'allow';

            const words = normText(clean).split(' ').filter(Boolean);
            let ruHits = 0, kkHits = 0;
            for (const w of words) {
                if (LANG_MARKERS.ru.has(w)) ruHits++;
                if (LANG_MARKERS.kk.has(w)) kkHits++;
            }
            if (expectedLang === 'ru') {
                if (kkHits > 0 && ruHits === 0) return 'reject';
                if (ruHits > 0 && kkHits === 0) return 'allow';
            } else {
                if (ruHits > 0 && kkHits === 0) return 'reject';
                if (kkHits > 0 && ruHits === 0) return 'allow';
            }
            return 'check';
        }

        if (expectedLang === 'ar') return (ar / total >= 0.7) ? 'allow' : 'reject';
        if (expectedLang === 'ja') return ((kana + han) / total >= 0.6) ? 'allow' : 'reject';
        if (expectedLang === 'zh') return (kana === 0 && (han / total >= 0.6)) ? 'allow' : 'reject';

        if (LATIN_LANGS.has(expectedLang)) {
            if (cyr > 0 || ar > 0 || kana > 0 || han > 0) return 'reject';
            if (lat / total < 0.7) return 'reject';

            if (/[əƏ]/.test(clean)) return expectedLang === 'az' ? 'allow' : 'reject';
            if (/[ß]/.test(clean)) return expectedLang === 'de' ? 'allow' : 'reject';
            if (/[ñ¿¡]/i.test(clean)) return expectedLang === 'es' ? 'allow' : 'reject';
            if (/[ãõ]/i.test(clean)) return expectedLang === 'pt' ? 'allow' : 'reject';
            if (/[ğış]/i.test(clean) && expectedLang !== 'tr' && expectedLang !== 'az') return 'reject';

            const words = normText(clean).split(' ').filter(Boolean);
            const targetSet = LANG_MARKERS[expectedLang];
            let targetHits = 0;
            let bestForeignHits = 0;
            let bestForeignLang = '';

            if (targetSet) {
                for (const w of words) if (targetSet.has(w)) targetHits++;
            }
            for (const [lang, set] of Object.entries(LANG_MARKERS)) {
                if (lang === expectedLang || !LATIN_LANGS.has(lang)) continue;
                let hits = 0;
                for (const w of words) if (set.has(w)) hits++;
                if (hits > bestForeignHits) {
                    bestForeignHits = hits;
                    bestForeignLang = lang;
                }
            }

            if (bestForeignHits > 0 && targetHits === 0) {
                if (bestForeignHits >= 2 || words.length <= 2 || (bestForeignLang === 'en' && expectedLang !== 'en')) {
                    return 'reject';
                }
            }
            if (bestForeignHits > targetHits && bestForeignHits >= 2) return 'reject';
            if (targetHits >= 2 && bestForeignHits === 0) return 'allow';
            if (targetHits === 1 && words.length === 1 && bestForeignHits === 0) return 'allow';

            return 'check';
        }

        return 'allow';
    }

    async function detectLangRemote(text) {
        const norm = normText(text);
        if (!norm) return '';
        if (GATE.langCache.has(norm)) return GATE.langCache.get(norm);

        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 750) : null;
        try {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(text)}`;
            const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
            const data = await res.json();
            const detected = normLangCode(data && data[2]);
            if (detected) {
                if (GATE.langCache.size > 200) GATE.langCache.clear();
                GATE.langCache.set(norm, detected);
                return detected;
            }
        } catch (e) {
        } finally {
            if (timer) clearTimeout(timer);
        }
        return '';
    }

    // Блок микрофона при прослушивании <audio> (системные звуки игнорируем)
    let audioSeq = 0;
    document.addEventListener('play', (e) => {
        const el = e.target;
        if (!el || el.tagName !== 'AUDIO') return;
        const src = String(el.currentSrc || el.src || '').toLowerCase();
        if (/(message|cash|email|missed|ringtone|calling)\.mp3/i.test(src)) return;
        if (!el._hfGateKey) el._hfGateKey = 'audio_' + (++audioSeq);
        blockForPlayback('', 25000, el._hfGateKey);
    }, true);

    ['ended', 'pause', 'error'].forEach(evtName => {
        document.addEventListener(evtName, (e) => {
            const el = e.target;
            if (el && el.tagName === 'AUDIO' && el._hfGateKey) {
                unblockAfterPlayback(700, el._hfGateKey);
            }
        }, true);
    });

    // Блок микрофона при озвучке speechSynthesis (работает с js/voice.js)
    if (window.speechSynthesis && typeof window.speechSynthesis.speak === 'function' && !window.speechSynthesis._hfMicHooked) {
        const origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
        const origCancel = window.speechSynthesis.cancel ? window.speechSynthesis.cancel.bind(window.speechSynthesis) : null;

        window.speechSynthesis.speak = function (utter) {
            if (utter && !utter._hfMicTracked) {
                utter._hfMicTracked = true;
                const txt = utter.text || '';
                const estMs = Math.max(4000, txt.length * 140);
                blockForPlayback(txt, estMs, 'tts');

                let released = false;
                const release = () => {
                    if (released) return;
                    released = true;
                    unblockAfterPlayback(750, 'tts');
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
                unblockAfterPlayback(300, 'tts');
                return origCancel();
            };
        }
        window.speechSynthesis._hfMicHooked = true;
    }

    // Обёртка SpeechRecognition: тихая, без зависания после прослушивания, строгий замок языка
    const NativeSpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (NativeSpeechRec && !NativeSpeechRec._hfMicWrapped) {
        function LockedSpeechRecognition() {
            const nativeRec = new NativeSpeechRec();
            this._native = nativeRec;
            this._handlers = {};
            this._listeners = { result: [] };
            this._abortedByGate = false;
            this._checkSeq = 0;

            const self = this;

            function deliver(event, finalTxt) {
                if (self._abortedByGate || isPlaybackBlocked()) return;
                if (finalTxt) {
                    if (isEchoOfPlayback(finalTxt)) return;
                    if (isRecentDuplicate(finalTxt, 1500)) return;
                    rememberCommittedPhrase(finalTxt);
                }
                if (typeof self._handlers.onresult === 'function') {
                    self._handlers.onresult.call(self, event);
                }
                self._listeners.result.forEach(fn => {
                    try { fn.call(self, event); } catch (e) {}
                });
            }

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
                const textToCheck = finalTxt || interimTxt;
                if (!textToCheck) return;

                const cleanNorm = normText(textToCheck);
                if (!cleanNorm) return;
                if (finalTxt) {
                    if (cleanNorm.length < 2 && !isCJK(cleanNorm)) return;
                    // Отсекаем тихий фоновый шум и мусор
                    if (maxFinalConf > 0 && maxFinalConf < 0.42 && cleanNorm.length < 10) return;
                }

                if (isEchoOfPlayback(textToCheck)) return;
                if (isRecentDuplicate(textToCheck, finalTxt ? 1500 : 1000)) return;

                const expectedLang = normLangCode(nativeRec.lang) || getActiveRoomSelectedLang();
                const decision = quickLangCheck(textToCheck, expectedLang);

                if (decision === 'reject') return;
                if (decision === 'allow') {
                    deliver(event, finalTxt);
                    return;
                }

                // Неоднозначный текст: промежуточный не показываем, финальный проверяем точно
                if (!finalTxt) return;

                const mySeq = ++self._checkSeq;
                detectLangRemote(finalTxt).then((detected) => {
                    if (self._abortedByGate || isPlaybackBlocked()) return;
                    if (detected && expectedLang && detected !== expectedLang) return;
                    if (mySeq !== self._checkSeq && !finalTxt) return;
                    deliver(event, finalTxt);
                });
            };

            ['onstart', 'onaudiostart', 'onsoundstart', 'onspeechstart', 'onspeechend', 'onsoundend', 'onaudioend', 'onnomatch', 'onerror', 'onend'].forEach(prop => {
                nativeRec[prop] = function () {
                    if (prop === 'onend' && GATE.activeRecognition === self) GATE.activeRecognition = null;
                    if (self._abortedByGate && prop !== 'onend') return;
                    if (typeof self._handlers[prop] === 'function') {
                        return self._handlers[prop].apply(self, arguments);
                    }
                };
            });
        }

        ['lang', 'continuous', 'interimResults', 'maxAlternatives', 'grammars'].forEach(prop => {
            Object.defineProperty(LockedSpeechRecognition.prototype, prop, {
                get() { return this._native[prop]; },
                set(v) { this._native[prop] = v; }
            });
        });

        ['onresult', 'onstart', 'onaudiostart', 'onsoundstart', 'onspeechstart', 'onspeechend', 'onsoundend', 'onaudioend', 'onnomatch', 'onerror', 'onend'].forEach(prop => {
            Object.defineProperty(LockedSpeechRecognition.prototype, prop, {
                get() { return this._handlers[prop] || null; },
                set(fn) { this._handlers[prop] = (typeof fn === 'function') ? fn : null; }
            });
        });

        LockedSpeechRecognition.prototype.start = function () {
            if (GATE.activeRecognition && GATE.activeRecognition !== this) {
                try {
                    GATE.activeRecognition._abortedByGate = true;
                    GATE.activeRecognition._native.abort();
                } catch (e) {}
            }
            // Если язык не задан явно — подставляем активный флаг комнаты/профиля
            if (!normLangCode(this._native.lang)) {
                const langCode = getActiveRoomSelectedLang();
                this._native.lang = BCP47_MAP[langCode] || 'en-US';
            }
            this._abortedByGate = false;
            GATE.activeRecognition = this;
            return this._native.start();
        };

        LockedSpeechRecognition.prototype.stop = function () {
            if (GATE.activeRecognition === this) GATE.activeRecognition = null;
            if (!this._handlers.onresult && !this._handlers.onend) {
                this._abortedByGate = true;
                try { return this._native.abort(); } catch (e) {}
            }
            return this._native.stop();
        };

        LockedSpeechRecognition.prototype.abort = function () {
            this._abortedByGate = true;
            if (GATE.activeRecognition === this) GATE.activeRecognition = null;
            return this._native.abort();
        };

        LockedSpeechRecognition.prototype.addEventListener = function (type, fn, opts) {
            if (type === 'result' && typeof fn === 'function') {
                this._listeners.result.push(fn);
                return;
            }
            return this._native.addEventListener(type, fn, opts);
        };

        LockedSpeechRecognition.prototype.removeEventListener = function (type, fn, opts) {
            if (type === 'result') {
                this._listeners.result = this._listeners.result.filter(f => f !== fn);
                return;
            }
            return this._native.removeEventListener(type, fn, opts);
        };

        LockedSpeechRecognition._hfMicWrapped = true;
        if (window.SpeechRecognition) window.SpeechRecognition = LockedSpeechRecognition;
        if (window.webkitSpeechRecognition) window.webkitSpeechRecognition = LockedSpeechRecognition;
    }

    // =========================================================================
    // ЧАСТЬ 3. ТИХИЙ ШУМОДАВ ДЛЯ AGORA (БЕЗ УСИЛЕНИЯ ФОНА И ШЁПОТА)
    // =========================================================================
    let sharedAudioCtx = null;
    function getSharedAudioContext() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
            try { sharedAudioCtx = new AudioCtx(); } catch (e) { return null; }
        }
        return sharedAudioCtx;
    }
    ['pointerdown', 'touchstart', 'click'].forEach(evt => {
        document.addEventListener(evt, () => {
            const ctx = getSharedAudioContext();
            if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
        }, { passive: true });
    });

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
            return Object.assign({}, base, rawAudio, { echoCancellation: true, noiseSuppression: true, autoGainControl: true });
        }
        return rawAudio;
    }

    const origGetUserMedia = (navigator.mediaDevices && navigator.mediaDevices.getUserMedia)
        ? navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices)
        : null;

    if (origGetUserMedia && !navigator.mediaDevices._hfMicWrapped) {
        navigator.mediaDevices.getUserMedia = function (constraints) {
            if (constraints && constraints.audio) {
                const patched = Object.assign({}, constraints, { audio: buildCleanAudioConstraints(constraints.audio) });
                return origGetUserMedia(patched).catch(() => origGetUserMedia(constraints));
            }
            return origGetUserMedia(constraints);
        };
        navigator.mediaDevices._hfMicWrapped = true;
    }

    async function createQuietAgoraTrack(origCreateMicTrack, config) {
        const ctx = getSharedAudioContext();
        if (!ctx || !origGetUserMedia || !window.AgoraRTC || typeof window.AgoraRTC.createCustomAudioTrack !== 'function') {
            return origCreateMicTrack(config);
        }
        if (ctx.state === 'suspended') { try { await ctx.resume(); } catch (e) {} }
        if (ctx.state !== 'running') return origCreateMicTrack(config);

        const audioConstraints = buildCleanAudioConstraints(true);
        let rawStream = await origGetUserMedia({ audio: audioConstraints, video: false });

        const highpass = ctx.createBiquadFilter();
        highpass.type = 'highpass';
        highpass.frequency.value = 110;
        highpass.Q.value = 0.7;

        const lowpass = ctx.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.value = 5500;
        lowpass.Q.value = 0.7;

        const gateGain = ctx.createGain();
        gateGain.gain.value = 0.0;

        const dest = ctx.createMediaStreamDestination();

        const detectBandpass = ctx.createBiquadFilter();
        detectBandpass.type = 'bandpass';
        detectBandpass.frequency.value = 950;
        detectBandpass.Q.value = 0.6;

        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;

        const silentSink = ctx.createGain();
        silentSink.gain.value = 0.0;

        highpass.connect(lowpass);
        lowpass.connect(gateGain);
        gateGain.connect(dest);

        lowpass.connect(detectBandpass);
        detectBandpass.connect(analyser);
        analyser.connect(silentSink);
        silentSink.connect(dest);

        let sourceNode = ctx.createMediaStreamSource(rawStream);
        sourceNode.connect(highpass);

        const timeData = new Uint8Array(analyser.fftSize);
        let noiseFloor = 0.008;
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

            if (rms < noiseFloor) {
                noiseFloor = Math.max(0.004, noiseFloor * 0.90 + rms * 0.10);
            } else if (!isGateOpen && rms < noiseFloor * 1.8) {
                noiseFloor = Math.min(0.08, noiseFloor * 0.99 + rms * 0.01);
            }

            // Тихий строгий порог: фон комнаты и дальние звуки не открывают микрофон
            const openTh = Math.max(0.018, noiseFloor * 2.2 + 0.009);
            const closeTh = Math.max(0.010, noiseFloor * 1.45 + 0.005);
            const nowMs = Date.now();

            if (rms >= openTh) {
                lastVoiceTs = nowMs;
                if (!isGateOpen) {
                    isGateOpen = true;
                    gateGain.gain.setTargetAtTime(1.0, now, 0.008);
                }
            } else if (isGateOpen) {
                if (rms >= closeTh) {
                    lastVoiceTs = nowMs;
                } else if ((nowMs - lastVoiceTs) > 380) {
                    isGateOpen = false;
                    gateGain.gain.setTargetAtTime(0.0, now, 0.05);
                }
            }
        }, 25);

        const outTrack = dest.stream.getAudioTracks()[0];
        const customTrack = await window.AgoraRTC.createCustomAudioTrack({
            mediaStreamTrack: outTrack,
            encoderConfig: 'speech_standard'
        });

        const stopRawHardware = () => {
            if (sourceNode) { try { sourceNode.disconnect(); } catch (e) {} sourceNode = null; }
            if (rawStream) { rawStream.getTracks().forEach(tr => { try { tr.stop(); } catch (e) {} }); rawStream = null; }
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
            [highpass, lowpass, gateGain, detectBandpass, analyser, silentSink].forEach(n => { try { n.disconnect(); } catch (e) {} });
            try { outTrack.stop(); } catch (e) {}
            if (origClose) return origClose();
        };

        return customTrack;
    }

    function patchAgoraSDK() {
        if (!window.AgoraRTC || typeof window.AgoraRTC.createMicrophoneAudioTrack !== 'function') return false;
        if (window.AgoraRTC._hfQuietMicPatched) return true;

        const origCreateMicTrack = window.AgoraRTC.createMicrophoneAudioTrack.bind(window.AgoraRTC);
        window.AgoraRTC.createMicrophoneAudioTrack = async function (config) {
            const safeConfig = Object.assign({ AEC: true, ANS: true, AGC: true }, config || {}, { AEC: true, ANS: true, AGC: true });
            try {
                return await createQuietAgoraTrack(origCreateMicTrack, safeConfig);
            } catch (err) {
                return origCreateMicTrack(safeConfig);
            }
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
        resumeAfterPlayback: () => unblockAfterPlayback(650, 'manual'),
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
            window.syncMicLangUI();
            window.updateMicPopupsI18n();
        }, 600);
    });

    setInterval(syncRoomsTick, 600);
})();
