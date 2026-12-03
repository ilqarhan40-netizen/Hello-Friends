// ==========================================
// MODULE: PROFILES & CV (Single Source of Truth, Instant Flag i18n, No Duplicates)
// ==========================================

window.aiBot = window.aiBot || {
    id: 'ai',
    name: 'AI Assistant',
    photo: 'https://ui-avatars.com/api/?name=AI&background=6b21a8&color=fff',
    profession: 'AI Core',
    email: 'ai@hf.com',
    phone: 'API',
    flag: '🤖',
    flagCode: 'un',
    langCode: 'en',
    country: 'Cloud',
    pop: 'Infinite',
    seas: 'Data',
    desc: 'Powered by Gemini.',
    languages: 'All',
    video: ''
};

window.participants = Array.isArray(window.participants) && window.participants.length
    ? window.participants
    : [window.aiBot];

(function initCachedProfile() {
    const savedId = localStorage.getItem('hf_active_user');
    let cached = null;
    if (savedId) {
        try {
            const raw = localStorage.getItem('hf_custom_' + savedId);
            if (raw) cached = JSON.parse(raw);
        } catch (e) {}
    }
    window.myProfileInfo = window.myProfileInfo || cached || {
        id: savedId || 'guest',
        name: 'User',
        photo: 'https://ui-avatars.com/api/?name=U&background=00a884&color=fff',
        flag: '🌐',
        flagCode: 'un',
        langCode: 'en',
        phone: ''
    };
    window.myUsername = window.myUsername || (window.myProfileInfo.name ? window.myProfileInfo.name.split(' ')[0] : 'User');
})();

// --- БАЗА СТРАН ДЛЯ ПРОФИЛЯ И CV ---
window.countryData = {
    un: { phone: '+', lang: 'en', emoji: '🌐', name: 'Global', pop: 'Global', seas: 'World Oceans', desc: 'International user connecting globally.' },
    az: { phone: '+994', lang: 'az', emoji: '🇦🇿', name: 'Azerbaijan', pop: '10.1M', seas: 'Caspian Sea', desc: 'Azerbaijan - The Land of Fire.' },
    kz: { phone: '+7', lang: 'kk', emoji: '🇰🇿', name: 'Kazakhstan', pop: '19.8M', seas: 'Caspian, Aral Sea', desc: 'The ninth-largest country in the world.' },
    ru: { phone: '+7', lang: 'ru', emoji: '🇷🇺', name: 'Russia', pop: '144M', seas: 'Arctic, Black Sea', desc: 'The largest country in the world.' },
    gb: { phone: '+44', lang: 'en', emoji: '🇬🇧', name: 'United Kingdom', pop: '67M', seas: 'North Sea, Atlantic', desc: 'An island nation with deep historical influence.' },
    us: { phone: '+1', lang: 'en', emoji: '🇺🇸', name: 'United States', pop: '331M', seas: 'Atlantic, Pacific', desc: 'A massive country with diverse geography.' },
    de: { phone: '+49', lang: 'de', emoji: '🇩🇪', name: 'Germany', pop: '84M', seas: 'Baltic Sea, North Sea', desc: 'The economic powerhouse of Europe.' },
    tr: { phone: '+90', lang: 'tr', emoji: '🇹🇷', name: 'Turkey', pop: '85M', seas: 'Black Sea, Mediterranean', desc: 'A bridge between Europe and Asia.' },
    it: { phone: '+39', lang: 'it', emoji: '🇮🇹', name: 'Italy', pop: '59M', seas: 'Mediterranean', desc: 'Famous for its rich history and art.' },
    ae: { phone: '+971', lang: 'ar', emoji: '🇦🇪', name: 'UAE', pop: '9.9M', seas: 'Persian Gulf', desc: 'Known for ultra-modern architecture and luxury.' },
    fr: { phone: '+33', lang: 'fr', emoji: '🇫🇷', name: 'France', pop: '68M', seas: 'Atlantic, Mediterranean', desc: 'Center of art, philosophy, and romance.' },
    jp: { phone: '+81', lang: 'ja', emoji: '🇯🇵', name: 'Japan', pop: '125M', seas: 'Pacific, Sea of Japan', desc: 'Land of the rising sun and high tech.' },
    es: { phone: '+34', lang: 'es', emoji: '🇪🇸', name: 'Spain', pop: '47M', seas: 'Atlantic, Mediterranean', desc: 'Known for its rich culture, history, and cuisine.' },
    cn: { phone: '+86', lang: 'zh', emoji: '🇨🇳', name: 'China', pop: '1.4B', seas: 'East China Sea', desc: 'A global economic and technological hub.' },
    pt: { phone: '+351', lang: 'pt', emoji: '🇵🇹', name: 'Portugal', pop: '10M', seas: 'Atlantic Ocean', desc: 'Famous for its maritime history and coastline.' }
};

