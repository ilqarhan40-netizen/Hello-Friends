// --- EMAIL СИСТЕМА (Лимит 10 писем для теста, лёгкий индекс ID, Архив Входящие/Отправленные, i18n 13 языков, Баннер и Защита) ---
window.HF_MAIL_LIMIT = 10; // Лимит писем (для теста 5-10, потом можно увеличить)
window.HF_AUTHOR_EMAIL = 'info@hellofriends.chat';
window.HF_AUTHOR_LINK_ALLOWED_IDS = window.HF_AUTHOR_LINK_ALLOWED_IDS || []; // Резервный список ID

window._emailDirectTargetId = null;
window._emailDirectTargetEmail = '';
window._isCreatorEmailMode = false;
window._mailBannerQueue = window._mailBannerQueue || [];
window.mailArchiveDB = Array.isArray(window.mailArchiveDB) ? window.mailArchiveDB : [];
window._mailArchiveFolder = window._mailArchiveFolder || 'inbox';
window._isMailArchiveViewActive = false;

window._EMAIL_BANNER_DICT = {
    ru: { new_mail_title: 'НОВОЕ ПИСЬМО', new_mail_from: 'Новое письмо от', btn_skip: 'Пропустить', btn_open_mail: 'Перейти в письмо', email_sending: 'Отправка...', email_success: 'Отправлено! ✔️', email_failed: 'Ошибка ❌', attached: 'Прикреплено!', file_uploaded: 'Файл загружен.', folder_inbox: 'Входящие', folder_sent: 'Отправленные', empty_inbox: 'Во входящих пока пусто.', empty_sent: 'Отправленных писем пока нет.', to_label: 'Кому:', link_permission_only: 'Ссылка только по разрешению' },
    en: { new_mail_title: 'NEW EMAIL', new_mail_from: 'New email from', btn_skip: 'Skip', btn_open_mail: 'Open email', email_sending: 'Sending...', email_success: 'Success! ✔️', email_failed: 'Failed ❌', attached: 'Attached!', file_uploaded: 'File securely uploaded.', folder_inbox: 'Inbox', folder_sent: 'Sent', empty_inbox: 'Inbox is empty.', empty_sent: 'No sent emails yet.', to_label: 'To:', link_permission_only: 'Links by permission only' },
    az: { new_mail_title: 'YENİ MƏKTUB', new_mail_from: 'Yeni məktub:', btn_skip: 'Keç', btn_open_mail: 'Məktuba keç', email_sending: 'Göndərilir...', email_success: 'Göndərildi! ✔️', email_failed: 'Xəta ❌', attached: 'Əlavə edildi!', file_uploaded: 'Fayl yükləndi.', folder_inbox: 'Gələnlər', folder_sent: 'Göndərilənlər', empty_inbox: 'Gələnlər qutusu boşdur.', empty_sent: 'Göndərilmiş məktub yoxdur.', to_label: 'Kimə:', link_permission_only: 'Link yalnız icazə ilə' },
    tr: { new_mail_title: 'YENİ E-POSTA', new_mail_from: 'Yeni e-posta:', btn_skip: 'Geç', btn_open_mail: 'E-postaya git', email_sending: 'Gönderiliyor...', email_success: 'Gönderildi! ✔️', email_failed: 'Hata ❌', attached: 'Eklendi!', file_uploaded: 'Dosya yüklendi.', folder_inbox: 'Gelenler', folder_sent: 'Gönderilenler', empty_inbox: 'Gelen kutusu boş.', empty_sent: 'Gönderilen e-posta yok.', to_label: 'Kime:', link_permission_only: 'Bağlantı yalnızca izinle' },
    de: { new_mail_title: 'NEUE E-MAIL', new_mail_from: 'Neue E-Mail von', btn_skip: 'Überspringen', btn_open_mail: 'Öffnen', email_sending: 'Wird gesendet...', email_success: 'Gesendet! ✔️', email_failed: 'Fehler ❌', attached: 'Angehängt!', file_uploaded: 'Datei hochgeladen.', folder_inbox: 'Eingang', folder_sent: 'Gesendet', empty_inbox: 'Posteingang ist leer.', empty_sent: 'Noch keine gesendeten E-Mails.', to_label: 'An:', link_permission_only: 'Links nur mit Erlaubnis' },
    kk: { new_mail_title: 'ЖАҢА ХАТ', new_mail_from: 'Жаңа хат:', btn_skip: 'Өткізіп жіберу', btn_open_mail: 'Хатқа өту', email_sending: 'Жіберілуде...', email_success: 'Жіберілді! ✔️', email_failed: 'Қате ❌', attached: 'Тіркелді!', file_uploaded: 'Файл жүктелді.', folder_inbox: 'Кіріс', folder_sent: 'Жіберілгендер', empty_inbox: 'Кіріс хаттар жоқ.', empty_sent: 'Жіберілген хаттар жоқ.', to_label: 'Кімге:', link_permission_only: 'Сілтеме тек рұқсатпен' },
    ar: { new_mail_title: 'بريد جديد', new_mail_from: 'رسالة جديدة من', btn_skip: 'تخطي', btn_open_mail: 'فتح الرسالة', email_sending: 'جارٍ الإرسال...', email_success: 'تم الإرسال! ✔️', email_failed: 'فشل ❌', attached: 'تم الإرفاق!', file_uploaded: 'تم رفع الملف.', folder_inbox: 'الوارد', folder_sent: 'المرسل', empty_inbox: 'صندوق الوارد فارغ.', empty_sent: 'لا توجد رسائل مرسلة.', to_label: 'إلى:', link_permission_only: 'الروابط بإذن فقط' },
    it: { new_mail_title: 'NUOVA EMAIL', new_mail_from: 'Nuova email da', btn_skip: 'Salta', btn_open_mail: 'Apri email', email_sending: 'Invio...', email_success: 'Inviata! ✔️', email_failed: 'Errore ❌', attached: 'Allegato!', file_uploaded: 'File caricato.', folder_inbox: 'In arrivo', folder_sent: 'Inviate', empty_inbox: 'Nessuna email ricevuta.', empty_sent: 'Nessuna email inviata.', to_label: 'A:', link_permission_only: 'Link solo su autorizzazione' },
    es: { new_mail_title: 'NUEVO CORREO', new_mail_from: 'Nuevo correo de', btn_skip: 'Omitir', btn_open_mail: 'Ir al correo', email_sending: 'Enviando...', email_success: '¡Enviado! ✔️', email_failed: 'Error ❌', attached: '¡Adjuntado!', file_uploaded: 'Archivo subido.', folder_inbox: 'Recibidos', folder_sent: 'Enviados', empty_inbox: 'Bandeja de entrada vacía.', empty_sent: 'No hay correos enviados.', to_label: 'Para:', link_permission_only: 'Enlaces solo con permiso' },
    fr: { new_mail_title: 'NOUVEL E-MAIL', new_mail_from: 'Nouvel e-mail de', btn_skip: 'Ignorer', btn_open_mail: 'Ouvrir', email_sending: 'Envoi...', email_success: 'Envoyé ! ✔️', email_failed: 'Échec ❌', attached: 'Joint !', file_uploaded: 'Fichier téléchargé.', folder_inbox: 'Reçus', folder_sent: 'Envoyés', empty_inbox: 'Boîte de réception vide.', empty_sent: 'Aucun e-mail envoyé.', to_label: 'À :', link_permission_only: 'Liens sur autorisation uniquement' },
    pt: { new_mail_title: 'NOVO E-MAIL', new_mail_from: 'Novo e-mail de', btn_skip: 'Pular', btn_open_mail: 'Abrir e-mail', email_sending: 'Enviando...', email_success: 'Enviado! ✔️', email_failed: 'Erro ❌', attached: 'Anexado!', file_uploaded: 'Arquivo enviado.', folder_inbox: 'Recebidos', folder_sent: 'Enviados', empty_inbox: 'Caixa de entrada vazia.', empty_sent: 'Nenhum e-mail enviado.', to_label: 'Para:', link_permission_only: 'Links somente com permissão' },
    ja: { new_mail_title: '新着メール', new_mail_from: '新着メール:', btn_skip: 'スキップ', btn_open_mail: 'メールを開く', email_sending: '送信中...', email_success: '送信完了! ✔️', email_failed: '失敗 ❌', attached: '添付完了!', file_uploaded: 'アップロード完了。', folder_inbox: '受信トレイ', folder_sent: '送信済み', empty_inbox: '受信メールはありません。', empty_sent: '送信メールはありません。', to_label: '宛先:', link_permission_only: 'リンクは許可制です' },
    zh: { new_mail_title: '新邮件', new_mail_from: '新邮件来自', btn_skip: '跳过', btn_open_mail: '查看邮件', email_sending: '发送中...', email_success: '已发送! ✔️', email_failed: '失败 ❌', attached: '已附加!', file_uploaded: '文件已上传。', folder_inbox: '收件箱', folder_sent: '已发送', empty_inbox: '收件箱为空。', empty_sent: '暂无已发送邮件。', to_label: '收件人:', link_permission_only: '链接仅限授权发送' }
};

