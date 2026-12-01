// === 1. ВСТРАИВАЕМ HTML УВЕДОМЛЕНИЙ В СТРАНИЦУ ===
const notifyHtml = `
<!-- УВЕДОМЛЕНИЕ: ПРОПУЩЕННЫЙ ВИДЕОЗВОНОК -->
<div id="notify-video-call" style="display: none;" class="fixed top-4 left-1/2 transform -translate-x-1/2 z-[9999] w-[90%] max-w-[340px] bg-[#111b21] border border-[#2a3942] rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] p-3 pointer-events-auto relative">
    <button onclick="document.getElementById('notify-video-call').style.display='none'" class="absolute top-2 right-3 text-[#8696a0] hover:text-white transition text-lg">
        <i class="fa-solid fa-xmark"></i>
    </button>
    <div class="flex items-center gap-3 pr-6">
        <img id="notify-video-photo" src="https://ui-avatars.com/api/?name=U" class="w-10 h-10 rounded-full object-cover shrink-0 border border-[#2a3942]">
        <div class="flex flex-col overflow-hidden">
            <p class="text-[#00a884] text-[10px] font-bold uppercase tracking-widest">Пропущенный видеозвонок</p>
            <h4 id="notify-video-name" class="text-white font-bold text-[13px] mt-0.5 truncate">User</h4>
        </div>
    </div>
</div>

<!-- УВЕДОМЛЕНИЕ: ПРОПУЩЕННЫЙ АУДИОЗВОНОК -->
<div id="notify-audio-call" style="display: none;" class="fixed top-4 left-1/2 transform -translate-x-1/2 z-[9999] w-[90%] max-w-[340px] bg-[#111b21] border border-[#2a3942] rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] p-3 pointer-events-auto relative">
    <button onclick="document.getElementById('notify-audio-call').style.display='none'" class="absolute top-2 right-3 text-[#8696a0] hover:text-white transition text-lg">
        <i class="fa-solid fa-xmark"></i>
    </button>
    <div class="flex items-center gap-3 pr-6">
        <img id="notify-audio-photo" src="https://ui-avatars.com/api/?name=U" class="w-10 h-10 rounded-full object-cover shrink-0 border border-[#2a3942]">
        <div class="flex flex-col overflow-hidden">
            <p class="text-[#a29bfe] text-[10px] font-bold uppercase tracking-widest">Пропущенный вызов</p>
            <h4 id="notify-audio-name" class="text-white font-bold text-[13px] mt-0.5 truncate">User</h4>
        </div>
    </div>
</div>

<!-- УВЕДОМЛЕНИЕ: НОВАЯ ПОЧТА (EMAIL) -->
<div id="notify-new-mail" style="display: none;" class="fixed top-4 left-1/2 transform -translate-x-1/2 z-[9999] w-[90%] max-w-[340px] bg-[#111b21] border border-[#2a3942] rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] p-3 pointer-events-auto relative cursor-pointer hover:bg-[#202c33] transition" onclick="document.getElementById('notify-new-mail').style.display='none'; window.switchTab(5); if(window.switchArchiveTab) window.switchArchiveTab('mail');">
    <button onclick="event.stopPropagation(); document.getElementById('notify-new-mail').style.display='none';" class="absolute top-2 right-3 text-[#8696a0] hover:text-white transition text-lg z-10">
        <i class="fa-solid fa-xmark"></i>
    </button>
    <div class="flex items-center gap-3 pr-6">
        <div class="w-10 h-10 rounded-full bg-[#202c33] text-blue-500 flex items-center justify-center shrink-0 border border-[#2a3942]">
            <i class="fa-solid fa-envelope text-lg"></i>
        </div>
        <div class="flex flex-col overflow-hidden text-left">
            <p id="notify-mail-from" class="text-blue-500 text-[10px] font-bold uppercase tracking-widest">Новое письмо</p>
            <h4 id="notify-mail-subj" class="text-white font-bold text-[13px] mt-0.5 truncate">У вас сообщение</h4>
        </div>
    </div>
</div>
`;

function injectNotifications() {
    if (document.body && !document.getElementById('notify-video-call')) {
        document.body.insertAdjacentHTML('beforeend', notifyHtml);
    }
}
if (document.readyState === 'loading') {
    document.addEventListener("DOMContentLoaded", injectNotifications);
} else {
    injectNotifications();
}