// --- ДОП. СЛОВАРЬ ДЛЯ УВЕДОМЛЕНИЙ ПРОФИЛЯ И CV (13 ЯЗЫКОВ) ---
const PROFILE_UI_EXTRA = {
    en: { saving: 'Saving...', err_name: 'Please enter your Full Name!', err_flag: 'Please select your Country / Flag!', saved_title: 'Success', saved_desc: 'Profile saved!', cv_saved_title: 'CV Updated', cv_saved_desc: 'Your business profile is synced.', no_phone: 'User has not provided a phone number.', no_biz_phone: 'User has no business phone', no_biz_email: 'User has no business email', view_cv: 'View CV' },
    az: { saving: 'Yadda saxlanılır...', err_name: 'Zəhmət olmasa tam adınızı daxil edin!', err_flag: 'Zəhmət olmasa ölkənizi / bayrağınızı seçin!', saved_title: 'Uğurlu', saved_desc: 'Profil yadda saxlanıldı!', cv_saved_title: 'CV Yeniləndi', cv_saved_desc: 'Biznes profiliniz sinxronlaşdırıldı.', no_phone: 'İstifadəçi telefon nömrəsi qeyd etməyib.', no_biz_phone: 'İş telefonu qeyd edilməyib', no_biz_email: 'İş e-poçtu qeyd edilməyib', view_cv: 'CV-yə bax' },
    ru: { saving: 'Сохранение...', err_name: 'Пожалуйста, введите ваше имя!', err_flag: 'Пожалуйста, выберите страну / флаг!', saved_title: 'Готово', saved_desc: 'Профиль сохранён!', cv_saved_title: 'Резюме обновлено', cv_saved_desc: 'Деловой профиль синхронизирован.', no_phone: 'У пользователя не указан номер телефона.', no_biz_phone: 'У пользователя нет рабочего телефона', no_biz_email: 'У пользователя нет рабочего email', view_cv: 'Открыть CV' },
    tr: { saving: 'Kaydediliyor...', err_name: 'Lütfen adınızı ve soyadınızı girin!', err_flag: 'Lütfen ülkenizi / bayrağınızı seçin!', saved_title: 'Başarılı', saved_desc: 'Profil kaydedildi!', cv_saved_title: 'Özgeçmiş Güncellendi', cv_saved_desc: 'İş profiliniz senkronize edildi.', no_phone: 'Kullanıcı telefon numarası belirtmedi.', no_biz_phone: 'İş telefonu yok', no_biz_email: 'İş e-postası yok', view_cv: 'CV Görüntüle' },
    kk: { saving: 'Сақталуда...', err_name: 'Толық аты-жөніңізді енгізіңіз!', err_flag: 'Еліңізді / туыңызды таңдаңыз!', saved_title: 'Сәтті', saved_desc: 'Профиль сақталды!', cv_saved_title: 'Түйіндеме жаңартылды', cv_saved_desc: 'Іскерлік профиль сақталды.', no_phone: 'Пайдаланушы нөмір көрсетпеген.', no_biz_phone: 'Жұмыс телефоны жоқ', no_biz_email: 'Жұмыс email жоқ', view_cv: 'Түйіндеме' },
    de: { saving: 'Speichern...', err_name: 'Bitte gib deinen vollständigen Namen ein!', err_flag: 'Bitte wähle dein Land / deine Flagge!', saved_title: 'Erfolg', saved_desc: 'Profil gespeichert!', cv_saved_title: 'Lebenslauf aktualisiert', cv_saved_desc: 'Dein Geschäftsprofil wurde synchronisiert.', no_phone: 'Keine Telefonnummer angegeben.', no_biz_phone: 'Kein Geschäftstelefon', no_biz_email: 'Keine Geschäfts-E-Mail', view_cv: 'CV ansehen' },
    ar: { saving: 'جارٍ الحفظ...', err_name: 'يرجى إدخال اسمك الكامل!', err_flag: 'يرجى اختيار بلدك / علمك!', saved_title: 'تم بنجاح', saved_desc: 'تم حفظ الملف الشخصي!', cv_saved_title: 'تم تحديث السيرة الذاتية', cv_saved_desc: 'تمت مزامنة ملف عملك.', no_phone: 'لم يضف المستخدم رقم هاتف.', no_biz_phone: 'لا يوجد هاتف عمل', no_biz_email: 'لا يوجد بريد عمل', view_cv: 'عرض CV' },
    it: { saving: 'Salvataggio...', err_name: 'Inserisci il tuo nome completo!', err_flag: 'Seleziona il tuo paese / bandiera!', saved_title: 'Fatto', saved_desc: 'Profilo salvato!', cv_saved_title: 'CV aggiornato', cv_saved_desc: 'Profilo aziendale sincronizzato.', no_phone: 'Nessun numero di telefono.', no_biz_phone: 'Nessun telefono di lavoro', no_biz_email: 'Nessuna email di lavoro', view_cv: 'Vedi CV' },
    es: { saving: 'Guardando...', err_name: '¡Introduce tu nombre completo!', err_flag: '¡Selecciona tu país / bandera!', saved_title: 'Listo', saved_desc: '¡Perfil guardado!', cv_saved_title: 'CV actualizado', cv_saved_desc: 'Tu perfil comercial está sincronizado.', no_phone: 'El usuario no indicó teléfono.', no_biz_phone: 'Sin teléfono comercial', no_biz_email: 'Sin correo comercial', view_cv: 'Ver CV' },
    fr: { saving: 'Enregistrement...', err_name: 'Veuillez entrer votre nom complet !', err_flag: 'Veuillez choisir votre pays / drapeau !', saved_title: 'Succès', saved_desc: 'Profil enregistré !', cv_saved_title: 'CV mis à jour', cv_saved_desc: 'Votre profil professionnel est synchronisé.', no_phone: 'Aucun numéro de téléphone.', no_biz_phone: 'Aucun téléphone pro', no_biz_email: 'Aucun e-mail pro', view_cv: 'Voir CV' },
    pt: { saving: 'Salvando...', err_name: 'Digite seu nome completo!', err_flag: 'Selecione seu país / bandeira!', saved_title: 'Sucesso', saved_desc: 'Perfil salvo!', cv_saved_title: 'CV atualizado', cv_saved_desc: 'Seu perfil profissional foi sincronizado.', no_phone: 'Usuário sem número de telefone.', no_biz_phone: 'Sem telefone comercial', no_biz_email: 'Sem e-mail comercial', view_cv: 'Ver CV' },
    ja: { saving: '保存中...', err_name: '氏名を入力してください！', err_flag: '国・国旗を選択してください！', saved_title: '完了', saved_desc: 'プロフィールを保存しました！', cv_saved_title: '履歴書を更新', cv_saved_desc: 'ビジネスプロフィールを同期しました。', no_phone: '電話番号が未登録です。', no_biz_phone: 'ビジネス電話なし', no_biz_email: 'ビジネスメールなし', view_cv: '履歴書を見る' },
    zh: { saving: '保存中...', err_name: '请输入您的全名！', err_flag: '请选择您的国家/国旗！', saved_title: '成功', saved_desc: '个人资料已保存！', cv_saved_title: '简历已更新', cv_saved_desc: '您的商业资料已同步。', no_phone: '用户未填写电话号码。', no_biz_phone: '没有商业电话', no_biz_email: '没有商业邮箱', view_cv: '查看简历' }
};

window._hfProfileFormLang = 'en';

function getProfileDict(lang) {
    const code = (lang && window.i18n && window.i18n[lang]) ? lang : 'en';
    const base = (window.i18n && (window.i18n[code] || window.i18n.en)) || {};
    const extra = PROFILE_UI_EXTRA[code] || PROFILE_UI_EXTRA.en;
    return Object.assign({}, base, extra);
}

function getLangByCountryCode(flagCode) {
    if (flagCode && flagCode !== 'un' && window.countryData && window.countryData[flagCode]) {
        return window.countryData[flagCode].lang || 'en';
    }
    const manualAuth = localStorage.getItem('hf_auth_lang');
    if (manualAuth && window.i18n && window.i18n[manualAuth]) return manualAuth;
    const geo = (typeof window.getDetectedGeo === 'function') ? window.getDetectedGeo() : window.HF_IP_GEO;
    if (geo && geo.lang && window.i18n && window.i18n[geo.lang]) return geo.lang;
    return window.appLang || 'en';
}