window._getMailDb = function() {
    if (typeof db !== 'undefined' && db) return db;
    if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length) return firebase.database();
    return null;
};

window._safeMailPhoto = function(url) {
    return (typeof url === 'string' && url && !url.startsWith('data:') && url.length < 500) ? url : '';
};

window._resolveMailAvatar = function(fromId, fallbackPhoto) {
    if (fromId && Array.isArray(window.participants)) {
        const part = window.participants.find(p => p && String(p.id) === String(fromId));
        if (part && part.photo) return part.photo;
    }
    if (fromId && window.myProfileInfo && String(window.myProfileInfo.id) === String(fromId) && window.myProfileInfo.photo) {
        return window.myProfileInfo.photo;
    }
    return fallbackPhoto || '';
};

window._sanitizeEmailKey = function(email) {
    return String(email || '').trim().toLowerCase().replace(/[.#$\[\]\/]/g, ',');
};

window._formatMailDate = function(ts) {
    const d = ts ? new Date(ts) : new Date();
    if (isNaN(d.getTime())) return new Date().toLocaleDateString();
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

window._extractEmailsFromObj = function(obj, depth = 0, out = new Set()) {
    if (!obj || depth > 5) return out;
    if (typeof obj === 'string') {
        const matches = obj.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
        if (matches) {
            matches.forEach(m => out.add(m.trim().toLowerCase()));
        }
        return out;
    }
    if (Array.isArray(obj)) {
        for (let i = 0; i < obj.length; i++) {
            window._extractEmailsFromObj(obj[i], depth + 1, out);
        }
        return out;
    }
    if (typeof obj === 'object') {
        const keys = Object.keys(obj);
        for (let i = 0; i < keys.length; i++) {
            window._extractEmailsFromObj(obj[keys[i]], depth + 1, out);
        }
    }
    return out;
};

window._objMatchesEmail = function(obj, targetEmailLower) {
    if (!obj || !targetEmailLower) return false;
    const found = window._extractEmailsFromObj(obj);
    return found.has(targetEmailLower);
};

// ==========================================
// ЗАЩИТА: АНТИСПАМ, УГРОЗЫ, МАТ, ССЫЛКИ ПО ID И ЗНАЧОК «СТОП»
// ==========================================
window._isAuthorOwner = function() {
    if (window.isGodMode === true) return true;
    const prof = window.myProfileInfo || {};
    if (prof.isAdmin === true || prof.role === 'admin' || prof.role === 'creator') return true;
    const name = String(prof.name || window.myUsername || '').toLowerCase();
    if (name.includes('ilgar')) return true;
    if (window._objMatchesEmail(prof, window.HF_AUTHOR_EMAIL)) return true;
    if (window._objMatchesEmail(prof, 'hellofriendsaap@gmail.com')) return true;
    return false;
};

window._playMailStopSound = function() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.18);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
        setTimeout(() => { try { ctx.close(); } catch (e) {} }, 400);
    } catch (e) {}
};

window._triggerMailStopFeedback = function(reason) {
    window._playMailStopSound();
    try { if (navigator.vibrate) navigator.vibrate([90, 50, 90]); } catch (e) {}

    if (!document.getElementById('hf-mail-stop-styles')) {
        const st = document.createElement('style');
        st.id = 'hf-mail-stop-styles';
        st.textContent = `
            @keyframes hfStopPop {
                0% { opacity: 0; transform: scale(0.72); }
                20% { opacity: 1; transform: scale(1.06); }
                35% { transform: scale(1); }
                82% { opacity: 1; transform: scale(1); }
                100% { opacity: 0; transform: scale(0.9); }
            }
            .hf-mail-stop-overlay {
                position: fixed;
                inset: 0;
                z-index: 100005;
                display: flex;
                align-items: center;
                justify-content: center;
                pointer-events: none;
                padding: 20px;
            }
            .hf-mail-stop-box {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 10px;
                padding: 18px 24px;
                border-radius: 22px;
                background: rgba(17, 27, 33, 0.94);
                border: 1.5px solid rgba(239, 68, 68, 0.78);
                box-shadow: 0 0 36px rgba(239, 68, 68, 0.42), 0 14px 40px rgba(0, 0, 0, 0.7);
                animation: hfStopPop var(--hf-stop-dur, 1.5s) ease forwards;
            }
            .hf-mail-stop-icon {
                width: 62px;
                height: 62px;
                border-radius: 50%;
                background: rgba(239, 68, 68, 0.16);
                border: 2.5px solid #ef4444;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #ef4444;
                box-shadow: 0 0 20px rgba(239, 68, 68, 0.35);
            }
            .hf-mail-stop-text {
                color: #fecaca;
                font-size: 13px;
                font-weight: 700;
                text-align: center;
                max-width: 240px;
                line-height: 1.35;
            }
        `;
        document.head.appendChild(st);
    }

    const old = document.getElementById('hf-mail-stop-overlay');
    if (old) old.remove();

    const isLink = (reason === 'link');
    const durMs = isLink ? 2200 : 1500;
    const dict = window.getEmailBannerI18n();
    const caption = isLink ? (dict.link_permission_only || 'Links by permission only') : '';

    const wrap = document.createElement('div');
    wrap.id = 'hf-mail-stop-overlay';
    wrap.className = 'hf-mail-stop-overlay';
    wrap.innerHTML = `
        <div class="hf-mail-stop-box" style="--hf-stop-dur:${durMs}ms;">
            <div class="hf-mail-stop-icon">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
                </svg>
            </div>
            ${caption ? `<div class="hf-mail-stop-text">${window._escapeEmailHtml(caption)}</div>` : ''}
        </div>
    `;
    document.body.appendChild(wrap);

    setTimeout(() => {
        if (wrap && wrap.parentNode) wrap.remove();
    }, durMs + 60);
};