// === 2. ЗВУКИ И ЛОГИКА ===
window.sndEmail = new Audio('email.mp3.wav');
window.sndMissedCall = new Audio('missed.mp3.wav');

window.showMailNotify = function(fromName, subject) {
    injectNotifications();
    const popup = document.getElementById('notify-new-mail');
    if (!popup) return;
    
    if (fromName) document.getElementById('notify-mail-from').innerText = `ОТ: ${fromName}`;
    if (subject) document.getElementById('notify-mail-subj').innerText = subject;

    popup.style.display = 'flex';
    window.sndEmail.play().catch(() => {});
};

window.showVideoCallNotify = function(name, photo, userId) {
    injectNotifications();
    const popup = document.getElementById('notify-video-call');
    if (!popup) return;

    if (name) document.getElementById('notify-video-name').innerText = `${name} не дождался ответа`;
    if (photo) document.getElementById('notify-video-photo').src = photo;
    
    popup.style.display = 'flex';
    window.sndMissedCall.play().catch(() => {});
};

window.showAudioCallNotify = function(name, photo, userId) {
    injectNotifications();
    const popup = document.getElementById('notify-audio-call');
    if (!popup) return;

    if (name) document.getElementById('notify-audio-name').innerText = `${name} оставил(а) пропущенный`;
    if (photo) document.getElementById('notify-audio-photo').src = photo;
    
    popup.style.display = 'flex';
    window.sndMissedCall.play().catch(() => {});
};

// === 3. СЛУШАТЕЛИ FIREBASE (РАДАР ПРИ ВХОДЕ В ПРИЛОЖЕНИЕ) ===
window.initAllNotifications = function() {
    const myId = window.myProfileInfo?.id || localStorage.getItem('hf_active_user');
    if (!myId || myId === 'guest') return;

    const database = typeof firebase !== 'undefined' ? firebase.database() : (typeof db !== 'undefined' ? db : null);
    if (!database) return;

    if (typeof injectNotifications === 'function') injectNotifications();

    // 1. ПРОПУЩЕННЫЕ ЗВОНКИ
    const missedRef = database.ref('users/' + myId + '/missedCalls');
    
    missedRef.once('value', snapshot => {
        if (snapshot.exists()) {
            snapshot.forEach(child => {
                const call = child.val();
                if (call.type === 'video') window.showVideoCallNotify(call.callerName || "User", call.callerPhoto, call.callerId);
                else window.showAudioCallNotify(call.callerName || "User", call.callerPhoto, call.callerId);
            });
            missedRef.remove().catch(()=>{});
        }
    });

    missedRef.on('child_added', snap => {
        const call = snap.val();
        if (call) {
            if (call.type === 'video') window.showVideoCallNotify(call.callerName || "User", call.callerPhoto, call.callerId);
            else window.showAudioCallNotify(call.callerName || "User", call.callerPhoto, call.callerId);
            snap.ref.remove().catch(()=>{}); 
        }
    });

    // 2. НОВЫЕ ПИСЬМА
    const mailNotifRef = database.ref('notifications/' + myId);
    
    mailNotifRef.once('value', snapshot => {
        if (snapshot.exists()) {
            snapshot.forEach(child => {
                const mail = child.val();
                if (mail && mail.type === 'email') {
                    window.showMailNotify(mail.from || "User", mail.subject || "У вас новое сообщение");
                    const badge = document.getElementById('mail-badge');
                    if (badge) badge.classList.remove('hidden');
                }
            });
            mailNotifRef.remove().catch(()=>{});
        }
    });

    mailNotifRef.on('child_added', snap => {
        const mail = snap.val();
        if (mail && mail.type === 'email') {
            window.showMailNotify(mail.from || "User", mail.subject || "У вас новое сообщение");
            const badge = document.getElementById('mail-badge');
            if (badge) badge.classList.remove('hidden');
            snap.ref.remove().catch(()=>{});
        }
    });
};

setTimeout(() => { if (window.initAllNotifications) window.initAllNotifications(); }, 2500);