// --- ИЗОЛИРОВАННЫЙ ПЕРЕВОД ТОЛЬКО ФОРМЫ ПРОФИЛЯ (НЕ ЗАВИСИТ ОТ ЯЗЫКА СИСТЕМЫ) ---
window.applyProfileFormTranslations = function (langCode) {
    const modal = document.getElementById('edit-profile-modal');
    if (!modal) return;

    const cleanLang = (langCode && window.i18n && window.i18n[langCode]) ? langCode : 'en';
    window._hfProfileFormLang = cleanLang;
    const dict = getProfileDict(cleanLang);

    const content = modal.querySelector('.app-modal-content');
    if (content) content.setAttribute('dir', cleanLang === 'ar' ? 'rtl' : 'ltr');

    modal.querySelectorAll('[data-profile-i18n]').forEach(el => {
        const key = el.getAttribute('data-profile-i18n');
        if (key && dict[key]) el.innerText = dict[key];
    });

    modal.querySelectorAll('[data-profile-placeholder]').forEach(el => {
        const key = el.getAttribute('data-profile-placeholder');
        if (key && dict[key]) el.placeholder = dict[key];
    });
};

function isJustCountryPrefix(val) {
    const clean = String(val || '').trim();
    if (!clean || clean === '+') return true;
    return Object.values(window.countryData).some(c => c.phone && clean === c.phone.trim());
}

function getActiveUserId() {
    if (localStorage.getItem('hf_god_mode') === 'true' && localStorage.getItem('hf_admin_target_user')) {
        return localStorage.getItem('hf_admin_target_user');
    }
    if (window.myProfileInfo && window.myProfileInfo.id && window.myProfileInfo.id !== 'guest') {
        return String(window.myProfileInfo.id);
    }
    if (typeof firebase !== 'undefined' && firebase.auth && firebase.auth().currentUser) {
        return String(firebase.auth().currentUser.uid);
    }
    const stored = localStorage.getItem('hf_active_user');
    return stored ? String(stored) : '';
}

function updateVoiceSelfUI(profile) {
    if (!profile) return;
    const myVoicePhoto = document.getElementById('voice-me-photo');
    const myVoiceFlag = document.getElementById('voice-me-flag');
    const myVoiceName = document.getElementById('voice-me-name');
    if (myVoicePhoto && profile.photo) myVoicePhoto.src = profile.photo;
    if (myVoiceFlag && profile.flag) myVoiceFlag.innerText = profile.flag;
    if (myVoiceName) myVoiceName.innerText = window.myUsername || (profile.name || 'User').split(' ')[0];
}

// --- МОЙ ПРОФИЛЬ (Редактирование / Регистрация) ---
window.openMyProfile = function () {
    if (window.closeDropdown) window.closeDropdown();
    const p = window.myProfileInfo || {};
    const isFirstReg = window.isGuest || !p.flagCode || p.flagCode === 'un' || !p.name || p.name === 'User';

    const titleEl = document.getElementById('profile-modal-title');
    const subEl = document.getElementById('profile-modal-subtitle');
    if (titleEl) titleEl.setAttribute('data-profile-i18n', isFirstReg ? 'reg_title' : 'edit_title');
    if (subEl) subEl.setAttribute('data-profile-i18n', isFirstReg ? 'reg_subtitle' : 'edit_subtitle');

    const prevPhoto = document.getElementById('edit-preview-photo');
    if (prevPhoto) prevPhoto.src = p.photo || 'https://ui-avatars.com/api/?name=U&background=00a884&color=fff';

    const nameEl = document.getElementById('edit-name');
    if (nameEl) nameEl.value = (p.name && p.name !== 'User') ? p.name : '';

    const phoneEl = document.getElementById('edit-phone');
    if (phoneEl) phoneEl.value = p.phone || '';

    const emailEl = document.getElementById('edit-email');
    if (emailEl) emailEl.value = p.email || '';

    const langsInput = document.getElementById('edit-profile-langs');
    if (langsInput) langsInput.value = p.profileLangs || '';

    const bioInput = document.getElementById('edit-profile-bio');
    if (bioInput) bioInput.value = p.profileBio || '';

    const countrySel = document.getElementById('edit-country-select');
    const flagIcon = document.getElementById('edit-flag-icon');

    let initialFlagCode = (p.flagCode && p.flagCode !== 'un') ? p.flagCode : 'un';

    // Для нового пользователя сразу подставляем страну по IP (если уже определена)
    if (initialFlagCode === 'un') {
        const geo = (typeof window.getDetectedGeo === 'function') ? window.getDetectedGeo() : window.HF_IP_GEO;
        if (geo && geo.profileCode && geo.profileCode !== 'un' && window.countryData[geo.profileCode]) {
            initialFlagCode = geo.profileCode;
            if (phoneEl && isJustCountryPrefix(phoneEl.value)) {
                phoneEl.value = window.countryData[initialFlagCode].phone + ' ';
            }
        }
    }

    if (countrySel) {
        const hasOpt = Array.from(countrySel.options).some(o => o.value === initialFlagCode);
        countrySel.value = hasOpt ? initialFlagCode : 'un';
    }
    if (flagIcon) {
        flagIcon.src = `https://flagcdn.com/w40/${(countrySel && countrySel.value) || 'un'}.png`;
    }

    const formLang = getLangByCountryCode((countrySel && countrySel.value) || initialFlagCode);
    window.applyProfileFormTranslations(formLang);

    // Если страна по IP ещё не успела загрузиться — подхватим асинхронно, пока пользователь не выбрал сам
    if (initialFlagCode === 'un' && typeof window.detectGeoByIP === 'function') {
        window.detectGeoByIP().then((geo) => {
            const sel = document.getElementById('edit-country-select');
            const modal = document.getElementById('edit-profile-modal');
            if (!geo || !sel || !modal || !modal.classList.contains('active')) return;
            if (sel.value !== 'un') return;
            if (geo.profileCode && geo.profileCode !== 'un' && window.countryData[geo.profileCode]) {
                sel.value = geo.profileCode;
                window.handleCountryChange(sel);
            } else if (geo.lang) {
                window.applyProfileFormTranslations(geo.lang);
            }
        });
    }

    document.getElementById('edit-profile-modal')?.classList.add('active');
};

window.closeProfileModal = function () {
    const dict = getProfileDict(window._hfProfileFormLang);
    if (!window.myProfileInfo || !window.myProfileInfo.name || window.myProfileInfo.name === 'User' || window.myProfileInfo.name.trim() === '') {
        alert(dict.err_name);
        document.getElementById('edit-name')?.focus();
        return;
    }
    if (!window.myProfileInfo.flagCode || window.myProfileInfo.flagCode === 'un') {
        alert(dict.err_flag);
        document.getElementById('edit-country-select')?.focus();
        return;
    }
    document.getElementById('edit-profile-modal')?.classList.remove('active');
};