window._mailContainsAbuseOrThreat = function(rawText) {
    if (!rawText) return false;
    const low = String(rawText).toLowerCase();

    // Антиспам на бессмысленный повтор одного символа подряд (12+ раз)
    if (/(.)\1{11,}/u.test(low)) return true;

    const collapsed = low
        .replace(/([a-zа-яёəöüçşğı])[\.\*\-_]+(?=[a-zа-яёəöüçşğı])/gi, '$1')
        .replace(/(.)\1{2,}/g, '$1');

    const patterns = [
        // Угрозы (RU / EN / AZ / TR)
        /(^|[^а-яё])(убью|убить|зарежу|зарезать|пристрелю|пристрелить|взорву|взорвать|сдохни|сдохнешь|умри|вырежу|перережу|сожгу тебя|уничтожу тебя|сломаю тебе|разобью тебе|найду тебя и)(?=$|[^а-яё])/i,
        /\b(kill you|i will kill|gonna kill|murder you|shoot you|stab you|bomb you|blow up|go die|hope you die|destroy you)\b/i,
        /\b(öldürəcəm|öldürərəm|öldürecem|öldüreceğim|öldürürüm|gəbər|geber|kəsəcəm|kesecem|parçalayacam|partladacam|bombalayacam|canını alacam)\b/i,
        // Явный мат и грубые оскорбления (RU / EN / AZ / TR)
        /(^|[^а-яё])(хуй|хуя|хуе|хуё|хуи|хую|пизд|ебат|ебан|ёбан|ебал|ебёт|ебет|ебуч|ебло|ёбл|заеб|заёб|наеб|наёб|уеб|уёб|выеб|доеб|отъеб|съеб|бляд|блять|блядь|мудак|мудил|гандон|гондон|пидор|пидар|шлюх|ублюд|долбоеб|долбоёб)/i,
        /(^|[^а-яё])(сука|суки|сучка|сучку|мразь|тварь|чмо)(?=$|[^а-яё])/i,
        /\b(fuck|fucking|fucked|fucker|motherfucker|shit|bullshit|bitch|asshole|bastard|dickhead|cunt|whore|slut|faggot|nigger)\b/i,
        /\b(siktir|sikim|sikəm|sikərəm|sikerim|amcıq|amcık|qəhbə|kahpe|orospu|pezevenk|oğraş|ogras|yarrak|yaraq|piç|bicbala|ananı|ananın)\b/i
    ];

    for (let i = 0; i < patterns.length; i++) {
        if (patterns[i].test(low) || patterns[i].test(collapsed)) return true;
    }
    return false;
};

window._mailContainsLink = function(rawText) {
    if (!rawText) return false;
    const cleaned = String(rawText).toLowerCase().replace(/info@hellofriends\.chat/gi, ' ');
    if (/(https?:\/\/|ftp:\/\/|tg:\/\/|www\.)/i.test(cleaned)) return true;
    if (/\b(t\.me|wa\.me|youtu\.be|bit\.ly|tinyurl\.com|clck\.ru|vk\.com|instagram\.com|tiktok\.com|facebook\.com|fb\.com|x\.com|twitter\.com|discord\.gg)\b/i.test(cleaned)) return true;

    const withoutEmails = cleaned.replace(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi, ' ');
    if (/\b[a-z0-9][a-z0-9-]{0,61}\.(com|ru|net|org|az|tr|io|me|gg|tv|xyz|info|biz|co|cc|ly|app|chat|site|online|store|shop|pro|club|top|su|ua|kz|de|fr|it|es|uk|cn|jp|gov|edu|рф)\b/i.test(withoutEmails)) {
        return true;
    }
    return false;
};

window.isAuthorLinkAllowed = async function(userId, database) {
    if (window._isAuthorOwner()) return true;
    const uid = String(userId || '').trim();
    if (!uid || uid === 'guest') return false;

    if (Array.isArray(window.HF_AUTHOR_LINK_ALLOWED_IDS) && window.HF_AUTHOR_LINK_ALLOWED_IDS.map(String).includes(uid)) {
        return true;
    }
    if (database) {
        try {
            const snap = await database.ref('author_link_whitelist/' + uid).once('value');
            if (snap && snap.exists() && snap.val()) return true;
        } catch (e) {}
    }
    return false;
};

window.setAuthorLinkPermission = async function(userId, allowed) {
    const uid = String(userId || '').trim();
    const database = window._getMailDb();
    if (!uid || !database) return false;
    try {
        if (allowed) {
            await database.ref('author_link_whitelist/' + uid).set({
                allowed: true,
                updatedAt: firebase.database.ServerValue.TIMESTAMP
            });
        } else {
            await database.ref('author_link_whitelist/' + uid).remove();
        }
        return true;
    } catch (e) {
        console.error('Whitelist update failed:', e);
        return false;
    }
};

