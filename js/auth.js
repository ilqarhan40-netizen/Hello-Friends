// ==========================================
// MODULE: AUTH (Neon HF, IP Geo, 13-Lang Built-in Dict, Mobile iOS/Android)
// ==========================================
(function () {
    'use strict';

    window._hfAuthMode = 'login';
    window._hfAuthGatePromise = null;
    window.HF_IP_GEO = null;

    const AUTH_LANGS = [
        { code: 'en', flag: '🇬🇧', name: 'English' },
        { code: 'az', flag: '🇦🇿', name: 'Azərbaycanca' },
        { code: 'ru', flag: '🇷🇺', name: 'Русский' },
        { code: 'tr', flag: '🇹🇷', name: 'Türkçe' },
        { code: 'kk', flag: '🇰🇿', name: 'Қазақша' },
        { code: 'de', flag: '🇩🇪', name: 'Deutsch' },
        { code: 'ar', flag: '🇦🇪', name: 'العربية' },
        { code: 'it', flag: '🇮🇹', name: 'Italiano' },
        { code: 'es', flag: '🇪🇸', name: 'Español' },
        { code: 'fr', flag: '🇫🇷', name: 'Français' },
        { code: 'pt', flag: '🇵🇹', name: 'Português' },
        { code: 'ja', flag: '🇯🇵', name: '日本語' },
        { code: 'zh', flag: '🇨🇳', name: '中文' }
    ];

    const COUNTRY_TO_LANG = {
        az: 'az', ru: 'ru', by: 'ru', kz: 'kk', tr: 'tr',
        de: 'de', at: 'de', ch: 'de',
        ae: 'ar', sa: 'ar', eg: 'ar', qa: 'ar', kw: 'ar', bh: 'ar', om: 'ar', jo: 'ar',
        it: 'it', sm: 'it',
        es: 'es', mx: 'es', ar: 'es', co: 'es', cl: 'es', pe: 'es',
        fr: 'fr', mc: 'fr',
        pt: 'pt', br: 'pt',
        jp: 'ja',
        cn: 'zh', tw: 'zh', hk: 'zh',
        gb: 'en', us: 'en', ca: 'en', au: 'en', nz: 'en', ie: 'en'
    };

    const COUNTRY_TO_PROFILE_CODE = {
        az: 'az', kz: 'kz', ru: 'ru', tr: 'tr', gb: 'gb', us: 'us',
        de: 'de', at: 'de', ch: 'de',
        it: 'it', ae: 'ae', sa: 'ae', eg: 'ae',
        fr: 'fr', jp: 'jp', es: 'es', mx: 'es',
        cn: 'cn', pt: 'pt', br: 'pt'
    };

    const AUTH_DICT = {
        en: {
            brand_title: 'Hello Friends',
            subtitle: 'Sign in with any email',
            tab_login: 'Sign In',
            tab_register: 'Sign Up',
            email_ph: 'Email (Gmail, Mail.ru, etc.)',
            pass_ph: 'Password (min 6 chars)',
            btn_login: 'Sign In',
            btn_register: 'Create Account',
            forgot: 'Forgot or want to set password?',
            or_with: 'or continue with',
            google_btn: 'Google Account',
            connecting: 'Connecting to Secure Cloud...',
            err_email: 'Enter a valid email address.',
            err_pass: 'Enter your password.',
            err_short_pass: 'Password must be at least 6 characters.',
            err_invalid_email: 'Invalid email format (e.g. name@mail.ru).',
            err_in_use: 'This email is already registered. Switch to Sign In or reset password.',
            err_too_many: 'Too many attempts. Please wait a few minutes.',
            err_popup_blocked: 'Browser blocked the popup. Redirecting to Google...',
            err_popup_closed: 'Google sign-in window was closed.',
            err_creds: 'Wrong email or password. If created via Google, use Google Account or tap Forgot password.',
            err_generic: 'Error: ',
            reset_need_email: 'Enter your email above, then tap Forgot password.',
            reset_sent: 'Password reset link sent to {email}. Check Spam folder too.',
            reg_closed: 'Registration is temporarily closed.',
            invite_prompt: 'Invite-only registration.\nEnter access code:',
            invite_wrong: 'Invalid access code.',
            invite_err: 'Access verification failed.'
        },
        az: {
            brand_title: 'Salam Dostlar',
            subtitle: 'İstənilən e-poçtla daxil olun',
            tab_login: 'Giriş',
            tab_register: 'Qeydiyyat',
            email_ph: 'E-poçt (Gmail, Mail.ru və s.)',
            pass_ph: 'Şifrə (min. 6 simvol)',
            btn_login: 'Daxil ol',
            btn_register: 'Hesab yarat',
            forgot: 'Şifrəni unutmusunuz və ya təyin etmək istəyirsiniz?',
            or_with: 'və ya bununla davam et',
            google_btn: 'Google giriş',
            connecting: 'Təhlükəsiz buluda qoşulur...',
            err_email: 'Düzgün e-poçt ünvanı daxil edin.',
            err_pass: 'Şifrənizi daxil edin.',
            err_short_pass: 'Şifrə ən azı 6 simvoldan ibarət olmalıdır.',
            err_invalid_email: 'Yanlış e-poçt formatı (məs. ad@mail.ru).',
            err_in_use: 'Bu e-poçt artıq qeydiyyatdan keçib. Giriş bölməsinə keçin və ya şifrəni sıfırlayın.',
            err_too_many: 'Çox sayda cəhd. Zəhmət olmasa bir neçə dəqiqə gözləyin.',
            err_popup_blocked: 'Brauzer pəncərəni blokladı. Google-a yönləndirilir...',
            err_popup_closed: 'Google giriş pəncərəsi bağlandı.',
            err_creds: 'E-poçt və ya şifrə yanlışdır. Hesab Google ilə yaradılıbsa, Google girişini seçin.',
            err_generic: 'Xəta: ',
            reset_need_email: 'Yuxarıda e-poçtunuzu yazın, sonra şifrəni sıfırlayın.',
            reset_sent: 'Şifrə sıfırlama linki {email} ünvanına göndərildi. Spam qovluğunu da yoxlayın.',
            reg_closed: 'Qeydiyyat müvəqqəti bağlıdır.',
            invite_prompt: 'Yalnız dəvətlə qeydiyyat.\nGiriş kodunu daxil edin:',
            invite_wrong: 'Yanlış giriş kodu.',
            invite_err: 'Giriş yoxlanışı uğursuz oldu.'
        },
        ru: {
            brand_title: 'Привет, Друзья',
            subtitle: 'Вход через любую почту',
            tab_login: 'Вход',
            tab_register: 'Регистрация',
            email_ph: 'Email (Gmail, Mail.ru и др.)',
            pass_ph: 'Пароль (мин. 6 символов)',
            btn_login: 'Войти',
            btn_register: 'Создать аккаунт',
            forgot: 'Забыли или хотите задать пароль?',
            or_with: 'или продолжить через',
            google_btn: 'Аккаунт Google',
            connecting: 'Подключение к облаку...',
            err_email: 'Введите корректный email.',
            err_pass: 'Введите пароль.',
            err_short_pass: 'Пароль должен быть не короче 6 символов.',
            err_invalid_email: 'Неверный формат почты (напр. name@mail.ru).',
            err_in_use: 'Эта почта уже зарегистрирована. Перейдите во Вход или сбросьте пароль.',
            err_too_many: 'Слишком много попыток. Подождите несколько минут.',
            err_popup_blocked: 'Браузер заблокировал окно. Переходим на Google...',
            err_popup_closed: 'Окно входа Google было закрыто.',
            err_creds: 'Неверный email или пароль. Если вход был через Google, нажмите Аккаунт Google.',
            err_generic: 'Ошибка: ',
            reset_need_email: 'Сначала введите ваш email выше, затем нажмите сброс пароля.',
            reset_sent: 'Ссылка для сброса пароля отправлена на {email}. Проверьте папку Спам.',
            reg_closed: 'Регистрация временно закрыта.',
            invite_prompt: 'Регистрация по приглашению.\nВведите код доступа:',
            invite_wrong: 'Неверный код доступа.',
            invite_err: 'Ошибка проверки доступа.'
        },
        tr: {
            brand_title: 'Merhaba Arkadaşlar',
            subtitle: 'Herhangi bir e-posta ile giriş yapın',
            tab_login: 'Giriş',
            tab_register: 'Kayıt Ol',
            email_ph: 'E-posta (Gmail, Mail.ru vb.)',
            pass_ph: 'Şifre (en az 6 karakter)',
            btn_login: 'Giriş Yap',
            btn_register: 'Hesap Oluştur',
            forgot: 'Şifrenizi mi unuttunuz?',
            or_with: 'veya şununla devam et',
            google_btn: 'Google Hesabı',
            connecting: 'Güvenli buluta bağlanılıyor...',
            err_email: 'Geçerli bir e-posta adresi girin.',
            err_pass: 'Şifrenizi girin.',
            err_short_pass: 'Şifre en az 6 karakter olmalıdır.',
            err_invalid_email: 'Geçersiz e-posta formatı (örn. ad@mail.ru).',
            err_in_use: 'Bu e-posta zaten kayıtlı. Giriş yapın veya şifreyi sıfırlayın.',
            err_too_many: 'Çok fazla deneme. Lütfen birkaç dakika bekleyin.',
            err_popup_blocked: 'Tarayıcı pencereyi engelledi. Google\'a yönlendiriliyor...',
            err_popup_closed: 'Google giriş penceresi kapatıldı.',
            err_creds: 'Yanlış e-posta veya şifre. Google ile kayıt olduysanız Google Hesabı\'nı kullanın.',
            err_generic: 'Hata: ',
            reset_need_email: 'Yukarıya e-postanızı girin, ardından şifre sıfırlamaya dokunun.',
            reset_sent: 'Şifre sıfırlama bağlantısı {email} adresine gönderildi. Spam klasörünü kontrol edin.',
            reg_closed: 'Kayıt geçici olarak kapalı.',
            invite_prompt: 'Sadece davetle kayıt.\nErişim kodunu girin:',
            invite_wrong: 'Geçersiz erişim kodu.',
            invite_err: 'Erişim doğrulaması başarısız.'
        },
        kk: {
            brand_title: 'Сәлем Достар',
            subtitle: 'Кез келген поштамен кіріңіз',
            tab_login: 'Кіру',
            tab_register: 'Тіркелу',
            email_ph: 'Email (Gmail, Mail.ru т.б.)',
            pass_ph: 'Құпия сөз (кемінде 6 таңба)',
            btn_login: 'Кіру',
            btn_register: 'Аккаунт құру',
            forgot: 'Құпия сөзді ұмыттыңыз ба?',
            or_with: 'немесе жалғастыру',
            google_btn: 'Google аккаунты',
            connecting: 'Қауіпсіз бұлтқа қосылу...',
            err_email: 'Дұрыс email енгізіңіз.',
            err_pass: 'Құпия сөзді енгізіңіз.',
            err_short_pass: 'Құпия сөз кемінде 6 таңбадан тұруы керек.',
            err_invalid_email: 'Қате email форматы (мыс. name@mail.ru).',
            err_in_use: 'Бұл email тіркелген. Кіру бөліміне өтіңіз немесе құпия сөзді қалпына келтіріңіз.',
            err_too_many: 'Тым көп әрекет. Бірнеше минут күтіңіз.',
            err_popup_blocked: 'Браузер терезені бұғаттады. Google-ға өту...',
            err_popup_closed: 'Google кіру терезесі жабылды.',
            err_creds: 'Email немесе құпия сөз қате. Google арқылы тіркелсеңіз, Google аккаунтын басыңыз.',
            err_generic: 'Қате: ',
            reset_need_email: 'Жоғарыда email енгізіп, қалпына келтіруді басыңыз.',
            reset_sent: 'Қалпына келтіру сілтемесі {email} поштасына жіберілді. Спамды тексеріңіз.',
            reg_closed: 'Тіркелу уақытша жабық.',
            invite_prompt: 'Тек шақырумен тіркелу.\nКіру кодын енгізіңіз:',
            invite_wrong: 'Қате кіру коды.',
            invite_err: 'Қолжетімділікті тексеру қатесі.'
        },
        de: {
            brand_title: 'Hallo Freunde',
            subtitle: 'Mit beliebiger E-Mail anmelden',
            tab_login: 'Anmelden',
            tab_register: 'Registrieren',
            email_ph: 'E-Mail (Gmail, Mail.ru usw.)',
            pass_ph: 'Passwort (mind. 6 Zeichen)',
            btn_login: 'Anmelden',
            btn_register: 'Konto erstellen',
            forgot: 'Passwort vergessen oder festlegen?',
            or_with: 'oder weiter mit',
            google_btn: 'Google-Konto',
            connecting: 'Verbindung zur Cloud...',
            err_email: 'Gültige E-Mail-Adresse eingeben.',
            err_pass: 'Passwort eingeben.',
            err_short_pass: 'Passwort muss mindestens 6 Zeichen lang sein.',
            err_invalid_email: 'Ungültiges E-Mail-Format.',
            err_in_use: 'Diese E-Mail ist bereits registriert.',
            err_too_many: 'Zu viele Versuche. Bitte kurz warten.',
            err_popup_blocked: 'Popup blockiert. Weiterleitung zu Google...',
            err_popup_closed: 'Google-Fenster wurde geschlossen.',
            err_creds: 'Falsche E-Mail oder falsches Passwort.',
            err_generic: 'Fehler: ',
            reset_need_email: 'Gib oben deine E-Mail ein und tippe erneut.',
            reset_sent: 'Link zum Zurücksetzen an {email} gesendet.',
            reg_closed: 'Registrierung vorübergehend geschlossen.',
            invite_prompt: 'Registrierung nur mit Einladung.\nZugangscode eingeben:',
            invite_wrong: 'Ungültiger Zugangscode.',
            invite_err: 'Zugriffsprüfung fehlgeschlagen.'
        },
        ar: {
            brand_title: 'مرحباً أصدقاء',
            subtitle: 'سجّل الدخول بأي بريد إلكتروني',
            tab_login: 'دخول',
            tab_register: 'تسجيل',
            email_ph: 'البريد الإلكتروني',
            pass_ph: 'كلمة المرور (6 أحرف على الأقل)',
            btn_login: 'تسجيل الدخول',
            btn_register: 'إنشاء حساب',
            forgot: 'هل نسيت كلمة المرور؟',
            or_with: 'أو المتابعة عبر',
            google_btn: 'حساب Google',
            connecting: 'جاري الاتصال بالسحابة الآمنة...',
            err_email: 'أدخل بريداً إلكترونياً صحيحاً.',
            err_pass: 'أدخل كلمة المرور.',
            err_short_pass: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.',
            err_invalid_email: 'صيغة البريد الإلكتروني غير صالحة.',
            err_in_use: 'هذا البريد مسجل بالفعل.',
            err_too_many: 'محاولات كثيرة جداً. يرجى الانتظار.',
            err_popup_blocked: 'تم حظر النافذة. جاري التحويل إلى Google...',
            err_popup_closed: 'تم إغلاق نافذة Google.',
            err_creds: 'البريد أو كلمة المرور غير صحيحة.',
            err_generic: 'خطأ: ',
            reset_need_email: 'أدخل بريدك الإلكتروني أعلاه أولاً.',
            reset_sent: 'تم إرسال رابط إعادة التعيين إلى {email}.',
            reg_closed: 'التسجيل مغلق مؤقتاً.',
            invite_prompt: 'التسجيل بدعوة فقط.\nأدخل رمز الدخول:',
            invite_wrong: 'رمز الدخول غير صحيح.',
            invite_err: 'فشل التحقق من الوصول.'
        },
        it: {
            brand_title: 'Ciao Amici',
            subtitle: 'Accedi con qualsiasi email',
            tab_login: 'Accedi',
            tab_register: 'Registrati',
            email_ph: 'Email (Gmail, Mail.ru, ecc.)',
            pass_ph: 'Password (min 6 caratteri)',
            btn_login: 'Accedi',
            btn_register: 'Crea account',
            forgot: 'Password dimenticata?',
            or_with: 'oppure continua con',
            google_btn: 'Account Google',
            connecting: 'Connessione al cloud...',
            err_email: 'Inserisci un indirizzo email valido.',
            err_pass: 'Inserisci la password.',
            err_short_pass: 'La password deve avere almeno 6 caratteri.',
            err_invalid_email: 'Formato email non valido.',
            err_in_use: 'Email già registrata.',
            err_too_many: 'Troppi tentativi. Attendi qualche minuto.',
            err_popup_blocked: 'Popup bloccato. Reindirizzamento a Google...',
            err_popup_closed: 'Finestra Google chiusa.',
            err_creds: 'Email o password errati.',
            err_generic: 'Errore: ',
            reset_need_email: 'Inserisci la tua email sopra prima.',
            reset_sent: 'Link inviato a {email}. Controlla anche Spam.',
            reg_closed: 'Registrazione temporaneamente chiusa.',
            invite_prompt: 'Registrazione su invito.\nInserisci codice:',
            invite_wrong: 'Codice non valido.',
            invite_err: 'Verifica fallita.'
        },
        es: {
            brand_title: 'Hola Amigos',
            subtitle: 'Inicia sesión con cualquier correo',
            tab_login: 'Entrar',
            tab_register: 'Registro',
            email_ph: 'Correo (Gmail, Mail.ru, etc.)',
            pass_ph: 'Contraseña (mín. 6 caracteres)',
            btn_login: 'Iniciar sesión',
            btn_register: 'Crear cuenta',
            forgot: '¿Olvidaste tu contraseña?',
            or_with: 'o continuar con',
            google_btn: 'Cuenta de Google',
            connecting: 'Conectando a la nube...',
            err_email: 'Introduce un correo válido.',
            err_pass: 'Introduce tu contraseña.',
            err_short_pass: 'La contraseña debe tener al menos 6 caracteres.',
            err_invalid_email: 'Formato de correo inválido.',
            err_in_use: 'Este correo ya está registrado.',
            err_too_many: 'Demasiados intentos. Espera unos minutos.',
            err_popup_blocked: 'Ventana bloqueada. Redirigiendo a Google...',
            err_popup_closed: 'Se cerró la ventana de Google.',
            err_creds: 'Correo o contraseña incorrectos.',
            err_generic: 'Error: ',
            reset_need_email: 'Introduce tu correo arriba primero.',
            reset_sent: 'Enlace enviado a {email}. Revisa Spam.',
            reg_closed: 'Registro cerrado temporalmente.',
            invite_prompt: 'Registro por invitación.\nIntroduce el código:',
            invite_wrong: 'Código incorrecto.',
            invite_err: 'Error de verificación.'
        },
        fr: {
            brand_title: 'Bonjour les Amis',
            subtitle: 'Connectez-vous avec tout e-mail',
            tab_login: 'Connexion',
            tab_register: 'Inscription',
            email_ph: 'E-mail (Gmail, Mail.ru, etc.)',
            pass_ph: 'Mot de passe (min 6 car.)',
            btn_login: 'Se connecter',
            btn_register: 'Créer un compte',
            forgot: 'Mot de passe oublié ?',
            or_with: 'ou continuer avec',
            google_btn: 'Compte Google',
            connecting: 'Connexion au cloud...',
            err_email: 'Entrez une adresse e-mail valide.',
            err_pass: 'Entrez votre mot de passe.',
            err_short_pass: 'Le mot de passe doit contenir au moins 6 caractères.',
            err_invalid_email: 'Format d\'e-mail invalide.',
            err_in_use: 'Cet e-mail est déjà enregistré.',
            err_too_many: 'Trop de tentatives. Veuillez patienter.',
            err_popup_blocked: 'Popup bloqué. Redirection vers Google...',
            err_popup_closed: 'Fenêtre Google fermée.',
            err_creds: 'E-mail ou mot de passe incorrect.',
            err_generic: 'Erreur : ',
            reset_need_email: 'Entrez votre e-mail ci-dessus d\'abord.',
            reset_sent: 'Lien envoyé à {email}. Vérifiez vos spams.',
            reg_closed: 'Inscription temporairement fermée.',
            invite_prompt: 'Inscription sur invitation.\nCode d\'accès :',
            invite_wrong: 'Code invalide.',
            invite_err: 'Échec de vérification.'
        },
        pt: {
            brand_title: 'Olá Amigos',
            subtitle: 'Entre com qualquer e-mail',
            tab_login: 'Entrar',
            tab_register: 'Cadastrar',
            email_ph: 'E-mail (Gmail, Mail.ru, etc.)',
            pass_ph: 'Senha (mín. 6 caracteres)',
            btn_login: 'Entrar',
            btn_register: 'Criar conta',
            forgot: 'Esqueceu a senha?',
            or_with: 'ou continuar com',
            google_btn: 'Conta Google',
            connecting: 'Conectando à nuvem...',
            err_email: 'Digite um e-mail válido.',
            err_pass: 'Digite sua senha.',
            err_short_pass: 'A senha deve ter pelo menos 6 caracteres.',
            err_invalid_email: 'Formato de e-mail inválido.',
            err_in_use: 'Este e-mail já está cadastrado.',
            err_too_many: 'Muitas tentativas. Aguarde alguns minutos.',
            err_popup_blocked: 'Popup bloqueado. Redirecionando para Google...',
            err_popup_closed: 'Janela do Google fechada.',
            err_creds: 'E-mail ou senha incorretos.',
            err_generic: 'Erro: ',
            reset_need_email: 'Digite seu e-mail acima primeiro.',
            reset_sent: 'Link enviado para {email}. Verifique o Spam.',
            reg_closed: 'Cadastro temporariamente fechado.',
            invite_prompt: 'Cadastro apenas por convite.\nDigite o código:',
            invite_wrong: 'Código inválido.',
            invite_err: 'Falha na verificação.'
        },
        ja: {
            brand_title: 'ハローフレンズ',
            subtitle: '任意のメールでログイン',
            tab_login: 'ログイン',
            tab_register: '新規登録',
            email_ph: 'メールアドレス',
            pass_ph: 'パスワード（6文字以上）',
            btn_login: 'ログイン',
            btn_register: 'アカウント作成',
            forgot: 'パスワードをお忘れですか？',
            or_with: 'または次で続行',
            google_btn: 'Google アカウント',
            connecting: '安全なクラウドに接続中...',
            err_email: '有効なメールアドレスを入力してください。',
            err_pass: 'パスワードを入力してください。',
            err_short_pass: 'パスワードは6文字以上にしてください。',
            err_invalid_email: 'メールアドレスの形式が正しくありません。',
            err_in_use: 'このメールは既に登録されています。',
            err_too_many: '試行回数が多すぎます。しばらくお待ちください。',
            err_popup_blocked: 'ポップアップがブロックされました。Googleへ移動中...',
            err_popup_closed: 'Googleログイン画面が閉じられました。',
            err_creds: 'メールまたはパスワードが違います。',
            err_generic: 'エラー: ',
            reset_need_email: '上にメールを入力してから押してください。',
            reset_sent: '{email} にリセットリンクを送信しました。',
            reg_closed: '新規登録は一時停止中です。',
            invite_prompt: '招待制登録。\nアクセスコードを入力:',
            invite_wrong: '無効なコードです。',
            invite_err: '認証に失敗しました。'
        },
        zh: {
            brand_title: '你好朋友',
            subtitle: '使用任意邮箱登录',
            tab_login: '登录',
            tab_register: '注册',
            email_ph: '电子邮箱 (Gmail 等)',
            pass_ph: '密码（至少6位）',
            btn_login: '登录',
            btn_register: '创建账号',
            forgot: '忘记密码或设置密码？',
            or_with: '或通过以下方式继续',
            google_btn: 'Google 账号',
            connecting: '正在连接安全云...',
            err_email: '请输入有效的电子邮箱。',
            err_pass: '请输入密码。',
            err_short_pass: '密码至少需要6个字符。',
            err_invalid_email: '邮箱格式无效。',
            err_in_use: '该邮箱已注册，请直接登录或重置密码。',
            err_too_many: '尝试次数过多，请稍后再试。',
            err_popup_blocked: '浏览器拦截了弹窗，正在跳转至 Google...',
            err_popup_closed: 'Google 登录窗口已关闭。',
            err_creds: '邮箱或密码错误。',
            err_generic: '错误：',
            reset_need_email: '请先在上方输入邮箱。',
            reset_sent: '重置链接已发送至 {email}，请检查垃圾邮件箱。',
            reg_closed: '注册暂时关闭。',
            invite_prompt: '仅限邀请注册。\n请输入访问码：',
            invite_wrong: '访问码无效。',
            invite_err: '访问验证失败。'
        }
    };

    const BASE_TEXTS = AUTH_DICT.en;
    let activeLang = 'en';
    let activeDict = { ...BASE_TEXTS };
    let userPickedLangManually = Boolean(localStorage.getItem('hf_auth_lang'));

    function normLangCode(raw) {
        if (!raw || raw === 'auto' || raw === 'un') return null;
        const c = String(raw).trim().toLowerCase().split(/[-_]/)[0].slice(0, 2);
        const fix = { kz: 'kk', cn: 'zh', jp: 'ja', ae: 'ar', gb: 'en', us: 'en', uk: 'en' };
        return fix[c] || c;
    }

    function getCachedGeo() {
        try {
            const raw = sessionStorage.getItem('hf_ip_geo_cache') || localStorage.getItem('hf_ip_geo');
            if (raw) return JSON.parse(raw);
        } catch (e) {}
        return null;
    }

    function saveGeo(geo) {
        if (!geo || !geo.countryCode) return;
        window.HF_IP_GEO = geo;
        try {
            const s = JSON.stringify(geo);
            sessionStorage.setItem('hf_ip_geo_cache', s);
            localStorage.setItem('hf_ip_geo', s);
        } catch (e) {}
    }

    async function fetchWithTimeout(url, ms) {
        const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
        try {
            const resp = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
            if (!resp.ok) return null;
            return await resp.json();
        } catch (e) {
            return null;
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    window.detectGeoByIP = async function () {
        if (window.HF_IP_GEO && window.HF_IP_GEO.countryCode) return window.HF_IP_GEO;
        const cached = getCachedGeo();
        if (cached && cached.countryCode) {
            window.HF_IP_GEO = cached;
            return cached;
        }

        let cc = '';
        const d1 = await fetchWithTimeout('https://ipwho.is/', 3000);
        if (d1 && d1.success !== false && d1.country_code) {
            cc = String(d1.country_code).toLowerCase();
        }
        if (!cc) {
            const d2 = await fetchWithTimeout('https://get.geojs.io/v1/ip/country.json', 3000);
            if (d2 && d2.country) {
                cc = String(d2.country).toLowerCase();
            }
        }
        if (!cc) return null;

        const lang = COUNTRY_TO_LANG[cc] || 'en';
        const profileCode = COUNTRY_TO_PROFILE_CODE[cc] || 'un';
        const geo = { countryCode: cc, profileCode, lang, ts: Date.now() };
        saveGeo(geo);
        return geo;
    };

    window.getDetectedGeo = function () {
        return window.HF_IP_GEO || getCachedGeo();
    };

    function detectInitialLang() {
        const manualAuth = normLangCode(localStorage.getItem('hf_auth_lang'));
        if (manualAuth) return manualAuth;

        const savedApp = localStorage.getItem('hf_app_lang');
        if (savedApp && savedApp !== 'auto') {
            const c = normLangCode(savedApp);
            if (c) return c;
        }

        const geo = getCachedGeo();
        if (geo && geo.lang) return geo.lang;

        const nav = normLangCode(navigator.language || navigator.userLanguage || 'en');
        return nav || 'en';
    }

    async function setAuthLanguage(lang, isManual) {
        const clean = normLangCode(lang) || 'en';
        activeLang = clean;

        if (isManual) {
            userPickedLangManually = true;
            try { localStorage.setItem('hf_auth_lang', clean); } catch (e) {}
        }

        if (AUTH_DICT[clean]) {
            activeDict = { ...BASE_TEXTS, ...AUTH_DICT[clean] };
            applyAuthTextToDOM();
            return;
        }

        // Резервный автоперевод для редких языков вне базовых 13 (одним пакетом + защита {email})
        const cacheKey = 'hf_auth_i18n_v2_' + clean;
        try {
            const cached = localStorage.getItem(cacheKey);
            if (cached) {
                activeDict = { ...BASE_TEXTS, ...JSON.parse(cached) };
                applyAuthTextToDOM();
                return;
            }
        } catch (e) {}

        activeDict = { ...BASE_TEXTS };
        applyAuthTextToDOM();

        try {
            const keys = Object.keys(BASE_TEXTS);
            const sep = '\n###HF###\n';
            const joined = keys.map(k => BASE_TEXTS[k].replace('{email}', '__EMAIL__')).join(sep);
            const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
                encodeURIComponent(clean) + '&dt=t&q=' + encodeURIComponent(joined);
            const resp = await fetch(url);
            if (resp.ok) {
                const data = await resp.json();
                if (Array.isArray(data) && Array.isArray(data[0])) {
                    const full = data[0].map(p => (p && p[0]) ? p[0] : '').join('');
                    const parts = full.split(/\s*###HF###\s*/);
                    if (parts.length === keys.length) {
                        const out = {};
                        keys.forEach((k, idx) => {
                            out[k] = parts[idx].trim().replace(/__EMAIL__/gi, '{email}') || BASE_TEXTS[k];
                        });
                        activeDict = { ...BASE_TEXTS, ...out };
                        try { localStorage.setItem(cacheKey, JSON.stringify(out)); } catch (e) {}
                        applyAuthTextToDOM();
                    }
                }
            }
        } catch (e) {}
    }

    window.changeAuthLanguage = function (langCode) {
        setAuthLanguage(langCode, true);
    };

    window.tAuth = function (key) {
        return activeDict[key] || BASE_TEXTS[key] || key;
    };

    function applyAuthTextToDOM() {
        const loginBox = document.getElementById('auth-login-box');
        if (loginBox) {
            loginBox.setAttribute('dir', activeLang === 'ar' ? 'rtl' : 'ltr');
        }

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

        const langSel = document.getElementById('auth-lang-select');
        if (langSel) {
            const hasOpt = Array.from(langSel.options).some(o => o.value === activeLang);
            langSel.value = hasOpt ? activeLang : 'en';
        }
    }

    window.syncAuthLanguage = function () {
        setAuthLanguage(detectInitialLang(), false);
    };

    function injectAuthStyles() {
        if (document.getElementById('hf-auth-neon-styles')) return;
        const st = document.createElement('style');
        st.id = 'hf-auth-neon-styles';
        st.textContent = `
            #security-lock {
                overflow-y: auto !important;
                -webkit-overflow-scrolling: touch;
                padding-top: max(16px, env(safe-area-inset-top)) !important;
                padding-bottom: max(16px, env(safe-area-inset-bottom)) !important;
            }
            .hf-neon-logo {
                width: 68px;
                height: 68px;
                border-radius: 50%;
                background: radial-gradient(circle at 30% 30%, #00e5b0, #00a884 55%, #026e57 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: 'Orbitron', sans-serif;
                font-size: 1.55rem;
                font-weight: 700;
                letter-spacing: 1px;
                color: #ffffff;
                text-shadow: 0 0 10px rgba(255,255,255,0.8), 0 0 20px rgba(0,229,176,0.9);
                box-shadow: 0 0 18px rgba(0, 229, 176, 0.7), 0 0 38px rgba(0, 168, 132, 0.45), inset 0 0 12px rgba(255,255,255,0.35);
                border: 2px solid rgba(0, 229, 176, 0.85);
                animation: hfNeonPulse 2.6s ease-in-out infinite;
                user-select: none;
                flex-shrink: 0;
            }
            @keyframes hfNeonPulse {
                0%, 100% {
                    box-shadow: 0 0 16px rgba(0, 229, 176, 0.65), 0 0 34px rgba(0, 168, 132, 0.4), inset 0 0 10px rgba(255,255,255,0.3);
                    transform: scale(1);
                }
                50% {
                    box-shadow: 0 0 26px rgba(0, 229, 176, 0.95), 0 0 54px rgba(0, 168, 132, 0.65), inset 0 0 16px rgba(255,255,255,0.45);
                    transform: scale(1.03);
                }
            }
            #auth-login-box input {
                font-size: 16px !important;
            }
        `;
        document.head.appendChild(st);
    }

    function ensureAuthModalHTML() {
        injectAuthStyles();

        const lock = document.getElementById('security-lock');
        if (!lock) return;
        lock.classList.add('notranslate');
        lock.setAttribute('translate', 'no');

        const spinner = document.getElementById('auth-spinner');
        if (spinner) {
            spinner.innerHTML = `
                <div class="hf-neon-logo mb-5">HF</div>
                <h2 data-auth-i18n="brand_title" style="color: white; font-family: 'Orbitron', sans-serif; font-size: 1.35rem; letter-spacing: 2px; text-align: center;">Hello Friends</h2>
                <p data-auth-i18n="connecting" style="color: #8696a0; font-size: 0.85rem; margin-top: 8px; text-align: center;">Connecting to Secure Cloud...</p>
            `;
        }

        let loginBox = document.getElementById('auth-login-box');
        if (!loginBox) {
            loginBox = document.createElement('div');
            loginBox.id = 'auth-login-box';
            lock.appendChild(loginBox);
        }

        const langOptions = AUTH_LANGS.map(l =>
            `<option value="${l.code}" style="background:#111b21;color:#e9edef;">${l.flag} ${l.name}</option>`
        ).join('');

        loginBox.classList.add('notranslate');
        loginBox.setAttribute('translate', 'no');
        loginBox.style.cssText = 'display: none; flex-direction: column; align-items: center; width: 100%; max-width: 350px; max-height: calc(100dvh - 32px); overflow-y: auto; -webkit-overflow-scrolling: touch; background: #202c33; padding: 22px 22px 24px 22px; border-radius: 2rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.55); border: 1px solid rgba(0,168,132,0.22); z-index: 50; position: relative; box-sizing: border-box;';

        loginBox.innerHTML = `
            <div class="w-full flex justify-end mb-2">
                <div class="relative inline-flex items-center bg-[#111b21] border border-[#2a3942] rounded-xl px-2.5 py-1.5 focus-within:border-[#00a884] transition-colors">
                    <i class="fa-solid fa-globe text-[#00a884] text-xs mr-1.5 pointer-events-none"></i>
                    <select id="auth-lang-select" onchange="window.changeAuthLanguage(this.value)"
                        class="bg-transparent text-[#e9edef] text-xs font-semibold outline-none appearance-none pr-4 cursor-pointer">
                        ${langOptions}
                    </select>
                    <i class="fa-solid fa-chevron-down text-[#8696a0] text-[10px] absolute right-2 pointer-events-none"></i>
                </div>
            </div>

            <div class="hf-neon-logo mb-3">HF</div>

            <h2 data-auth-i18n="brand_title" class="text-xl font-bold text-white mb-0.5 text-center tracking-wide">Hello Friends</h2>
            <p data-auth-i18n="subtitle" class="text-[11px] text-[#8696a0] font-bold uppercase tracking-wider mb-4 text-center"></p>

            <div class="w-full grid grid-cols-2 gap-1 bg-[#111b21] p-1 rounded-xl mb-4 border border-[#2a3942] shrink-0">
                <button type="button" id="auth-tab-login" data-auth-i18n="tab_login" onclick="window.setAuthMode('login')"
                    class="py-2 rounded-lg text-xs font-bold transition-all bg-[#00a884] text-[#111b21] border-none cursor-pointer"></button>
                <button type="button" id="auth-tab-register" data-auth-i18n="tab_register" onclick="window.setAuthMode('register')"
                    class="py-2 rounded-lg text-xs font-bold transition-all bg-transparent text-[#8696a0] border-none cursor-pointer"></button>
            </div>

            <div class="w-full flex flex-col gap-3 shrink-0">
                <div class="relative w-full" dir="ltr">
                    <i class="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-[#8696a0] text-sm"></i>
                    <input type="email" id="auth-email" data-auth-ph="email_ph"
                        autocomplete="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"
                        onkeydown="if(event.key==='Enter') document.getElementById('auth-password').focus();"
                        class="w-full bg-[#111b21] border border-transparent rounded-xl pl-11 pr-4 py-3 text-[16px] outline-none focus:border-[#00a884] transition-colors text-white font-medium box-border block">
                </div>

                <div class="relative w-full" dir="ltr">
                    <i class="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-[#8696a0] text-sm"></i>
                    <input type="password" id="auth-password" data-auth-ph="pass_ph"
                        autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false"
                        onkeydown="if(event.key==='Enter') window.submitAuthForm();"
                        class="w-full bg-[#111b21] border border-transparent rounded-xl pl-11 pr-11 py-3 text-[16px] outline-none focus:border-[#00a884] transition-colors text-white font-medium box-border block">
                    <button type="button" onclick="window.toggleAuthPassword()"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-[#8696a0] hover:text-[#00a884] bg-transparent border-none cursor-pointer p-1.5 flex items-center justify-center">
                        <i id="auth-pass-eye" class="fa-solid fa-eye text-sm"></i>
                    </button>
                </div>

                <div id="auth-error-msg" style="display: none;"
                    class="w-full text-xs text-center px-3 py-2 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 leading-snug"></div>

                <button type="button" id="auth-submit-btn" onclick="window.submitAuthForm()"
                    class="w-full bg-[#00a884] active:scale-95 text-[#111b21] font-bold py-3.5 rounded-xl transition-all mt-0.5 shadow-[0_0_15px_rgba(0,168,132,0.35)] border-none cursor-pointer text-sm"></button>

                <button type="button" id="auth-forgot-btn" data-auth-i18n="forgot" onclick="window.resetAuthPassword()"
                    class="w-full bg-transparent text-[#8696a0] font-semibold py-1 text-xs hover:text-[#00a884] transition-colors border-none cursor-pointer"></button>
            </div>

            <div class="w-full flex items-center gap-3 my-3.5 shrink-0">
                <div class="h-px bg-[#2a3942] flex-1"></div>
                <span data-auth-i18n="or_with" class="text-[10px] text-[#8696a0] uppercase tracking-widest"></span>
                <div class="h-px bg-[#2a3942] flex-1"></div>
            </div>

            <button type="button" onclick="window.signInWithGoogle()"
                class="w-full bg-white text-gray-800 font-bold py-3 rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-3 text-sm shadow-md border-none cursor-pointer shrink-0">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" class="w-5 h-5" alt="Google">
                <span data-auth-i18n="google_btn"></span>
            </button>
        `;

        applyAuthTextToDOM();
    }

    window.showAuthError = function (msg, isSuccess = false) {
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

    window.setAuthMode = function (mode) {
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

    window.toggleAuthPassword = function () {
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

    window.formatAuthError = function (err) {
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

    window.submitAuthForm = function () {
        if (window._hfAuthMode === 'register') window.registerWithEmail();
        else window.loginWithEmail();
    };

    window.resetAuthPassword = function () {
        const email = (document.getElementById('auth-email')?.value || '').trim().toLowerCase();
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

    window.loginWithEmail = function () {
        const email = (document.getElementById('auth-email')?.value || '').trim().toLowerCase();
        const password = document.getElementById('auth-password')?.value || '';
        if (!email || !email.includes('@')) return window.showAuthError(window.tAuth('err_email'));
        if (!password) return window.showAuthError(window.tAuth('err_pass'));

        window.showAuthError('');
        const spinner = document.getElementById('auth-spinner');
        const loginBox = document.getElementById('auth-login-box');
        if (spinner) spinner.style.display = 'flex';
        if (loginBox) loginBox.style.display = 'none';

        firebase.auth().signInWithEmailAndPassword(email, password).catch((err) => {
            if (spinner) spinner.style.display = 'none';
            if (loginBox) loginBox.style.display = 'flex';
            window.showAuthError(window.formatAuthError(err));
        });
    };

    window.checkRegistrationAccess = async function () {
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

    async function handleGoogleNewUserGate(res) {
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
                const spinner = document.getElementById('auth-spinner');
                const loginBox = document.getElementById('auth-login-box');
                if (spinner) spinner.style.display = 'none';
                if (loginBox) loginBox.style.display = 'flex';
                return false;
            }
        }
        return true;
    }

    window.registerWithEmail = async function () {
        const email = (document.getElementById('auth-email')?.value || '').trim().toLowerCase();
        const password = document.getElementById('auth-password')?.value || '';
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
        if (spinner) spinner.style.display = 'flex';
        if (loginBox) loginBox.style.display = 'none';

        firebase.auth().createUserWithEmailAndPassword(email, password).catch((err) => {
            if (spinner) spinner.style.display = 'none';
            if (loginBox) loginBox.style.display = 'flex';
            window.showAuthError(window.formatAuthError(err));
        });
    };

    window.signInWithGoogle = function () {
        window.showAuthError('');
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });

        const spinner = document.getElementById('auth-spinner');
        const loginBox = document.getElementById('auth-login-box');
        if (spinner) spinner.style.display = 'flex';
        if (loginBox) loginBox.style.display = 'none';

        const isStandaloneIOS = window.navigator.standalone === true && /iP(hone|ad|od)/.test(navigator.userAgent);
        if (isStandaloneIOS) {
            firebase.auth().signInWithRedirect(provider).catch((err) => {
                if (spinner) spinner.style.display = 'none';
                if (loginBox) loginBox.style.display = 'flex';
                window.showAuthError(window.formatAuthError(err));
            });
            return;
        }

        let resolveGate;
        window._hfAuthGatePromise = new Promise(r => { resolveGate = r; });

        firebase.auth().signInWithPopup(provider).then(async (res) => {
            const pass = await handleGoogleNewUserGate(res);
            resolveGate(pass);
            window._hfAuthGatePromise = null;
        }).catch((error) => {
            const code = (error && error.code) || '';
            if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
                resolveGate(false);
                window._hfAuthGatePromise = null;
                firebase.auth().signInWithRedirect(provider).catch((redirErr) => {
                    if (spinner) spinner.style.display = 'none';
                    if (loginBox) loginBox.style.display = 'flex';
                    window.showAuthError(window.formatAuthError(redirErr));
                });
                return;
            }
            resolveGate(false);
            window._hfAuthGatePromise = null;
            if (spinner) spinner.style.display = 'none';
            if (loginBox) loginBox.style.display = 'flex';
            window.showAuthError(window.formatAuthError(error));
        });
    };

    function checkGoogleRedirectResult() {
        if (typeof firebase === 'undefined' || !firebase.auth) return;
        let resolveGate;
        window._hfAuthGatePromise = new Promise(r => { resolveGate = r; });

        firebase.auth().getRedirectResult().then(async (res) => {
            if (res && res.user) {
                const pass = await handleGoogleNewUserGate(res);
                resolveGate(pass);
            } else {
                resolveGate(true);
            }
            window._hfAuthGatePromise = null;
        }).catch((err) => {
            resolveGate(true);
            window._hfAuthGatePromise = null;
            if (err && err.code) {
                const spinner = document.getElementById('auth-spinner');
                const loginBox = document.getElementById('auth-login-box');
                if (spinner) spinner.style.display = 'none';
                if (loginBox) loginBox.style.display = 'flex';
                window.showAuthError(window.formatAuthError(err));
            }
        });
    }

    function initAuthModule() {
        ensureAuthModalHTML();
        window.syncAuthLanguage();
        checkGoogleRedirectResult();

        // Автоопределение страны и языка по IP (не перебивает ручной выбор пользователя)
        window.detectGeoByIP().then((geo) => {
            if (!geo || !geo.lang) return;
            const savedApp = localStorage.getItem('hf_app_lang');
            if (!userPickedLangManually && (!savedApp || savedApp === 'auto')) {
                setAuthLanguage(geo.lang, false);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAuthModule);
    } else {
        initAuthModule();
    }
})();
