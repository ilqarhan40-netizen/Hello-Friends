(function() {
    window._hfAuthMode = 'login';
    window._hfAuthGatePromise = null;

    const BASE_TEXTS = {
        subtitle: "Sign in with any email",
        tab_login: "Sign In",
        tab_register: "Sign Up",
        email_ph: "Email (Gmail, Mail.ru, etc.)",
        pass_ph: "Password (min 6 chars)",
        btn_login: "Sign In",
        btn_register: "Create Account",
        forgot: "Forgot or want to set password?",
        or_with: "or continue with",
        google_btn: "Google Account",
        err_email: "Enter a valid email address.",
        err_pass: "Enter your password.",
        err_short_pass: "Password must be at least 6 characters.",
        err_invalid_email: "Invalid email format (e.g. name@mail.ru).",
        err_in_use: "This email is already registered. Switch to Sign In or reset password.",
        err_too_many: "Too many attempts. Please wait a few minutes.",
        err_popup_blocked: "Browser blocked the Google popup. Please allow popups.",
        err_popup_closed: "Google sign-in window was closed.",
        err_creds: "Wrong email or password. If created via Google, use Google Account or tap Forgot password to set one.",
        err_generic: "Error: ",
        reset_need_email: "Enter your email above, then tap Forgot password.",
        reset_sent: "Password reset link sent to {email}. Check Spam folder too.",
        reg_closed: "Registration is temporarily closed.",
        invite_prompt: "Invite-only registration.\nEnter access code:",
        invite_wrong: "Invalid access code.",
        invite_err: "Access verification failed."
    };

    let activeDict = { ...BASE_TEXTS };

    function detectTargetLang() {
        const saved = localStorage.getItem('hf_app_lang');
        if (saved && saved !== 'auto') return saved.slice(0, 2).toLowerCase();
        const nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
        return nav.split('-')[0] || 'en';
    }

    async function translateStringsToLang(lang) {
        if (!lang || lang === 'en') {
            activeDict = { ...BASE_TEXTS };
            applyAuthTextToDOM();
            return;
        }

        const cacheKey = 'hf_auth_i18n_' + lang;
        try {
            const cached = localStorage.getItem(cacheKey);
            if (cached) {
                activeDict = { ...BASE_TEXTS, ...JSON.parse(cached) };
                applyAuthTextToDOM();
                return;
            }
        } catch (e) {}

        const keys = Object.keys(BASE_TEXTS);
        const translated = { ...BASE_TEXTS };

        await Promise.all(keys.map(async (key) => {
            const src = BASE_TEXTS[key];
            try {
                const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
                    encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(src);
                const resp = await fetch(url);
                if (!resp.ok) return;
                const data = await resp.json();
                if (Array.isArray(data) && Array.isArray(data[0])) {
                    const out = data[0].map(part => part[0]).join('');
                    if (out) translated[key] = out;
                }
            } catch (e) {}
        }));

        activeDict = translated;
        try {
            localStorage.setItem(cacheKey, JSON.stringify(translated));
        } catch (e) {}
        applyAuthTextToDOM();
    }

    window.tAuth = function(key) {
        return activeDict[key] || BASE_TEXTS[key] || key;
    };

    function applyAuthTextToDOM() {
        document.querySelectorAll('[data-auth-i18n]').forEach(el => {
            const k = el.getAttribute('data-auth-i18n');
            if (k) el.textContent = window.tAuth(k);
        });
        document.querySelectorAll('[data-auth-ph]').forEach(el => {
            const k = el.getAttribute('data-auth-ph');
            if (k) el.placeholder = window.tAuth(k);
        });
        const submitBtn = document.getElementById('auth-submit-btn');
        if (submitBtn) {
            submitBtn.textContent = window._hfAuthMode === 'register'
                ? window.tAuth('btn_register')
                : window.tAuth('btn_login');
        }
    }

    window.syncAuthLanguage = function() {
        translateStringsToLang(detectTargetLang());
    };

    function ensureAuthModalHTML() {
        const lock = document.getElementById('security-lock');
        if (!lock) return;

        let loginBox = document.getElementById('auth-login-box');
        if (!loginBox) {
            loginBox = document.createElement('div');
            loginBox.id = 'auth-login-box';
            lock.appendChild(loginBox);
        }

        loginBox.style.cssText = 'display: none; flex-direction: column; align-items: center; width: 100%; max-width: 340px; background: #202c33; padding: 28px 24px; border-radius: 2rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); z-index: 50;';
        loginBox.innerHTML = `
            <div class="w-14 h-14 bg-[#111b21] rounded-full mb-3 flex items-center justify-center shadow-inner">
                <i class="fa-solid fa-shield-halved text-2xl text-[#00a884]"></i>
            </div>

            <h2 class="text-xl font-bold text-white mb-0.5 text-center">Hello Friends</h2>
            <p data-auth-i18n="subtitle" class="text-[10px] text-[#8696a0] font-bold uppercase tracking-widest mb-5 text-center"></p>

            <div class="w-full grid grid-cols-2 gap-1 bg-[#111b21] p-1 rounded-xl mb-4 border border-[#2a3942]">
                <button type="button" id="auth-tab-login" data-auth-i18n="tab_login" onclick="window.setAuthMode('login')"
                    class="py-2 rounded-lg text-xs font-bold transition-all bg-[#00a884] text-[#111b21] border-none cursor-pointer"></button>
                <button type="button" id="auth-tab-register" data-auth-i18n="tab_register" onclick="window.setAuthMode('register')"
                    class="py-2 rounded-lg text-xs font-bold transition-all bg-transparent text-[#8696a0] border-none cursor-pointer"></button>
            </div>

            <div class="w-full flex flex-col gap-3">
                <div class="relative w-full">
                    <i class="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-[#8696a0] text-sm"></i>
                    <input type="email" id="auth-email" data-auth-ph="email_ph"
                        autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false"
                        onkeydown="if(event.key==='Enter') document.getElementById('auth-password').focus();"
                        class="w-full bg-[#111b21] border border-transparent rounded-xl pl-11 pr-4 py-3.5 text-sm outline-none focus:border-[#00a884] transition-colors text-white font-medium box-border block">
                </div>

                <div class="relative w-full">
                    <i class="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-[#8696a0] text-sm"></i>
                    <input type="password" id="auth-password" data-auth-ph="pass_ph"
                        autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false"
                        onkeydown="if(event.key==='Enter') window.submitAuthForm();"
                        class="w-full bg-[#111b21] border border-transparent rounded-xl pl-11 pr-11 py-3.5 text-sm outline-none focus:border-[#00a884] transition-colors text-white font-medium box-border block">
                    <button type="button" onclick="window.toggleAuthPassword()"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-[#8696a0] hover:text-[#00a884] bg-transparent border-none cursor-pointer p-1.5 flex items-center justify-center">
                        <i id="auth-pass-eye" class="fa-solid fa-eye text-sm"></i>
                    </button>
                </div>

                <div id="auth-error-msg" style="display: none;"
                    class="w-full text-xs text-center px-3 py-2 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 leading-snug"></div>

                <button type="button" id="auth-submit-btn" onclick="window.submitAuthForm()"
                    class="w-full bg-[#00a884] active:scale-95 text-[#111b21] font-bold py-3.5 rounded-xl transition-all mt-1 shadow-[0_0_15px_rgba(0,168,132,0.3)] border-none cursor-pointer"></button>

                <button type="button" id="auth-forgot-btn" data-auth-i18n="forgot" onclick="window.resetAuthPassword()"
                    class="w-full bg-transparent text-[#8696a0] font-semibold py-1 text-xs hover:text-[#00a884] transition-colors border-none cursor-pointer"></button>
            </div>

            <div class="w-full flex items-center gap-3 my-4">
                <div class="h-px bg-[#2a3942] flex-1"></div>
                <span data-auth-i18n="or_with" class="text-[10px] text-[#8696a0] uppercase tracking-widest"></span>
                <div class="h-px bg-[#2a3942] flex-1"></div>
            </div>

            <button type="button" onclick="window.signInWithGoogle()"
                class="w-full bg-white text-gray-800 font-bold py-3 rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-3 text-sm shadow-md border-none cursor-pointer">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" class="w-5 h-5">
                <span data-auth-i18n="google_btn"></span>
            </button>
        `;
        applyAuthTextToDOM();
    }

    window.showAuthError = function(msg, isSuccess = false) {
        const box = document.getElementById('auth-error-msg');
        if (!box) {
            if (msg) alert(msg);
            return;
        }
        if (!msg) {
            box.style.display = 'none';
            box.textContent = '';
            return;
        }
        box.textContent = msg;
        box.style.display = 'block';
        box.className = isSuccess
            ? 'w-full text-xs text-center px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 leading-snug'
            : 'w-full text-xs text-center px-3 py-2 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 leading-snug';
    };

    window.setAuthMode = function(mode) {
        window._hfAuthMode = (mode === 'register') ? 'register' : 'login';
        const tabLogin = document.getElementById('auth-tab-login');
        const tabReg = document.getElementById('auth-tab-register');
        const submitBtn = document.getElementById('auth-submit-btn');
        const forgotBtn = document.getElementById('auth-forgot-btn');
        const passInput = document.getElementById('auth-password');

        const isReg = window._hfAuthMode === 'register';
        if (tabLogin) {
            tabLogin.className = isReg
                ? 'py-2 rounded-lg text-xs font-bold transition-all bg-transparent text-[#8696a0] border-none cursor-pointer'
                : 'py-2 rounded-lg text-xs font-bold transition-all bg-[#00a884] text-[#111b21] border-none cursor-pointer';
        }
        if (tabReg) {
            tabReg.className = isReg
                ? 'py-2 rounded-lg text-xs font-bold transition-all bg-[#00a884] text-[#111b21] border-none cursor-pointer'
                : 'py-2 rounded-lg text-xs font-bold transition-all bg-transparent text-[#8696a0] border-none cursor-pointer';
        }
        if (submitBtn) submitBtn.textContent = isReg ? window.tAuth('btn_register') : window.tAuth('btn_login');
        if (forgotBtn) forgotBtn.style.display = isReg ? 'none' : 'block';
        if (passInput) passInput.autocomplete = isReg ? 'new-password' : 'current-password';
        window.showAuthError('');
    };

    window.toggleAuthPassword = function() {
        const input = document.getElementById('auth-password');
        const eye = document.getElementById('auth-pass-eye');
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        if (eye) {
            eye.classList.toggle('fa-eye', !show);
            eye.classList.toggle('fa-eye-slash', show);
        }
    };

    window.formatAuthError = function(err) {
        const code = (err && err.code) || '';
        const rawMsg = (err && err.message) || '';
        if (code === 'auth/invalid-email') return window.tAuth('err_invalid_email');
        if (code === 'auth/weak-password') return window.tAuth('err_short_pass');
        if (code === 'auth/email-already-in-use') return window.tAuth('err_in_use');
        if (code === 'auth/too-many-requests') return window.tAuth('err_too_many');
        if (code === 'auth/popup-blocked') return window.tAuth('err_popup_blocked');
        if (code === 'auth/popup-closed-by-user') return window.tAuth('err_popup_closed');
        if (code === 'auth/wrong-password' || code === 'auth/user-not-found' || code === 'auth/invalid-credential' || rawMsg.includes('INVALID_LOGIN_CREDENTIALS')) {
            return window.tAuth('err_creds');
        }
        return window.tAuth('err_generic') + rawMsg;
    };

    window.submitAuthForm = function() {
        if (window._hfAuthMode === 'register') window.registerWithEmail();
        else window.loginWithEmail();
    };

    window.resetAuthPassword = function() {
        const email = document.getElementById('auth-email').value.trim().toLowerCase();
        if (!email || !email.includes('@')) {
            return window.showAuthError(window.tAuth('reset_need_email'));
        }
        window.showAuthError('');
        firebase.auth().sendPasswordResetEmail(email).then(() => {
            window.showAuthError(window.tAuth('reset_sent').replace('{email}', email), true);
        }).catch((err) => {
            window.showAuthError(window.formatAuthError(err));
        });
    };

    window.loginWithEmail = function() {
        const email = document.getElementById('auth-email').value.trim().toLowerCase();
        const password = document.getElementById('auth-password').value;
        if (!email || !email.includes('@')) return window.showAuthError(window.tAuth('err_email'));
        if (!password) return window.showAuthError(window.tAuth('err_pass'));

        window.showAuthError('');
        const spinner = document.getElementById('auth-spinner');
        const loginBox = document.getElementById('auth-login-box');
        spinner.style.display = 'flex'; loginBox.style.display = 'none';
        firebase.auth().signInWithEmailAndPassword(email, password).catch((err) => {
            spinner.style.display = 'none'; loginBox.style.display = 'flex';
            window.showAuthError(window.formatAuthError(err));
        });
    };

    window.checkRegistrationAccess = async function() {
        try {
            const allowSnap = await firebase.database().ref('config/allowRegister').once('value');
            const allow = allowSnap.val();
            if (allow !== false && allow !== 'false' && allow !== 0) {
                return true;
            }

            const codeSnap = await firebase.database().ref('config/inviteCode').once('value');
            const rawCode = codeSnap.val();
            const validCodes = rawCode != null
                ? String(rawCode).split(',').map(c => c.trim()).filter(Boolean)
                : [];

            if (!validCodes.length) {
                window.showAuthError(window.tAuth('reg_closed'));
                return false;
            }

            const entered = prompt(window.tAuth('invite_prompt'));
            if (entered === null) return false;

            if (validCodes.includes(String(entered).trim())) {
                return true;
            }

            window.showAuthError(window.tAuth('invite_wrong'));
            return false;
        } catch (e) {
            console.warn('Access check error:', e);
            window.showAuthError(window.tAuth('invite_err'));
            return false;
        }
    };

    window.registerWithEmail = async function() {
        const email = document.getElementById('auth-email').value.trim().toLowerCase();
        const password = document.getElementById('auth-password').value;
        if (!email || !email.includes('@') || !email.includes('.')) {
            return window.showAuthError(window.tAuth('err_invalid_email'));
        }
        if (password.length < 6) {
            return window.showAuthError(window.tAuth('err_short_pass'));
        }

        window.showAuthError('');
        const allowed = await window.checkRegistrationAccess();
        if (!allowed) return;

        const spinner = document.getElementById('auth-spinner');
        const loginBox = document.getElementById('auth-login-box');
        spinner.style.display = 'flex'; loginBox.style.display = 'none';
        firebase.auth().createUserWithEmailAndPassword(email, password).catch((err) => {
            spinner.style.display = 'none'; loginBox.style.display = 'flex';
            window.showAuthError(window.formatAuthError(err));
        });
    };

    window.signInWithGoogle = function() {
        window.showAuthError('');
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        const spinner = document.getElementById('auth-spinner');
        const loginBox = document.getElementById('auth-login-box');
        spinner.style.display = 'flex'; loginBox.style.display = 'none';

        let resolveGate;
        window._hfAuthGatePromise = new Promise(r => { resolveGate = r; });

        firebase.auth().signInWithPopup(provider).then(async (res) => {
            if (res && res.additionalUserInfo && res.additionalUserInfo.isNewUser) {
                const allowed = await window.checkRegistrationAccess();
                if (!allowed) {
                    const uid = res.user ? res.user.uid : null;
                    if (uid) {
                        try { await firebase.database().ref('users/' + uid).remove(); } catch (e) {}
                    }
                    if (res.user) {
                        try { await res.user.delete(); } catch (e) {}
                    }
                    localStorage.removeItem('hf_active_user');
                    await firebase.auth().signOut();
                    spinner.style.display = 'none';
                    loginBox.style.display = 'flex';
                    resolveGate(false);
                    window._hfAuthGatePromise = null;
                    return;
                }
            }
            resolveGate(true);
            window._hfAuthGatePromise = null;
        }).catch((error) => {
            resolveGate(false);
            window._hfAuthGatePromise = null;
            spinner.style.display = 'none'; loginBox.style.display = 'flex';
            window.showAuthError(window.formatAuthError(error));
        });
    };

    function initAuthModule() {
        ensureAuthModalHTML();
        window.syncAuthLanguage();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAuthModule);
    } else {
        initAuthModule();
    }
})();