window.handleFileUpload = function (event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        const img = document.getElementById('edit-preview-photo');
        if (img) img.src = e.target.result;
    };
    reader.readAsDataURL(file);
};

// --- МГНОВЕННЫЙ ПЕРЕВОД ФОРМЫ ПО ВЫБРАННОМУ ФЛАГУ ДО СОХРАНЕНИЯ ---
window.handleCountryChange = function (sel) {
    if (!sel) return;
    const flagCode = sel.value || 'un';
    const flagImg = document.getElementById('edit-flag-icon');
    if (flagImg) flagImg.src = `https://flagcdn.com/w40/${flagCode}.png`;

    const cData = window.countryData && window.countryData[flagCode];
    if (cData) {
        const phoneInput = document.getElementById('edit-phone');
        if (phoneInput && isJustCountryPrefix(phoneInput.value)) {
            phoneInput.value = cData.phone + ' ';
        }
        const opt = sel.options[sel.selectedIndex];
        const targetLang = (opt && opt.getAttribute('data-lang')) || cData.lang || 'en';
        window.applyProfileFormTranslations(targetLang);
    }
};

window.saveProfileData = function () {
    try {
        const dict = getProfileDict(window._hfProfileFormLang);
        const btn = document.querySelector('#edit-profile-modal .btn-primary') || document.querySelector('#edit-profile-modal button');
        const originalHtml = btn ? btn.innerHTML : `<span data-profile-i18n="reg_save">${dict.reg_save || 'Save Profile'}</span>`;
        if (btn) btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${dict.saving}`;

        const nameEl = document.getElementById('edit-name');
        const phoneEl = document.getElementById('edit-phone');
        const emailEl = document.getElementById('edit-email');
        const langsEl = document.getElementById('edit-profile-langs');
        const bioEl = document.getElementById('edit-profile-bio');
        const photoEl = document.getElementById('edit-preview-photo');

        const nameVal = nameEl && nameEl.value ? nameEl.value.trim() : '';
        let phoneVal = phoneEl && phoneEl.value ? phoneEl.value.trim() : '';

        if (!nameVal || nameVal === 'User') {
            alert(dict.err_name);
            if (btn) btn.innerHTML = originalHtml;
            nameEl?.focus();
            return;
        }

        const countrySel = document.getElementById('edit-country-select');
        let flagCode = 'un';
        let countryName = 'Global';
        let flagEmoji = '🌐';

        if (countrySel && countrySel.selectedIndex >= 0) {
            const opt = countrySel.options[countrySel.selectedIndex];
            flagCode = countrySel.value || 'un';
            const cData = window.countryData[flagCode];
            countryName = opt.getAttribute('data-name') || (cData && cData.name) || 'Global';
            flagEmoji = opt.getAttribute('data-emoji') || (cData && cData.emoji) || '🌐';
        }

        if (!flagCode || flagCode === 'un') {
            alert(dict.err_flag);
            if (btn) btn.innerHTML = originalHtml;
            countrySel?.focus();
            return;
        }

        const countryPrefix = (window.countryData[flagCode] && window.countryData[flagCode].phone)
            ? window.countryData[flagCode].phone.trim()
            : '';
        if (!phoneVal || phoneVal === '+' || (countryPrefix && phoneVal === countryPrefix)) {
            phoneVal = '';
        }

        const userId = getActiveUserId() || ('user_' + Date.now());
        const smartLangCode = (window.countryData[flagCode] && window.countryData[flagCode].lang)
            ? window.countryData[flagCode].lang
            : (window.appLang || 'en');

        const updatedP = {
            id: userId,
            name: nameVal,
            photo: photoEl ? (photoEl.src || '') : '',
            flagCode: flagCode,
            phone: phoneVal,
            email: emailEl ? (emailEl.value.trim() || '') : '',
            profileLangs: langsEl ? (langsEl.value.trim() || '') : '',
            profileBio: bioEl ? (bioEl.value.trim() || '') : '',
            country: countryName,
            flag: flagEmoji,
            langCode: smartLangCode
        };

        window.myProfileInfo = Object.assign(window.myProfileInfo || {}, updatedP);
        window.myUsername = nameVal.split(' ')[0];
        window.isGuest = false;

        // Удаляем себя из participants, если вдруг попали туда до завершения входа
        window.participants = (window.participants || []).filter(p => p && String(p.id) !== String(userId));

        localStorage.setItem('hf_active_user', userId);
        localStorage.setItem('hf_personal_lang', 'auto');
        if (window.autoSetMicLang) window.autoSetMicLang();
        try { localStorage.setItem('hf_custom_' + userId, JSON.stringify(window.myProfileInfo)); } catch (e) {}

        const databaseRef = (typeof db !== 'undefined') ? db : firebase.database();
        databaseRef.ref('users/' + userId).update(updatedP).then(() => {
            const savedDict = getProfileDict(smartLangCode);
            if (btn) btn.innerHTML = `<span data-profile-i18n="reg_save">${savedDict.reg_save || 'Save Profile'}</span>`;

            window.applyProfileFormTranslations(smartLangCode);
            if (window.applyTranslations) window.applyTranslations();

            document.getElementById('edit-profile-modal')?.classList.remove('active');
            if (window.showToast) window.showToast(savedDict.saved_title, savedDict.saved_desc, updatedP.photo, '');

            updateVoiceSelfUI(updatedP);

            if (window.renderSidebar) window.renderSidebar();
            if (window.initConference) window.initConference();
            if (window.renderProfessionList) window.renderProfessionList();
            if (typeof window.initSignalListener === 'function' && !window.signalListenerActive) {
                window.initSignalListener();
                window.signalListenerActive = true;
            }
        }).catch(err => {
            if (btn) btn.innerHTML = originalHtml;
            alert('Firebase Error: ' + err.message);
        });
    } catch (e) {
        console.error(e);
        alert('JS Error: ' + e.message);
    }
};

// ==========================================
// РЕДАКТИРОВАНИЕ CV
// ==========================================
window.handleCVCountryChange = function (sel) {
    if (!sel) return;
    const flagCode = sel.value || 'un';
    const flagImg = document.getElementById('cv-edit-flag-icon');
    if (flagImg) flagImg.src = `https://flagcdn.com/w40/${flagCode}.png`;

    if (window.countryData && window.countryData[flagCode]) {
        const phoneInput = document.getElementById('cv-edit-phone');
        if (phoneInput && isJustCountryPrefix(phoneInput.value)) {
            phoneInput.value = window.countryData[flagCode].phone + ' ';
        }
    }
};

window.openEditCV = function () {
    if (window.closeDropdown) window.closeDropdown();
    const cvSelect = document.getElementById('cv-edit-country-select');
    const mainSelect = document.getElementById('edit-country-select');

    if (cvSelect && mainSelect && cvSelect.options.length <= 1) {
        cvSelect.innerHTML = mainSelect.innerHTML;
    }

    let p = window.myProfileInfo || {};
    try {
        const storedData = localStorage.getItem('hf_custom_' + p.id);
        if (storedData) p = { ...p, ...JSON.parse(storedData) };
    } catch (e) {}

    const safeSet = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };

    safeSet('cv-edit-prof', p.cvProfession);
    safeSet('cv-edit-langs', p.cvLanguages);
    safeSet('cv-edit-skills', p.cvSkills);
    safeSet('cv-edit-exp', p.cvExperience);
    safeSet('cv-edit-edu', p.cvEducation);
    safeSet('cv-edit-bio', p.cvDesc);
    safeSet('cv-edit-phone', p.cvPhone);
    safeSet('cv-edit-email', p.cvEmail);

    if (cvSelect) {
        cvSelect.value = p.cvCountryCode || 'un';
        window.handleCVCountryChange(cvSelect);
    }

    if (window.applyTranslations) window.applyTranslations();
    document.getElementById('edit-cv-modal')?.classList.add('active');
};