window.openAuthorLinksManager = async function() {
    if (!window._isAuthorOwner()) return;
    const database = window._getMailDb();

    let allowedMap = {};
    if (database) {
        try {
            const snap = await database.ref('author_link_whitelist').once('value');
            if (snap && snap.exists()) allowedMap = snap.val() || {};
        } catch (e) {}
    }

    let modal = document.getElementById('hf-author-links-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'hf-author-links-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:100002;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(5,11,15,0.82);backdrop-filter:blur(8px);';
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
        document.body.appendChild(modal);
    }

    const allowedIds = Object.keys(allowedMap).filter(k => allowedMap[k]);
    const parts = (window.participants || []).filter(p => p && p.id && p.id !== 'ai' && String(p.id) !== String(window.myProfileInfo?.id || ''));

    const allowedHtml = allowedIds.length
        ? allowedIds.map(id => {
            const p = parts.find(x => String(x.id) === String(id));
            const label = p && p.name ? `${window._escapeEmailHtml(p.name)} (${window._escapeEmailHtml(id)})` : window._escapeEmailHtml(id);
            return `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:rgba(0,250,173,0.08);border:1px solid rgba(0,250,173,0.28);margin-bottom:6px;">
                    <span style="font-size:12px;color:#e5f2ed;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${label}</span>
                    <button type="button" onclick="window.setAuthorLinkPermission('${String(id).replace(/'/g, "\\'")}', false).then(()=>window.openAuthorLinksManager())" style="border:none;background:rgba(239,68,68,0.2);color:#f87171;border-radius:8px;padding:4px 9px;font-size:12px;font-weight:700;cursor:pointer;">✕</button>
                </div>
            `;
        }).join('')
        : '<div style="font-size:12px;color:#8696a0;text-align:center;padding:8px 0;">Список пока пуст</div>';

    const quickPartsHtml = parts.length
        ? parts.slice(0, 12).map(p => {
            const isOk = Boolean(allowedMap[p.id]);
            return `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);margin-bottom:6px;">
                    <div style="overflow:hidden;">
                        <div style="font-size:12px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${window._escapeEmailHtml(p.name || 'User')}</div>
                        <div style="font-size:10px;color:#8696a0;">ID: ${window._escapeEmailHtml(p.id)}</div>
                    </div>
                    <button type="button" onclick="window.setAuthorLinkPermission('${String(p.id).replace(/'/g, "\\'")}', ${!isOk}).then(()=>window.openAuthorLinksManager())" style="border:none;border-radius:8px;padding:6px 10px;font-size:11px;font-weight:700;cursor:pointer;background:${isOk ? 'rgba(239,68,68,0.22)' : '#00a884'};color:${isOk ? '#f87171' : '#111b21'};">
                        ${isOk ? 'Забрать' : 'Разрешить'}
                    </button>
                </div>
            `;
        }).join('')
        : '';

    modal.innerHTML = `
        <div style="width:100%;max-width:360px;max-height:82vh;overflow-y:auto;padding:20px;border-radius:22px;background:#111b21;border:1px solid rgba(0,250,173,0.45);box-shadow:0 20px 50px rgba(0,0,0,0.75);color:#fff;font-family:inherit;box-sizing:border-box;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
                <span style="font-size:14px;font-weight:700;color:#00faad;">🔗 Доступ к ссылкам (ID)</span>
                <button type="button" onclick="document.getElementById('hf-author-links-modal')?.remove()" style="width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,0.15);background:rgba(255,255,255,0.08);color:#fff;cursor:pointer;">✕</button>
            </div>
            <div style="display:flex;gap:8px;margin-bottom:14px;">
                <input id="hf-allow-id-input" type="text" placeholder="Введите ID пользователя..." style="flex:1;padding:9px 12px;border-radius:10px;border:1px solid #2a3942;background:#202c33;color:#fff;font-size:13px;outline:none;">
                <button type="button" onclick="(function(){const v=document.getElementById('hf-allow-id-input')?.value.trim();if(v)window.setAuthorLinkPermission(v,true).then(()=>window.openAuthorLinksManager());})()" style="padding:9px 14px;border:none;border-radius:10px;background:#00a884;color:#111b21;font-size:14px;font-weight:700;cursor:pointer;">+</button>
            </div>
            <div style="font-size:11px;font-weight:700;color:#8696a0;text-transform:uppercase;margin-bottom:6px;">Разрешённые ID (${allowedIds.length})</div>
            <div style="margin-bottom:12px;">${allowedHtml}</div>
            ${quickPartsHtml ? `<div style="font-size:11px;font-weight:700;color:#8696a0;text-transform:uppercase;margin-bottom:6px;">Участники</div><div>${quickPartsHtml}</div>` : ''}
        </div>
    `;
};

window.openEmailModal = function() {
    window._isCreatorEmailMode = false;
    if (window.closeDropdown) window.closeDropdown();
    const modal = document.getElementById('email-modal');
    if (modal) modal.classList.add('active');
};

window.openDirectEmail = function(email, targetUserId = null, fromCreator = false) {
    window.openEmailModal();
    window._isCreatorEmailMode = Boolean(fromCreator);
    const cleanEmail = String(email || '').trim();
    const toInput = document.getElementById('email-to');
    if (toInput && cleanEmail) toInput.value = cleanEmail;

    window._emailDirectTargetEmail = cleanEmail.toLowerCase();
    if (targetUserId) {
        window._emailDirectTargetId = String(targetUserId);
    } else if (cleanEmail) {
        const found = (window.participants || []).find(p =>
            p && p.id && p.id !== 'ai' && window._objMatchesEmail(p, cleanEmail.toLowerCase())
        );
        window._emailDirectTargetId = found ? String(found.id) : null;
    } else {
        window._emailDirectTargetId = null;
    }
};

// Лёгкий поиск ID получателя (0 лишних выгрузок всей базы — только память + 1 ключ email_index)
window.resolveEmailTargetId = async function(toEmail, database) {
    const cleanLower = String(toEmail || '').trim().toLowerCase();
    const safeFallback = window._sanitizeEmailKey(cleanLower);
    if (!cleanLower) return safeFallback;

    // 1. Поиск в уже загруженных участниках (0 байт трафика)
    const fromParticipants = (window.participants || []).find(p => {
        if (!p || !p.id || p.id === 'ai') return false;
        if (String(p.id).toLowerCase() === cleanLower) return true;
        return window._objMatchesEmail(p, cleanLower);
    });
    if (fromParticipants && fromParticipants.id) {
        return String(fromParticipants.id);
    }

    // 2. Проверка собственного профиля (0 байт трафика)
    if (window.myProfileInfo && window.myProfileInfo.id && window._objMatchesEmail(window.myProfileInfo, cleanLower)) {
        return String(window.myProfileInfo.id);
    }

    // 3. Сохранённый ID из визитки (0 байт трафика)
    if (window._emailDirectTargetId && window._emailDirectTargetEmail === cleanLower) {
        return String(window._emailDirectTargetId);
    }

    // 4. Точечный поиск по лёгкому индексу email_index/{safeEmailKey} (~30 байт вместо всей базы)
    if (database && safeFallback) {
        try {
            const snap = await database.ref('email_index/' + safeFallback).once('value');
            if (snap && snap.exists() && snap.val()) {
                return String(snap.val());
            }
        } catch (err) {}
    }

    // 5. Резервный ключ по нормализованному email
    return safeFallback;
};

window.handleEmailAttachment = function(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Защита от слива мегабайт в Realtime Database
    if (file.size > 300 * 1024) {
        alert('Для экономии трафика в тестовом режиме размер вложения ограничен 300 КБ.');
        event.target.value = '';
        return;
    }

    const textEl = document.getElementById('email-text');
    textEl.value += `\n[Uploading ${file.name}...]`;
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64Data = e.target.result;
        const database = window._getMailDb();
        if (!database) return;
        const newRef = database.ref('email_attachments').push();
        newRef.set({
            name: file.name,
            data: base64Data,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        }).then(() => {
            textEl.value = textEl.value.replace(
                `\n[Uploading ${file.name}...]`,
                `\n📎 Attachment Link: https://secure-cloud.hf/file/${newRef.key}`
            );
            const dict = window.getEmailBannerI18n();
            if (window.showToast) {
                window.showToast(dict.attached || 'Attached!', dict.file_uploaded || 'File securely uploaded.', '', '');
            }
        });
    };
    reader.readAsDataURL(file);
};