// === 4. ФУНКЦИЯ ОТПРАВКИ PUSH В ONESIGNAL ===
window.sendPushNotification = async function(targetUserId, payload, title, body) {
    if (!targetUserId) return;
    
    try {
        const database = typeof firebase !== 'undefined' ? firebase.database() : (typeof db !== 'undefined' ? db : null);
        if (!database) return;

        // Достаем токен устройства получателя
        const snapshot = await database.ref(`users/${targetUserId}/pushToken`).once('value');
        const targetPushToken = snapshot.val();

        if (!targetPushToken) return;

        // Отправляем в OneSignal
        const response = await fetch("https://onesignal.com/api/v1/notifications", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // Твой чистый REST API ключ
                "Authorization": "Basic Os_v2_app_6f6pqhv6fngrfgvvubo2lofpugko4vplekzucdezivrsowlwlznwrozlshdmdbudntarg3g6tqeqeqgpa3zpbrq3jy7gfgsfmqiacni"
            },
            body: JSON.stringify({
                app_id: "f17cf81e-be2b-4d12-9ab5-a05da5b8afa1", 
                include_player_ids: [targetPushToken], 
                headings: { "en": title, "ru": title },
                contents: { "en": body, "ru": body },
                data: payload 
            })
        });
    } catch (error) {
        console.error("Ошибка сети при отправке пуша:", error);
    }
};

// === 5. РЕГИСТРАЦИЯ ТЕКУЩЕГО ПОЛЬЗОВАТЕЛЯ В ONESIGNAL ===
window.registerOneSignal = function() {
    const myId = window.myProfileInfo?.id || localStorage.getItem('hf_active_user');
    if (!myId || myId === 'guest') return;

    if (typeof OneSignal !== 'undefined') {
        OneSignal.push(function() {
            OneSignal.init({
                appId: "f17cf81e-be2b-4d12-9ab5-a05da5b8afa1",
                allowLocalhostAsSecureOrigin: true, 
            });
            
            // Сохраняем токен в Firebase
            OneSignal.on('subscriptionChange', function(isSubscribed) {
                if (isSubscribed) {
                    OneSignal.getUserId(function(userId) {
                        if (userId) {
                            firebase.database().ref(`users/${myId}/pushToken`).set(userId);
                        }
                    });
                }
            });
            
            OneSignal.showNativePrompt();
        });
    }
};

setTimeout(() => { if (window.registerOneSignal) window.registerOneSignal(); }, 3000);