window.closeEditCV = function () {
    document.getElementById('edit-cv-modal')?.classList.remove('active');
};

window.saveCVData = function () {
    try {
        const dict = getProfileDict(window.appLang);
        const sel = document.getElementById('cv-edit-country-select');
        const selectedOpt = sel && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex] : null;
        const safeVal = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };

        const cvData = {
            cvProfession: safeVal('cv-edit-prof'),
            cvLanguages: safeVal('cv-edit-langs'),
            cvSkills: safeVal('cv-edit-skills'),
            cvExperience: safeVal('cv-edit-exp'),
            cvEducation: safeVal('cv-edit-edu'),
            cvDesc: safeVal('cv-edit-bio'),
            cvPhone: safeVal('cv-edit-phone'),
            cvEmail: safeVal('cv-edit-email'),
            cvCountryCode: sel ? sel.value : 'un',
            cvCountryName: selectedOpt ? (selectedOpt.getAttribute('data-name') || 'Global') : 'Global'
        };

        const btn = document.querySelector('#edit-cv-modal .btn-primary');
        const originalText = btn ? btn.innerHTML : `<span data-i18n="save_cv">${dict.save_cv || 'Save CV'}</span>`;
        if (btn) btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${dict.saving}`;

        const userId = getActiveUserId();
        window.myProfileInfo = Object.assign(window.myProfileInfo || {}, cvData);
        if (userId) {
            try { localStorage.setItem('hf_custom_' + userId, JSON.stringify(window.myProfileInfo)); } catch (e) {}
        }

        const databaseRef = (typeof db !== 'undefined') ? db : firebase.database();
        databaseRef.ref('users/' + (userId || window.myProfileInfo.id)).update(cvData).then(() => {
            if (btn) btn.innerHTML = '<span data-i18n="save_cv">Save CV</span>';
            window.closeEditCV();
            if (window.renderProfessionList) window.renderProfessionList();
            if (window.showToast) window.showToast(dict.cv_saved_title, dict.cv_saved_desc, '', '');
            if (window.applyTranslations) window.applyTranslations();
        }).catch(err => {
            if (btn) btn.innerHTML = originalText;
            alert('Firebase Error: ' + err.message);
        });
    } catch (err) {
        alert('Error: ' + err.message);
    }
};

// ==========================================
// МОДАЛЬНОЕ ОКНО ПРИ КЛИКЕ НА АВАТАР ПОЛЬЗОВАТЕЛЯ (5 РАБОЧИХ КНОПОК)
// ==========================================
window.closeAvatarModal = function () {
    document.getElementById('avatar-modal')?.classList.remove('active');
};

window.openAvatarModal = function (id, fromSidebar = false) {
    if (window.closeDropdown) window.closeDropdown();

    if (id === 'me' || (window.myProfileInfo && String(id) === String(window.myProfileInfo.id))) {
        if (window.openPersonalLangModal) window.openPersonalLangModal();
        return;
    }

    if (!fromSidebar && window.currentRoomId && window.currentRoomId !== 'global') {
        return;
    }

    let p = (window.participants || []).find(part => part && String(part.id) === String(id));
    if (!p) {
        p = {
            id: id,
            name: 'User',
            photo: 'https://ui-avatars.com/api/?name=U&background=202c33&color=fff',
            flag: '🌐',
            flagCode: 'un',
            profession: 'Guest',
            phone: ''
        };
    }

    const dict = getProfileDict(window.appLang);

    if (id !== 'ai') {
        const targetLangs = p.profileLangs || p.langCode || 'Auto';
        const targetEmail = p.email ? `✉️ ${p.email}<br>` : '';
        const targetPhone = p.phone || '';
        const cData = (window.countryData && window.countryData[p.flagCode || 'un']) || window.countryData.un;
        const popLabel = dict.pop_label || 'Pop';
        const translatedSeas = dict['seas_' + (p.flagCode || 'un')] || cData.seas;
        const translatedDesc = dict['desc_' + (p.flagCode || 'un')] || cData.desc;
        const extraInfo = `<span class="text-[#8696a0] text-[0.65rem] block mt-1 border-t border-[#2a3942] pt-1">👥 ${popLabel}: ${cData.pop} | 🌊 ${translatedSeas}<br><i>${translatedDesc}</i></span>`;
        const infoHtml = `<b class="text-[#00a884] uppercase tracking-wider">${p.flag || '🌐'} ${p.country || 'Global'}</b><br><span class="text-[#e9edef] text-[0.7rem] block mt-1 leading-relaxed">${targetEmail}🗣️ ${targetLangs}</span>${extraInfo}`;

        if (window.showToast) window.showToast((p.name || 'User').split(' ')[0], infoHtml, p.photo, targetPhone);
    }

    const modalImg = document.getElementById('modal-img');
    if (modalImg) modalImg.src = p.flag === '🤖' ? 'https://ui-avatars.com/api/?name=AI&background=6b21a8&color=fff' : (p.photo || 'https://ui-avatars.com/api/?name=U');

    const modalName = document.getElementById('modal-name');
    if (modalName) modalName.innerText = (p.name || 'User').split(' ')[0];

    let idSpan = document.getElementById('modal-id');
    if (!idSpan && modalName && modalName.parentNode) {
        idSpan = document.createElement('span');
        idSpan.id = 'modal-id';
        idSpan.className = 'text-xs text-[#8696a0] font-mono mb-1 mt-1 block';
        modalName.parentNode.insertBefore(idSpan, modalName.nextSibling);
    }
    if (idSpan) idSpan.innerText = 'ID: ' + p.id;

    const modalProf = document.getElementById('modal-prof');
    if (modalProf) modalProf.innerText = p.cvProfession || p.profession || 'User';

    const modalDesc = document.getElementById('modal-desc');
    if (modalDesc) modalDesc.innerHTML = '';

    const actionButtons = document.getElementById('modal-action-buttons');
    if (actionButtons) {
        if (id === 'ai') {
            actionButtons.style.display = 'none';
        } else {
            const t_chat = dict.btn_private_chat || 'Private Chat';
            const t_voice = dict.btn_voice_msg || 'Video Call';
            const t_audio = dict.btn_app_audio || 'App Audio';
            const t_video = dict.btn_app_video || 'Conference';
            const t_phone = dict.btn_phone_call || 'Phone Call';
            const cleanPhone = (p.phone || '').replace(/\s+/g, '');
            const safeNoPhone = (dict.no_phone || 'No phone number').replace(/'/g, "\\'");

            actionButtons.innerHTML = `
                <div class="grid grid-cols-2 gap-2 w-full mt-1">
                    <button onclick="window.closeAvatarModal(); window.currentIndex = null; window.switchTab(0); window.switchChatRoom('${p.id}');" class="py-2.5 rounded-xl bg-[#202c33] border border-[#2a3942] text-white font-bold hover:border-[#00a884] text-[0.7rem] transition flex flex-col items-center justify-center gap-1.5 active:scale-95 shadow-sm">
                        <i class="fa-solid fa-lock text-[#00a884] text-lg"></i> ${t_chat}
                    </button>

                    <button onclick="window.closeAvatarModal(); if(window.makeCallFromContact) window.makeCallFromContact('${p.id}', 'video');" class="py-2.5 rounded-xl bg-[#202c33] border border-[#2a3942] text-white font-bold hover:border-blue-400 text-[0.7rem] transition flex flex-col items-center justify-center gap-1.5 active:scale-95 shadow-sm">
                        <i class="fa-solid fa-video text-blue-400 text-lg"></i> ${t_voice}
                    </button>

                    <button onclick="window.closeAvatarModal(); window.switchChatRoom('${p.id}'); if(window.makeCallFromContact) window.makeCallFromContact('${p.id}', 'voice');" class="py-2.5 rounded-xl bg-[#202c33] border border-[#2a3942] text-white font-bold hover:border-[#a29bfe] text-[0.7rem] transition flex flex-col items-center justify-center gap-1.5 active:scale-95 shadow-sm">
                        <i class="fa-solid fa-headset text-[#a29bfe] text-lg"></i> ${t_audio}
                    </button>

                    <button onclick="window.closeAvatarModal(); window.currentTargetUser = (window.participants||[]).find(x=>x&&String(x.id)==='${p.id}'); if(window.openGroupInviteModal) window.openGroupInviteModal();" class="py-2.5 rounded-xl bg-[#202c33] border border-[#2a3942] text-white font-bold hover:border-pink-400 text-[0.7rem] transition flex flex-col items-center justify-center gap-1.5 active:scale-95 shadow-sm">
                        <i class="fa-solid fa-users text-pink-400 text-lg"></i> ${t_video}
                    </button>

                    <button onclick="window.closeAvatarModal(); if('${cleanPhone}') window.location.href='tel:${cleanPhone}'; else alert('${safeNoPhone}');" class="col-span-2 py-2.5 rounded-xl bg-[#202c33] border border-[#2a3942] text-white font-bold hover:border-green-400 text-[0.7rem] transition flex flex-col items-center justify-center gap-1.5 active:scale-95 shadow-sm">
                        <i class="fa-solid fa-mobile-screen text-green-400 text-lg"></i> ${t_phone}
                    </button>
                </div>`;
            actionButtons.style.display = 'block';
        }
    }

    document.getElementById('avatar-modal')?.classList.add('active');
};

// --- ПРОСМОТР CV (В единой теме приложения, без поломки на светлой системной теме телефона) ---
window.closeViewCVModal = function () {
    document.getElementById('view-cv-modal')?.classList.remove('active');
};

window.openViewCVModal = function (id) {
    if (window.closeDropdown) window.closeDropdown();
    const p = id === 'me'
        ? window.myProfileInfo
        : (window.participants || []).find(part => part && String(part.id) === String(id));
    if (!p) return;

    const dict = getProfileDict(window.appLang);
    const defaultPhoto = p.flag === '🤖'
        ? 'https://ui-avatars.com/api/?name=AI&background=6b21a8&color=fff'
        : 'https://ui-avatars.com/api/?name=U&background=202c33&color=fff';

    const photoEl = document.getElementById('cv-view-img');
    if (photoEl) photoEl.src = p.photo || defaultPhoto;

    const nameEl = document.getElementById('cv-view-name');
    const profEl = document.getElementById('cv-view-prof');

    if (nameEl && profEl) {
        const parent = nameEl.parentNode;
        let wrapper = document.getElementById('cv-header-main-box');

        if (!wrapper) {
            wrapper = document.createElement('div');
            wrapper.id = 'cv-header-main-box';
            wrapper.className = 'flex flex-col gap-1.5 w-full overflow-hidden';
            parent.insertBefore(wrapper, nameEl);

            const row1 = document.createElement('div');
            row1.className = 'flex items-center gap-3 flex-nowrap w-full';
            row1.appendChild(nameEl);
            row1.appendChild(profEl);
            wrapper.appendChild(row1);
        }

        nameEl.innerText = (p.name || 'User').split(' ')[0];
        nameEl.className = 'text-white font-bold text-lg whitespace-nowrap shrink-0';

        profEl.innerText = p.cvProfession || p.profession || '—';
        profEl.className = 'text-[#8696a0] text-xs font-medium truncate italic opacity-90';
    }

    const displayPhone = p.cvPhone || p.phone || '—';
    const displayEmail = p.cvEmail || p.email || '—';
    const displayLoc = p.cvCountryName || p.country || 'Global';
    const displayFlag = p.cvCountryCode || p.flagCode || 'un';

    const oldLoc = document.getElementById('cv-dynamic-loc');
    if (oldLoc) oldLoc.remove();

    const mainWrapper = document.getElementById('cv-header-main-box');
    if (mainWrapper) {
        const locHtml = document.createElement('div');
        locHtml.id = 'cv-dynamic-loc';
        locHtml.className = 'flex items-center gap-1.5 bg-[#202c33] border border-[#2a3942] rounded-full px-2.5 py-0.5 w-max shadow-sm mt-0.5';
        locHtml.innerHTML = `<i class="fa-solid fa-location-dot text-red-400 text-[0.6rem]"></i><img src="https://flagcdn.com/w20/${displayFlag}.png" class="w-3.5 rounded-sm object-cover"><span class="text-[#e9edef] text-[0.65rem] font-bold">${displayLoc}</span>`;
        mainWrapper.appendChild(locHtml);
    }

    const phoneAction = (id !== 'me' && displayPhone !== '—')
        ? `<span class="text-[#00a884] text-[0.75rem] font-mono font-bold truncate cursor-pointer hover:underline" onclick="window.closeViewCVModal(); window.currentTargetUser = (window.participants||[]).find(x=>x&&String(x.id)==='${p.id}'); if(document.getElementById('phone-choice-modal')) document.getElementById('phone-choice-modal').classList.add('active');"><i class="fa-solid fa-phone-volume mr-1"></i>${displayPhone}</span>`
        : `<span class="text-white text-[0.75rem] font-mono truncate">${displayPhone}</span>`;

    let cvContent = `
    <div class="grid grid-cols-2 gap-3 mb-3 mt-2">
        <div class="bg-[#202c33] p-3 rounded-2xl border border-[#2a3942] flex flex-col overflow-hidden shadow-sm shrink-0">
            <div class="flex items-center gap-2 mb-1.5">
                <div class="w-6 h-6 rounded-full bg-[#111b21] flex items-center justify-center shrink-0 border border-[#2a3942]"><i class="fa-solid fa-phone text-[#00a884] text-[0.6rem]"></i></div>
                <span class="text-[0.6rem] text-[#8696a0] uppercase font-bold truncate" data-i18n="business_phone">Business Phone</span>
            </div>
            ${phoneAction}
        </div>
        <div class="bg-[#202c33] p-3 rounded-2xl border border-[#2a3942] flex flex-col justify-center overflow-hidden shadow-sm shrink-0">
            <span class="text-[0.65rem] text-[#8696a0] uppercase font-bold mb-1 block" data-i18n="languages_spoken">Languages</span>
            <span class="text-white text-sm font-bold whitespace-nowrap block truncate">${p.cvLanguages || p.profileLangs || '—'}</span>
        </div>
    </div>
    <div class="bg-[#202c33] p-3 rounded-2xl border border-[#2a3942] mb-3 h-auto shrink-0">
        <div class="flex items-center gap-2 mb-1.5">
            <div class="w-6 h-6 rounded-full bg-[#111b21] flex items-center justify-center shrink-0 border border-[#2a3942]"><i class="fa-solid fa-envelope text-blue-400 text-[0.6rem]"></i></div>
            <span class="text-[0.6rem] text-[#8696a0] uppercase font-bold truncate" data-i18n="business_email">Business Email</span>
        </div>
        <span class="block text-white text-[0.8rem] break-all whitespace-pre-wrap mt-1">${displayEmail}</span>
    </div>`;

    if (p.cvSkills) cvContent += `<div class="bg-[#202c33] p-3 rounded-2xl border border-[#2a3942] mb-3 overflow-hidden shrink-0"><span class="text-[0.65rem] text-[#8696a0] uppercase font-bold mb-1 block" data-i18n="core_skills">Core Skills</span><span class="text-white text-sm font-bold truncate">${p.cvSkills}</span></div>`;
    if (p.cvExperience) cvContent += `<div class="bg-[#202c33] p-4 rounded-2xl border border-[#2a3942] mb-3 shrink-0"><span class="text-[#00a884] text-[0.7rem] font-bold uppercase block mb-1" data-i18n="work_exp">Work Experience</span><p class="text-[0.8rem] text-[#e9edef] whitespace-pre-wrap">${p.cvExperience}</p></div>`;
    if (p.cvEducation) cvContent += `<div class="bg-[#202c33] p-4 rounded-2xl border border-[#2a3942] mb-3 shrink-0"><span class="text-[#00a884] text-[0.7rem] font-bold uppercase block mb-2" data-i18n="education">Education</span><p class="leading-relaxed text-[0.85rem] text-[#e9edef] whitespace-pre-wrap">${p.cvEducation}</p></div>`;
    if (p.cvDesc) cvContent += `<div class="bg-[#202c33] p-4 rounded-2xl border border-[#2a3942] mb-3 shrink-0"><span class="text-[#a29bfe] text-[0.7rem] font-bold uppercase block mb-2" data-i18n="about_cv">About Me (CV)</span><p class="leading-relaxed text-[0.85rem] text-[#e9edef] whitespace-pre-wrap">${p.cvDesc}</p></div>`;

    if (!p.cvLanguages && !p.cvSkills && !p.cvExperience && !p.cvEducation && !p.cvDesc && !p.cvPhone && !p.cvEmail) {
        cvContent = `<p class="text-center text-[#8696a0] mt-4 text-sm" data-i18n="cv_empty">This user hasn't filled out their CV yet.</p>`;
    }

    const contentBox = document.getElementById('cv-view-content');
    if (contentBox) {
        contentBox.innerHTML = cvContent;
        contentBox.style.overflowY = 'auto';
    }

    const actionButtons = document.getElementById('cv-action-buttons');
    if (actionButtons) {
        if (id === 'me') {
            actionButtons.innerHTML = `
            <button onclick="window.closeViewCVModal(); window.openEditCV();"
                    class="w-full py-3.5 rounded-2xl bg-[#a29bfe] text-[#111b21] font-bold text-[0.85rem] flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition mt-2">
                <i class="fa-solid fa-file-signature text-lg"></i> <span data-i18n="edit_my_cv">Edit My CV</span>
            </button>`;
        } else {
            const safeNoPhone = (dict.no_biz_phone || 'No business phone').replace(/'/g, "\\'");
            const safeNoEmail = (dict.no_biz_email || 'No business email').replace(/'/g, "\\'");
            const smsAction = displayPhone !== '—'
                ? `window.location.href='sms:${displayPhone.replace(/\s+/g, '')}'`
                : `if(window.showToast) window.showToast('Error', '${safeNoPhone}', '', '');`;
            const mailAction = displayEmail !== '—'
                ? `if(window.openDirectEmail) window.openDirectEmail('${displayEmail}'); else window.location.href='mailto:${displayEmail}';`
                : `if(window.showToast) window.showToast('Error', '${safeNoEmail}', '', '');`;

            actionButtons.innerHTML = `
            <div class="flex w-full gap-3 mt-4">
                <button onclick="window.closeViewCVModal(); window.switchTab(0); window.switchChatRoom('${p.id}');"
                        class="flex-1 py-3.5 rounded-2xl bg-[#00a884] text-[#111b21] font-bold text-[0.7rem] flex flex-col items-center justify-center gap-1.5 shadow-md active:scale-95 transition">
                    <i class="fa-solid fa-comment text-xl"></i> <span data-i18n="chat">CHAT</span>
                </button>
                <button onclick="window.closeViewCVModal(); ${smsAction}"
                        class="flex-1 py-3.5 rounded-2xl bg-[#202c33] border border-[#2a3942] text-white font-bold text-[0.7rem] flex flex-col items-center justify-center gap-1.5 shadow-md active:scale-95 transition">
                    <i class="fa-solid fa-comment-sms text-[#34b7f1] text-xl"></i> <span>SMS</span>
                </button>
                <button onclick="window.closeViewCVModal(); ${mailAction}"
                        class="flex-1 py-3.5 rounded-2xl bg-[#202c33] border border-[#2a3942] text-white font-bold text-[0.7rem] flex flex-col items-center justify-center gap-1.5 shadow-md active:scale-95 transition">
                    <i class="fa-solid fa-envelope text-[#ea4335] text-xl"></i> <span>EMAIL</span>
                </button>
            </div>`;
        }
    }

    if (window.applyTranslations) window.applyTranslations();
    document.getElementById('view-cv-modal')?.classList.add('active');
};

// --- ОТРИСОВКА ВКЛАДКИ "GLOBAL TALENTS" (СТРОГО БЕЗ ДУБЛЕЙ САМОГО СЕБЯ И ФЕЙКОВ) ---
window.renderProfessionList = function () {
    const profContainer = document.getElementById('profession-list');
    if (!profContainer) return;

    const myId = getActiveUserId();
    const myProfile = Object.assign({}, window.myProfileInfo || { id: myId || 'guest' });
    if (myId) myProfile.id = myId;

    const fakeIds = ['klaus', 'marinella'];
    const seen = new Set();
    const validUsers = [];

    if (myProfile.id && myProfile.id !== 'guest') {
        seen.add(String(myProfile.id));
        validUsers.push(myProfile);
    }

    (window.participants || []).forEach(p => {
        if (!p || !p.id) return;
        const pid = String(p.id);
        if (pid === 'ai' || pid === 'unknown' || pid.startsWith('guest')) return;
        if (p.isDeleted === true || fakeIds.includes(pid.toLowerCase())) return;
        if (seen.has(pid)) return;
        seen.add(pid);
        validUsers.push(p);
    });

    const dict = getProfileDict(window.appLang);
    let cardsHTML = '<div class="grid grid-cols-2 gap-3">';

    validUsers.forEach((p) => {
        const isMe = myId && String(p.id) === String(myId);
        const avatarClick = isMe ? "window.openAvatarModal('me')" : `window.openAvatarModal('${p.id}', true)`;
        const cvClick = isMe ? "window.openViewCVModal('me')" : `window.openViewCVModal('${p.id}')`;
        const btnText = isMe ? (dict.edit_my_cv || 'Edit My CV') : (dict.view_cv || 'View CV');
        const nameTxt = (p.name || 'User').split(' ')[0];
        const borderColor = isMe ? 'border-[#00a884] shadow-[0_0_10px_rgba(0,168,132,0.2)]' : 'border-[#2a3942]';
        const displayProf = p.cvProfession || p.profession || 'User';

        cardsHTML += `
        <div class="bg-[#111b21] p-4 rounded-3xl border ${borderColor} flex flex-col items-center shadow-md relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00a884] to-[#005c4b]"></div>
            <img src="${p.photo || 'https://ui-avatars.com/api/?name=U'}" class="w-16 h-16 rounded-full border-2 border-[#00a884] mb-2 object-cover mt-2 cursor-pointer shadow-sm" onclick="${avatarClick}">
            <h3 class="text-white font-bold text-sm text-center mb-0.5">${nameTxt}</h3>
            <p class="text-[#8696a0] text-xs text-center mb-3 flex items-center justify-center gap-1"><img src="https://flagcdn.com/w20/${p.flagCode || 'un'}.png" class="w-3.5 rounded-sm"> <span class="truncate max-w-[90px]">${displayProf}</span></p>
            <button onclick="${cvClick}" class="w-full mt-auto bg-[#202c33] text-[#00a884] py-2 rounded-xl text-xs font-bold border border-[#2a3942] hover:bg-[#00a884] hover:text-[#111b21] transition shadow-sm">${btnText}</button>
        </div>`;
    });

    profContainer.innerHTML = cardsHTML + '</div>';
};

// --- ЕДИНЫЙ СЛУШАТЕЛЬ ПОЛЬЗОВАТЕЛЕЙ FIREBASE (ИСКЛЮЧАЕТ ДУБЛЬ В CV И ГОНКИ) ---
(function startUnifiedUsersSync() {
    let connected = false;

    function connectUsersListener() {
        if (connected) return;
        const databaseRef = (typeof db !== 'undefined')
            ? db
            : (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length ? firebase.database() : null);

        if (!databaseRef) {
            setTimeout(connectUsersListener, 300);
            return;
        }
        connected = true;

        const fakeIds = ['klaus', 'marinella'];

        databaseRef.ref('users').on('value', (snapshot) => {
            const dbUsers = snapshot.val() || {};
            const activeId = getActiveUserId();

            if (activeId && dbUsers[activeId]) {
                if (dbUsers[activeId].isDeleted === true) {
                    if (typeof window.signOutGoogle === 'function') window.signOutGoogle();
                    return;
                }
                window.myProfileInfo = Object.assign({}, window.myProfileInfo || {}, dbUsers[activeId], { id: activeId });
                window.myUsername = window.myProfileInfo.name ? window.myProfileInfo.name.split(' ')[0] : 'User';
                try { localStorage.setItem('hf_custom_' + activeId, JSON.stringify(window.myProfileInfo)); } catch (e) {}
                updateVoiceSelfUI(window.myProfileInfo);
            }

            const realUsers = [];
            Object.entries(dbUsers).forEach(([key, u]) => {
                if (!u || typeof u !== 'object') return;
                const uid = String(u.id || key);
                if (uid === 'ai' || uid.startsWith('guest') || u.isDeleted === true) return;
                if (fakeIds.includes(uid.toLowerCase())) return;
                if (activeId && uid === String(activeId)) return;
                realUsers.push(Object.assign({}, u, { id: uid }));
            });

            window.participants = [window.aiBot, ...realUsers];

            if (typeof window.renderSidebar === 'function') window.renderSidebar();
            if (typeof window.renderProfessionList === 'function') window.renderProfessionList();
            if (typeof window.initConference === 'function' && document.getElementById('conference-grid')) {
                window.initConference();
            }
            if (!window.isGuest && activeId && typeof window.initSignalListener === 'function' && !window.signalListenerActive) {
                window.initSignalListener();
                window.signalListenerActive = true;
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', connectUsersListener);
    } else {
        connectUsersListener();
    }
})();