// ==========================================
// АРХИВ ПОЧТЫ: ВХОДЯЩИЕ И ОТПРАВЛЕННЫЕ
// ==========================================
window._upsertMailItem = function(item) {
    if (!item || !item.id) return;
    window.mailArchiveDB = Array.isArray(window.mailArchiveDB) ? window.mailArchiveDB : [];
    const idx = window.mailArchiveDB.findIndex(m => m && String(m.id) === String(item.id));
    if (idx >= 0) {
        window.mailArchiveDB[idx] = Object.assign({}, window.mailArchiveDB[idx], item);
    } else {
        window.mailArchiveDB.unshift(item);
    }
    window.mailArchiveDB.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    // Держим в памяти не больше лимита * 2 (входящие + отправленные)
    const maxCap = (window.HF_MAIL_LIMIT || 10) * 2;
    if (window.mailArchiveDB.length > maxCap) {
        window.mailArchiveDB.length = maxCap;
    }
};

window._updateMailUnreadBadges = function() {
    const inboxItems = (window.mailArchiveDB || []).filter(m => m && m.folder !== 'sent');
    const unreadCount = inboxItems.filter(m => Boolean(m.unread)).length;

    const badgeEl = document.getElementById('mail-badge');
    const archiveMenuBadge = document.getElementById('archive-unread-badge');
    if (badgeEl) {
        if (unreadCount > 0) badgeEl.classList.remove('hidden');
        else badgeEl.classList.add('hidden');
    }
    if (archiveMenuBadge) {
        if (unreadCount > 0) archiveMenuBadge.classList.remove('hidden');
        else archiveMenuBadge.classList.add('hidden');
    }
    if (typeof window.updateTopTabsGlow === 'function') {
        window.updateTopTabsGlow();
    }
    return unreadCount;
};

window.switchMailFolder = function(folder) {
    window._mailArchiveFolder = (folder === 'sent') ? 'sent' : 'inbox';
    window._hfRenderEmailArchive();
};

window._hfRenderEmailArchive = function() {
    window._isMailArchiveViewActive = true;
    const list = document.getElementById('archive-list');
    const unreadCount = window._updateMailUnreadBadges();
    if (!list) return;

    const d = window.getEmailBannerI18n();
    const currentFolder = window._mailArchiveFolder || 'inbox';

    const inboxItems = (window.mailArchiveDB || []).filter(m => m && m.folder !== 'sent');
    const sentItems = (window.mailArchiveDB || []).filter(m => m && m.folder === 'sent');
    const visibleItems = (currentFolder === 'sent') ? sentItems : inboxItems;

    const inboxBtnClass = currentFolder === 'inbox'
        ? 'bg-[#00a884] text-[#111b21] shadow-sm'
        : 'bg-[#202c33] text-[#8696a0] hover:text-white';
    const sentBtnClass = currentFolder === 'sent'
        ? 'bg-[#00a884] text-[#111b21] shadow-sm'
        : 'bg-[#202c33] text-[#8696a0] hover:text-white';

    list.innerHTML = `
        <div id="hf-mail-folder-tabs" class="flex gap-2 mb-3">
            <button type="button" onclick="window.switchMailFolder('inbox')" class="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${inboxBtnClass}">
                <i class="fa-solid fa-inbox"></i>
                <span>${window._escapeEmailHtml(d.folder_inbox || 'Inbox')}</span>
                ${unreadCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[0.65rem] leading-none">${unreadCount}</span>` : `<span class="opacity-75 text-[0.7rem]">(${inboxItems.length})</span>`}
            </button>
            <button type="button" onclick="window.switchMailFolder('sent')" class="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${sentBtnClass}">
                <i class="fa-solid fa-paper-plane"></i>
                <span>${window._escapeEmailHtml(d.folder_sent || 'Sent')}</span>
                <span class="opacity-75 text-[0.7rem]">(${sentItems.length})</span>
            </button>
        </div>
    `;

    if (visibleItems.length === 0) {
        const emptyText = currentFolder === 'sent'
            ? (d.empty_sent || 'No sent emails yet.')
            : (d.empty_inbox || 'Inbox is empty.');
        list.innerHTML += `<p class="text-center text-sm text-[#8696a0] mt-6">${window._escapeEmailHtml(emptyText)}</p>`;
        return;
    }

    visibleItems.forEach(mail => {
        const isSent = mail.folder === 'sent';
        const isUnread = !isSent && Boolean(mail.unread);
        const unreadDot = isUnread
            ? `<div class="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)] shrink-0"></div>`
            : ``;
        const bgClass = isUnread ? 'bg-[#202c33] border-[#3b82f6]/40' : 'bg-[#111b21] border-[#2a3942] opacity-90';
        const textBold = isUnread ? 'text-white font-bold' : 'text-[#e9edef]';
        const safeSubject = String(mail.subject || 'No Subject').replace(/'/g, "\\'").replace(/"/g, '&quot;');
        const dateLabel = mail.date || window._formatMailDate(mail.timestamp);

        const senderLabel = isSent
            ? `${d.to_label || 'To:'} ${mail.to || String(mail.from || '').replace(/^To:\s*/i, '')}`
            : `${mail.fromFlag ? mail.fromFlag + ' ' : ''}${mail.from || 'System'}`;

        const resolvedPhoto = !isSent ? window._resolveMailAvatar(mail.fromId, mail.fromPhoto) : '';
        const iconHtml = resolvedPhoto
            ? `<img src="${window._escapeEmailHtml(resolvedPhoto)}" class="w-10 h-10 shrink-0 rounded-full object-cover border border-[#2a3942]">`
            : `<div class="w-10 h-10 shrink-0 rounded-full bg-[#111b21] border border-[#2a3942] flex items-center justify-center text-[#8696a0]">
                   <i class="fa-solid ${isSent ? 'fa-paper-plane text-[#00a884]' : 'fa-envelope text-blue-400'}"></i>
               </div>`;

        const item = document.createElement('div');
        item.id = mail.id;
        item.className = `flex items-center justify-between p-3 rounded-xl border hover:border-[#00a884] transition shadow-sm ${bgClass} mb-2 relative`;
        item.innerHTML = `
            <div class="flex items-center gap-3 flex-1 overflow-hidden cursor-pointer" onclick="window.viewSpecificEmail('${mail.id}')">
                ${iconHtml}
                <div class="flex flex-col flex-1 overflow-hidden">
                    <div class="flex justify-between items-center w-full gap-2">
                        <span class="text-xs text-[#8696a0] truncate">${window._escapeEmailHtml(senderLabel)}</span>
                        <span class="text-[0.65rem] text-[#8696a0] shrink-0">${window._escapeEmailHtml(dateLabel)}</span>
                    </div>
                    <span class="${textBold} text-sm truncate w-full mt-0.5">${window._escapeEmailHtml(mail.subject || 'No Subject')}</span>
                </div>
                ${unreadDot}
            </div>
            <button onclick="window.openArchiveActionMenu(event, '${mail.id}', '${safeSubject}', 'email')" class="text-[#8696a0] hover:text-white transition p-2 text-xl shrink-0 ml-1 relative z-[100]">
                <i class="fa-solid fa-ellipsis-vertical pointer-events-none"></i>
            </button>
        `;
        list.appendChild(item);
    });
};