// === 6. ВСПЛЫВАЮЩЕЕ ОКНО ВОЗВРАТА В КОНФЕРЕНЦИЮ + ОБНОВЛЕНИЕ КЭША ===
(function () {
    'use strict';

    const CONF_SESSION_KEY = 'hf_active_conf_return';
    const SESSION_TTL_MS = 4 * 60 * 60 * 1000; // 4 часа

    const CONF_POPUP_I18N = {
        ru: { title: 'Конференция идёт', sub: 'Вы покинули экран сессии', back: 'Вернуться', end: 'Завершить', updating: 'Обновление...' },
        en: { title: 'Conference is live', sub: 'You left the session screen', back: 'Return', end: 'End', updating: 'Updating...' },
        az: { title: 'Konfrans davam edir', sub: 'Sessiya ekranından çıxdınız', back: 'Qayıt', end: 'Bitir', updating: 'Yenilənir...' },
        tr: { title: 'Konferans devam ediyor', sub: 'Oturum ekranından çıktınız', back: 'Geri Dön', end: 'Bitir', updating: 'Güncelleniyor...' },
        de: { title: 'Konferenz läuft', sub: 'Sie haben die Sitzung verlassen', back: 'Zurück', end: 'Beenden', updating: 'Aktualisiere...' },
        kk: { title: 'Конференция жүріп жатыр', sub: 'Сессия экранынан шықтыңыз', back: 'Оралу', end: 'Аяқтау', updating: 'Жаңартылуда...' },
        ar: { title: 'المؤتمر جارٍ الآن', sub: 'لقد غادرت شاشة الجلسة', back: 'عودة', end: 'إنهاء', updating: 'جاري التحديث...' },
        it: { title: 'Conferenza attiva', sub: 'Hai lasciato la sessione', back: 'Ritorna', end: 'Termina', updating: 'Aggiornamento...' },
        es: { title: 'Conferencia activa', sub: 'Saliste de la sesión', back: 'Volver', end: 'Finalizar', updating: 'Actualizando...' },
        fr: { title: 'Conférence en cours', sub: 'Vous avez quitté la session', back: 'Revenir', end: 'Terminer', updating: 'Mise à jour...' },
        pt: { title: 'Conferência ativa', sub: 'Você saiu da sessão', back: 'Voltar', end: 'Encerrar', updating: 'Atualizando...' },
        ja: { title: '会議が進行中です', sub: 'セッション画面を離れました', back: '戻る', end: '終了', updating: '更新中...' },
        zh: { title: '会议正在进行', sub: '您已离开会议界面', back: '返回', end: '结束', updating: '更新中...' }
    };

    function getConfPopupDict() {
        const raw = String(window.appLang || localStorage.getItem('hf_app_lang') || navigator.language || 'ru')
            .toLowerCase().split(/[-_]/)[0].substring(0, 2);
        const fix = { kz: 'kk', cn: 'zh', jp: 'ja', ae: 'ar', gb: 'en', us: 'en', br: 'pt' };
        const code = fix[raw] || raw;
        return CONF_POPUP_I18N[code] || CONF_POPUP_I18N.en;
    }

    function readSavedConf() {
        try {
            const raw = localStorage.getItem(CONF_SESSION_KEY);
            if (!raw) return null;
            const data = JSON.parse(raw);
            if (!data || (Date.now() - (data.updatedAt || 0)) > SESSION_TTL_MS) {
                localStorage.removeItem(CONF_SESSION_KEY);
                return null;
            }
            return data;
        } catch (e) {
            return null;
        }
    }

    function saveConfSession(patch) {
        const prev = readSavedConf() || {};
        const next = Object.assign({}, prev, patch, { updatedAt: Date.now() });
        try { localStorage.setItem(CONF_SESSION_KEY, JSON.stringify(next)); } catch (e) {}
    }

    function clearConfSession() {
        try { localStorage.removeItem(CONF_SESSION_KEY); } catch (e) {}
    }

    function isConfScreenVisible() {
        const page = document.getElementById('conference');
        if (!page) return false;
        const style = window.getComputedStyle(page);
        return page.classList.contains('active') && style.display !== 'none' && style.visibility !== 'hidden';
    }

    function ensureConfReturnPopup() {
        if (!document.body) return null;
        let el = document.getElementById('notify-active-conf');
        if (!el) {
            el = document.createElement('div');
            el.id = 'notify-active-conf';
            el.style.display = 'none';
            el.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 z-[9999] w-[90%] max-w-[340px] bg-[#111b21] border border-[#2a3942] rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] p-3 pointer-events-auto flex-col gap-2.5';
            el.innerHTML = `
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-[#202c33] text-[#00a884] flex items-center justify-center shrink-0 border border-[#2a3942]">
                        <i class="fa-solid fa-video text-base"></i>
                    </div>
                    <div class="flex flex-col overflow-hidden text-left">
                        <p id="notify-conf-title" class="text-[#00a884] text-[10px] font-bold uppercase tracking-widest"></p>
                        <h4 id="notify-conf-sub" class="text-white font-bold text-[13px] mt-0.5 truncate"></h4>
                    </div>
                </div>
                <div class="flex gap-2 w-full">
                    <button type="button" id="notify-conf-back-btn" class="flex-1 py-2 rounded-xl bg-[#00a884] hover:bg-[#00c49a] text-[#111b21] text-xs font-bold transition"></button>
                    <button type="button" id="notify-conf-end-btn" class="flex-1 py-2 rounded-xl bg-[#202c33] hover:bg-[#2a3942] text-red-400 border border-[#2a3942] text-xs font-bold transition"></button>
                </div>
            `;
            document.body.appendChild(el);

            el.querySelector('#notify-conf-back-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                window.returnToActiveConference();
            });
            el.querySelector('#notify-conf-end-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                window.endActiveConferenceFromPopup();
            });
        }

        const d = getConfPopupDict();
        const t = el.querySelector('#notify-conf-title');
        const s = el.querySelector('#notify-conf-sub');
        const b = el.querySelector('#notify-conf-back-btn');
        const x = el.querySelector('#notify-conf-end-btn');
        if (t) t.textContent = d.title;
        if (s) s.textContent = d.sub;
        if (b) b.textContent = d.back;
        if (x) x.textContent = d.end;
        return el;
    }

    function showConfReturnPopup(show) {
        const el = ensureConfReturnPopup();
        if (!el) return;
        el.style.display = show ? 'flex' : 'none';
    }

    window.returnToActiveConference = function () {
        const saved = readSavedConf();
        const CF = window.HF_CONF_ROOM;
        showConfReturnPopup(false);

        // 1. Если сессия ещё жива в фоне (просто переключил вкладку) — мгновенно открываем экран
        if (CF && CF.isActive) {
            if (saved && typeof saved.tabIndex === 'number' && typeof window.switchTab === 'function') {
                window.switchTab(saved.tabIndex);
            } else {
                const page = document.getElementById('conference');
                if (page) {
                    page.classList.add('active');
                    page.style.display = '';
                }
            }
            return;
        }

        // 2. Если страница перезагружалась (вылетел / вернулся с внешней ссылки) — пробуем войти в ту же комнату
        const roomId = saved && saved.roomId;
        if (saved && typeof saved.tabIndex === 'number' && typeof window.switchTab === 'function') {
            window.switchTab(saved.tabIndex);
        }
        if (roomId) {
            if (typeof window.joinConferenceRoom === 'function') window.joinConferenceRoom(roomId);
            else if (typeof window.openConferenceRoom === 'function') window.openConferenceRoom(roomId);
            else if (typeof window.enterConferenceRoom === 'function') window.enterConferenceRoom(roomId);
            else if (typeof window.initConference === 'function') window.initConference(roomId);
        } else if (typeof window.initConference === 'function') {
            window.initConference();
        }
    };

    window.endActiveConferenceFromPopup = async function () {
        clearConfSession();
        showConfReturnPopup(false);
        const CF = window.HF_CONF_ROOM;
        if (CF && CF.isActive) {
            if (typeof window.leaveConferenceRoom === 'function') {
                try { await window.leaveConferenceRoom(); } catch (e) {}
            } else if (typeof window.leaveConference === 'function') {
                try { await window.leaveConference(); } catch (e) {}
            }
        }
    };

    function hookConfLeave() {
        ['leaveConferenceRoom', 'leaveConference'].forEach((fnName) => {
            if (typeof window[fnName] === 'function' && !window[fnName]._hfPopupWrapped) {
                const orig = window[fnName];
                window[fnName] = async function () {
                    clearConfSession();
                    showConfReturnPopup(false);
                    return orig.apply(this, arguments);
                };
                window[fnName]._hfPopupWrapped = true;
            }
        });
    }

    function monitorConferenceSession() {
        hookConfLeave();
        const CF = window.HF_CONF_ROOM;
        const visible = isConfScreenVisible();

        if (CF && CF.isActive) {
            const roomId = CF.roomId || CF.activeRoomId || CF.channelName || CF.room || '';
            const patch = { roomId };
            if (visible && typeof window.currentIndex === 'number') {
                patch.tabIndex = window.currentIndex;
            }
            saveConfSession(patch);
            showConfReturnPopup(!visible);
            return;
        }

        const saved = readSavedConf();
        if (saved && !visible) {
            showConfReturnPopup(true);
        } else {
            showConfReturnPopup(false);
        }
    }

    setInterval(monitorConferenceSession, 800);

    // === ЖЁСТКОЕ ОБНОВЛЕНИЕ КЭША ПРИЛОЖЕНИЯ (ДЛЯ МЕНЮ ТРЁХ ТОЧЕК) ===
    window.hardRefreshAppCache = async function () {
        if (typeof window.closeDropdown === 'function') {
            try { window.closeDropdown(); } catch (e) {}
        }
        const d = getConfPopupDict();
        if (typeof window.showToast === 'function') {
            window.showToast('Hello Friends', d.updating, '', '');
        }

        try {
            if ('serviceWorker' in navigator) {
                const regs = await navigator.serviceWorker.getRegistrations();
                await Promise.all(regs.map(r => r.unregister().catch(() => {})));
            }
        } catch (e) {}

        try {
            if ('caches' in window) {
                const keys = await caches.keys();
                await Promise.all(keys.map(k => caches.delete(k).catch(() => {})));
            }
        } catch (e) {}

        // Перезаписываем дисковый кэш браузера свежими копиями локальных скриптов и стилей
        try {
            const urls = new Set([window.location.pathname || '/']);
            document.querySelectorAll('script[src], link[rel="stylesheet"][href]').forEach((node) => {
                const raw = node.getAttribute('src') || node.getAttribute('href');
                if (!raw) return;
                try {
                    const u = new URL(raw, window.location.href);
                    if (u.origin === window.location.origin) urls.add(u.href);
                } catch (err) {}
            });
            await Promise.all(Array.from(urls).map((u) => fetch(u, { cache: 'reload' }).catch(() => {})));
        } catch (e) {}

        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.set('upd', String(Date.now()));
        window.location.replace(cleanUrl.toString());
    };
})();
        