window.renderEmailArchive = window._hfRenderEmailArchive;

// Хук на переключение вкладок архива и просмотр письма (без двойных записей в Firebase)
window._bindMailArchiveHooks = function() {
    window.renderEmailArchive = window._hfRenderEmailArchive;

    if (typeof window.switchArchiveTab === 'function' && !window.switchArchiveTab._hfMailWrapped) {
        const origSwitch = window.switchArchiveTab;
        const wrappedSwitch = function(tab) {
            window._isMailArchiveViewActive = (tab === 'mail' || tab === 'email');
            const res = origSwitch.apply(this, arguments);
            if (window._isMailArchiveViewActive) {
                window._hfRenderEmailArchive();
            }
            return res;
        };
        wrappedSwitch._hfMailWrapped = true;
        window.switchArchiveTab = wrappedSwitch;
    }

    if (typeof window.viewSpecificEmail === 'function' && !window.viewSpecificEmail._hfMailWrapped) {
        const origView = window.viewSpecificEmail;
        const wrappedView = function(id) {
            const mail = (window.mailArchiveDB || []).find(e => e && String(e.id) === String(id));
            const res = origView.apply(this, arguments);
            if (mail && mail.unread && mail.folder !== 'sent') {
                mail.unread = false;
                const database = window._getMailDb();
                if (database && mail.dbPath) {
                    database.ref(mail.dbPath + '/unread').set(false).catch(() => {});
                } else if (database && window.myProfileInfo?.id) {
                    database.ref('emails/' + window.myProfileInfo.id + '/' + id + '/unread').set(false).catch(() => {});
                }
                window._updateMailUnreadBadges();
                if (window._isMailArchiveViewActive) window._hfRenderEmailArchive();
            }
            return res;
        };
        wrappedView._hfMailWrapped = true;
        window.viewSpecificEmail = wrappedView;
    }
};

window.addEventListener('load', () => {
    window._bindMailArchiveHooks();
    setTimeout(window._bindMailArchiveHooks, 800);
});

window.sendEmailForm = async function(e) {
    e.preventDefault();

    const btn = e.target.querySelector('button[type="submit"]');
    if (!btn || btn.disabled) return;

    const toEl = document.getElementById('email-to');
    const subjEl = document.getElementById('email-subject');
    const textEl = document.getElementById('email-text');

    const to = (toEl?.value || '').trim();
    const subj = (subjEl?.value || '').trim();
    const text = (textEl?.value || '').trim();
    const combinedText = `${subj} ${text}`.trim();

    const isAuthorEmail = to.toLowerCase() === window.HF_AUTHOR_EMAIL;
    const isFromCreatorCard = Boolean(window._isCreatorEmailMode) && isAuthorEmail;
    const database = window._getMailDb();
    const myId = String(window.myProfileInfo?.id || localStorage.getItem('hf_active_user') || '');

    // 1. Проверка угроз, мата и спама — при срабатывании «Стоп» + звук + обнуление текста письма
    if (window._mailContainsAbuseOrThreat(combinedText)) {
        window._triggerMailStopFeedback('abuse');
        if (subjEl) subjEl.value = '';
        if (textEl) textEl.value = '';
        return;
    }

    // 2. Антифлуд (30 сек для обычной почты, 60 сек для писем автору; владельца не ограничиваем)
    if (!window._isAuthorOwner()) {
        const cdKey = isAuthorEmail ? 'hf_last_author_mail_ts' : 'hf_last_mail_ts';
        const cdMs = isAuthorEmail ? 60000 : 30000;
        const lastTs = parseInt(localStorage.getItem(cdKey) || '0', 10);
        if (lastTs && (Date.now() - lastTs < cdMs)) {
            window._triggerMailStopFeedback('abuse');
            if (subjEl) subjEl.value = '';
            if (textEl) textEl.value = '';
            return;
        }
    }

    // 3. Проверка ссылок ТОЛЬКО для писем автору — без обнуления текста, подпись «Ссылка только по разрешению»
    if (isAuthorEmail && window._mailContainsLink(combinedText)) {
        btn.disabled = true;
        const allowed = await window.isAuthorLinkAllowed(myId, database);
        btn.disabled = false;
        if (!allowed) {
            window._triggerMailStopFeedback('link');
            return;
        }
    }

    const dict = window.getEmailBannerI18n();
    const originalHTML = btn.innerHTML;

    btn.disabled = true;
    btn.innerText = dict.email_sending || 'Sending...';
    btn.classList.add('animate-pulse');

    const templateParams = {
        to_email: to,
        subject: subj,
        message: text,
        from_name: window.myUsername || 'User'
    };

    // 4. Отправка через EmailJS
    emailjs.send("service_9pdd32d", "template_slxkkuk", templateParams, "NXn0TeAF95L5qScxO").then(async function() {
        try {
            localStorage.setItem(isAuthorEmail ? 'hf_last_author_mail_ts' : 'hf_last_mail_ts', String(Date.now()));
        } catch (err) {}

        // 5. Firebase: при заходе через карточку создателя — без баннера и push; обычная почта работает как раньше
        try {
            const targetId = await window.resolveEmailTargetId(to, database);
            const safeMyPhoto = window._safeMailPhoto(window.myProfileInfo?.photo);

            if (database) {
                let inboxKey = null;

                // А. Сохраняем письмо во ВХОДЯЩИЕ получателя (если это не тихая отправка через карточку создателя)
                if (!isFromCreatorCard) {
                    const inboxRef = database.ref('emails/' + targetId).push();
                    inboxKey = inboxRef.key;
                    await inboxRef.set({
                        folder: 'inbox',
                        to: to,
                        from: window.myUsername || window.myProfileInfo?.name || 'User',
                        fromId: myId,
                        fromPhoto: safeMyPhoto,
                        fromFlag: window.myProfileInfo?.flag || '',
                        subject: subj,
                        text: text,
                        timestamp: firebase.database.ServerValue.TIMESTAMP,
                        unread: true
                    });
                }

                // Б. Сохраняем копию в ОТПРАВЛЕННЫЕ себе
                if (myId && myId !== 'guest') {
                    const sentRef = database.ref('emails/' + myId).push();
                    await sentRef.set({
                        folder: 'sent',
                        to: to,
                        from: 'To: ' + to,
                        toId: String(targetId),
                        subject: subj,
                        text: text,
                        timestamp: firebase.database.ServerValue.TIMESTAMP,
                        unread: false
                    });

                    window._upsertMailItem({
                        id: sentRef.key,
                        dbPath: 'emails/' + myId + '/' + sentRef.key,
                        folder: 'sent',
                        to: to,
                        from: 'To: ' + to,
                        subject: subj || 'No Subject',
                        text: text || '',
                        timestamp: Date.now(),
                        date: window._formatMailDate(Date.now()),
                        unread: false
                    });
                    if (window._isMailArchiveViewActive) window._hfRenderEmailArchive();
                }

                // В. Уведомление и Push (вешаются как раньше, НЕ вешаются только при заходе через карточку создателя)
                if (!isFromCreatorCard) {
                    await database.ref('mail_notifications/' + targetId).push({
                        mailId: inboxKey,
                        fromId: myId,
                        from: window.myUsername || window.myProfileInfo?.name || 'User',
                        fromFlag: window.myProfileInfo?.flag || '',
                        fromPhoto: safeMyPhoto,
                        subject: subj,
                        timestamp: firebase.database.ServerValue.TIMESTAMP
                    });

                    if (typeof window.sendPushNotification === 'function' && String(myId) !== String(targetId)) {
                        try {
                            window.sendPushNotification(
                                targetId,
                                { type: 'email', mailId: inboxKey, fromName: window.myUsername || 'User' },
                                '📧 ' + (dict.new_mail_title || 'NEW EMAIL'),
                                `${window.myUsername || 'User'}${subj ? ': ' + subj : ''}`
                            );
                        } catch (pushErr) {}
                    }
                }
            }
        } catch (err) {
            console.error('Firebase mail notify failed:', err);
        }

        window._emailDirectTargetId = null;
        window._emailDirectTargetEmail = '';
        window._isCreatorEmailMode = false;

        btn.classList.remove('animate-pulse');
        btn.innerText = dict.email_success || 'Success! ✔️';
        btn.style.background = '#00a884';
        btn.style.color = '#111b21';

        setTimeout(() => {
            document.getElementById('email-form-element')?.reset();
            btn.disabled = false;
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.color = '';
            document.getElementById('email-modal')?.classList.remove('active');
        }, 2000);
    }, function(error) {
        btn.disabled = false;
        btn.classList.remove('animate-pulse');
        btn.innerText = dict.email_failed || 'Failed ❌';
        btn.style.background = '#ef4444';
        setTimeout(() => { btn.innerHTML = originalHTML; btn.style.background = ''; }, 3000);
        alert('EmailJS Error: ' + JSON.stringify(error));
    });
};

// ==========================================
// ОТДЕЛЬНЫЙ ВЕРХНИЙ БАННЕР НОВОГО ПИСЬМА
// ==========================================
window.getEmailBannerI18n = function() {
    const fix = { kz: 'kk', cn: 'zh', jp: 'ja', ae: 'ar', sa: 'ar', eg: 'ar', gb: 'en', us: 'en', uk: 'en', br: 'pt', mx: 'es' };
    const norm = (v) => {
        if (!v) return '';
        const s = String(v).trim().toLowerCase();
        if (!s || s === 'auto' || s === 'un') return '';
        const b = s.split(/[-_]/)[0].substring(0, 2);
        return fix[b] || b;
    };

    const eco = norm(window.appLang) || norm(localStorage.getItem('hf_app_lang'));
    const prof = (typeof window.getSmartLang === 'function' && window.myProfileInfo)
        ? norm(window.getSmartLang(window.myProfileInfo))
        : '';
    const code = (eco && window._EMAIL_BANNER_DICT[eco])
        ? eco
        : ((prof && window._EMAIL_BANNER_DICT[prof]) ? prof : 'en');

    const localDict = window._EMAIL_BANNER_DICT[code] || window._EMAIL_BANNER_DICT.en;
    const globalDict = (window.i18n && (window.i18n[code] || window.i18n.en)) || {};
    return Object.assign({}, globalDict, localDict);
};

window._escapeEmailHtml = function(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
};

window.enqueueNewMailBanner = function(dbKey, data, notifyPath) {
    if (!data) return;
    if (window._activeNewMailBanner) {
        window._mailBannerQueue.push({ dbKey, data, notifyPath });
        return;
    }
    window.showNewMailBanner(dbKey, data, notifyPath);
};

window.showNewMailBanner = function(dbKey, data, notifyPath) {
    if (!data) return;
    const d = window.getEmailBannerI18n();

    let stack = document.getElementById('hf-top-banner-stack');
    if (!stack) {
        stack = document.createElement('div');
        stack.id = 'hf-top-banner-stack';
        stack.className = 'fixed top-3 left-1/2 -translate-x-1/2 z-[9999] w-[92%] max-w-sm flex flex-col gap-2.5 pointer-events-none';
        document.body.appendChild(stack);
    }

    let el = document.getElementById('hf-banner-new-mail');
    if (!el) {
        el = document.createElement('div');
        el.id = 'hf-banner-new-mail';
        el.className = 'pointer-events-auto bg-[#111b21]/95 backdrop-blur-md border border-[#00a884] rounded-2xl shadow-[0_0_24px_rgba(0,168,132,0.35)] p-3.5 flex flex-col gap-3';
        stack.appendChild(el);
    }

    const fromName = window._escapeEmailHtml((data.from || 'User').split(' ')[0]);
    const fromFlag = window._escapeEmailHtml(data.fromFlag || '');
    const subjText = window._escapeEmailHtml(data.subject || '');

    const title = window._escapeEmailHtml(d.new_mail_title || 'NEW EMAIL');
    const mainLine = `${fromFlag ? fromFlag + ' ' : ''}${window._escapeEmailHtml(d.new_mail_from || 'New email from')} ${fromName}`;
    const btnSkip = window._escapeEmailHtml(d.btn_skip || 'Skip');
    const btnOpen = window._escapeEmailHtml(d.btn_open_mail || 'Open email');

    window._activeNewMailBanner = {
        dbKey: dbKey || null,
        notifyPath: notifyPath || null,
        mailId: data.mailId || null
    };

    const resolvedPhoto = window._resolveMailAvatar(data.fromId, data.fromPhoto);
    const avatarHtml = resolvedPhoto
        ? `<img src="${window._escapeEmailHtml(resolvedPhoto)}" class="w-11 h-11 rounded-full object-cover border-2 border-[#00a884] shrink-0">`
        : `<div class="w-11 h-11 rounded-full bg-[#202c33] border-2 border-[#00a884] flex items-center justify-center text-[#00a884] text-lg shrink-0"><i class="fa-solid fa-envelope"></i></div>`;

    el.innerHTML = `
        <div class="flex items-center gap-3">
            ${avatarHtml}
            <div class="flex flex-col overflow-hidden">
                <span class="text-[#00a884] text-[0.7rem] font-bold uppercase tracking-wider">${title}</span>
                <span class="text-white text-sm font-bold leading-snug truncate">${mainLine}</span>
                ${subjText ? `<span class="text-[#8696a0] text-xs truncate">${subjText}</span>` : ''}
            </div>
        </div>
        <div class="flex gap-2.5 w-full">
            <button onclick="window.closeNewMailBanner(true)" class="flex-1 py-2.5 rounded-xl bg-[#2a3942] hover:bg-[#374a56] text-[#e9edef] text-xs font-bold transition">${btnSkip}</button>
            <button onclick="window.openNewMailFromBanner()" class="flex-1 py-2.5 rounded-xl bg-[#00a884] hover:bg-[#00c49a] text-[#111b21] text-xs font-bold transition flex items-center justify-center"><i class="fa-solid fa-envelope-open mr-1.5"></i>${btnOpen}</button>
        </div>
    `;

    const mailAudio = window.sndEmail || window.sndMsg;
    if (typeof window.playSafeSound === 'function' && mailAudio) {
        window.playSafeSound(mailAudio, [200, 100, 200]);
    } else if (mailAudio) {
        try { mailAudio.play().catch(() => {}); } catch (e) {}
    }
};

window.closeNewMailBanner = function(showNext = true) {
    const active = window._activeNewMailBanner;
    const database = window._getMailDb();

    if (active && active.notifyPath && database) {
        database.ref(active.notifyPath).remove().catch(() => {});
    } else if (active && active.dbKey && window.myProfileInfo?.id && database) {
        database.ref('mail_notifications/' + window.myProfileInfo.id + '/' + active.dbKey).remove().catch(() => {});
    }
    document.getElementById('hf-banner-new-mail')?.remove();
    window._activeNewMailBanner = null;

    if (showNext && window._mailBannerQueue.length > 0) {
        const nextItem = window._mailBannerQueue.shift();
        setTimeout(() => {
            window.showNewMailBanner(nextItem.dbKey, nextItem.data, nextItem.notifyPath);
        }, 180);
    }
};

window.openNewMailFromBanner = function() {
    const mailId = window._activeNewMailBanner ? window._activeNewMailBanner.mailId : null;
    window.closeNewMailBanner(false);

    window._mailArchiveFolder = 'inbox';
    if (typeof window.switchTab === 'function') window.switchTab(5);
    if (typeof window.switchArchiveTab === 'function') window.switchArchiveTab('mail');
    if (mailId && typeof window.viewSpecificEmail === 'function') {
        setTimeout(() => window.viewSpecificEmail(mailId), 250);
    }
};

// Экономный радар: строго с .limitToLast(HF_MAIL_LIMIT) и регистрацией в лёгком email_index
(function initMailNotificationRadar() {
    window._seenMailNotifyKeys = window._seenMailNotifyKeys || new Set();
    window._mailRadarPaths = window._mailRadarPaths || new Set();
    window._mailArchivePaths = window._mailArchivePaths || new Set();

    const attachNotifyPath = (database, pathRoot) => {
        if (!pathRoot || window._mailRadarPaths.has(pathRoot)) return;
        window._mailRadarPaths.add(pathRoot);

        database.ref(pathRoot).limitToLast(5).on('child_added', (snapshot) => {
            const data = snapshot.val();
            if (!data) return;
            const dedupeKey = data.mailId ? ('mail_' + data.mailId) : ('key_' + snapshot.key);
            if (window._seenMailNotifyKeys.has(dedupeKey)) return;
            window._seenMailNotifyKeys.add(dedupeKey);
            window.enqueueNewMailBanner(snapshot.key, data, pathRoot + '/' + snapshot.key);
        });
    };

    const attachArchivePath = (database, pathRoot, customLimit) => {
        if (!pathRoot || window._mailArchivePaths.has(pathRoot)) return;
        window._mailArchivePaths.add(pathRoot);

        const limit = customLimit || window.HF_MAIL_LIMIT || 10;
        const query = database.ref(pathRoot).limitToLast(limit);

        query.on('child_added', (snap) => {
            const val = snap.val();
            if (!val) return;
            const isSent = (val.folder === 'sent') || (val.folder !== 'inbox' && typeof val.from === 'string' && val.from.startsWith('To: '));

            window._upsertMailItem({
                id: snap.key,
                dbPath: pathRoot + '/' + snap.key,
                folder: isSent ? 'sent' : 'inbox',
                to: val.to || (isSent ? String(val.from || '').replace(/^To:\s*/i, '') : ''),
                from: val.from || 'System',
                fromId: val.fromId || '',
                fromPhoto: val.fromPhoto || '',
                fromFlag: val.fromFlag || '',
                subject: val.subject || 'No Subject',
                text: val.text || val.body || '',
                timestamp: val.timestamp || Date.now(),
                date: window._formatMailDate(val.timestamp),
                unread: isSent ? false : (val.unread !== false)
            });

            window._updateMailUnreadBadges();
            if (window._isMailArchiveViewActive) window._hfRenderEmailArchive();
        });

        query.on('child_changed', (snap) => {
            const val = snap.val();
            if (!val) return;
            const isSent = (val.folder === 'sent') || (val.folder !== 'inbox' && typeof val.from === 'string' && val.from.startsWith('To: '));

            window._upsertMailItem({
                id: snap.key,
                folder: isSent ? 'sent' : 'inbox',
                unread: isSent ? false : Boolean(val.unread)
            });

            window._updateMailUnreadBadges();
            if (window._isMailArchiveViewActive) window._hfRenderEmailArchive();
        });

        query.on('child_removed', (snap) => {
            window.mailArchiveDB = (window.mailArchiveDB || []).filter(m => m && String(m.id) !== String(snap.key));
            window._updateMailUnreadBadges();
            if (window._isMailArchiveViewActive) window._hfRenderEmailArchive();
        });
    };

    const timer = setInterval(() => {
        const myId = window.myProfileInfo?.id;
        const database = window._getMailDb();
        if (!myId || myId === 'guest' || !database) return;

        clearInterval(timer);
        window._bindMailArchiveHooks();

        // Основная подписка по ID пользователя (строго последние HF_MAIL_LIMIT писем)
        attachNotifyPath(database, 'mail_notifications/' + myId);
        attachArchivePath(database, 'emails/' + myId, window.HF_MAIL_LIMIT || 10);

        // Регистрируем свой email в лёгком индексе email_index + резервная подписка с лимитом 5
        const myEmails = window._extractEmailsFromObj(window.myProfileInfo);
        myEmails.forEach(mail => {
            const safeEmailKey = window._sanitizeEmailKey(mail);
            if (!safeEmailKey) return;
            database.ref('email_index/' + safeEmailKey).set(String(myId)).catch(() => {});
            if (safeEmailKey !== String(myId)) {
                attachNotifyPath(database, 'mail_notifications/' + safeEmailKey);
                attachArchivePath(database, 'emails/' + safeEmailKey, 5);
            }
        });
    }, 800);
})();
