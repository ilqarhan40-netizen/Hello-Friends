// ==========================================
// MODULE: CREATOR CARD (Isolated World)
// 13 Languages: az, en, ru, tr, de, kk, ar, it, es, fr, pt, ja, zh
// ==========================================
(function () {
    const CREATOR_AVATAR = 'ilgar.jpg';
    const CREATOR_FALLBACK = 'https://ui-avatars.com/api/?name=Ilgar&background=00faad&color=fff';
    const CREATOR_NAME = 'Ilgar Huseynov';
    const CREATOR_DOB = '03.01.1975';

    const DICT = {
        az: {
            role: 'Yaradıcı • Hello Friends',
            dobLabel: 'DOĞUM TARİXİ',
            country: 'Azərbaycan',
            city: 'Bakı şəhəri',
            bio: 'Dünyanın hər yerindən insanların dil baryeri olmadan sərbəst ünsiyyət qura bildiyi ağıllı canlı ünsiyyət ekosistemi.',
            close: 'Bağla'
        },
        en: {
            role: 'Creator • Hello Friends',
            dobLabel: 'DATE OF BIRTH',
            country: 'Azerbaijan',
            city: 'Baku City',
            bio: 'A smart ecosystem for live communication where people worldwide connect freely without language barriers.',
            close: 'Close'
        },
        ru: {
            role: 'Создатель • Hello Friends',
            dobLabel: 'ДАТА РОЖДЕНИЯ',
            country: 'Азербайджан',
            city: 'г. Баку',
            bio: 'Умная экосистема для живого общения, в которой люди по всему миру общаются свободно и без языковых барьеров.',
            close: 'Закрыть'
        },
        tr: {
            role: 'Kurucu • Hello Friends',
            dobLabel: 'DOĞUM TARİHİ',
            country: 'Azerbaycan',
            city: 'Bakü Şehri',
            bio: 'Dünya çapında insanların dil engeli olmadan özgürce iletişim kurduğu akıllı canlı iletişim ekosistemi.',
            close: 'Kapat'
        },
        de: {
            role: 'Ersteller • Hello Friends',
            dobLabel: 'GEBURTSDATUM',
            country: 'Aserbaidschan',
            city: 'Stadt Baku',
            bio: 'Ein smartes Ökosystem für lebendige Kommunikation, in dem Menschen weltweit frei und ohne Sprachbarrieren kommunizieren.',
            close: 'Schließen'
        },
        kk: {
            role: 'Жасаушы • Hello Friends',
            dobLabel: 'ТУҒАН КҮНІ',
            country: 'Әзербайжан',
            city: 'Баку қаласы',
            bio: 'Бүкіл әлем адамдары тілдік кедергісіз еркін сөйлесе алатын жанды қарым-қатынасқа арналған ақылды экожүйе.',
            close: 'Жабу'
        },
        ar: {
            role: 'المؤسس • Hello Friends',
            dobLabel: 'تاريخ الميلاد',
            country: 'أذربيجان',
            city: 'مدينة باكو',
            bio: 'نظام ذكي للتواصل الحي يتيح للناس حول العالم التواصل بحرية دون حواجز لغوية.',
            close: 'إغلاق'
        },
        it: {
            role: 'Creatore • Hello Friends',
            dobLabel: 'DATA DI NASCITA',
            country: 'Azerbaigian',
            city: 'Città di Baku',
            bio: 'Un ecosistema intelligente per la comunicazione dal vivo in cui persone di tutto il mondo comunicano liberamente senza barriere linguistiche.',
            close: 'Chiudi'
        },
        es: {
            role: 'Creador • Hello Friends',
            dobLabel: 'FECHA DE NACIMIENTO',
            country: 'Azerbaiyán',
            city: 'Ciudad de Bakú',
            bio: 'Un ecosistema inteligente para la comunicación en vivo donde personas de todo el mundo se comunican libremente sin barreras de idioma.',
            close: 'Cerrar'
        },
        fr: {
            role: 'Créateur • Hello Friends',
            dobLabel: 'DATE DE NAISSANCE',
            country: 'Azerbaïdjan',
            city: 'Ville de Bakou',
            bio: 'Un écosystème intelligent de communication en direct où les gens du monde entier échangent librement sans barrières linguistiques.',
            close: 'Fermer'
        },
        pt: {
            role: 'Criador • Hello Friends',
            dobLabel: 'DATA DE NASCIMENTO',
            country: 'Azerbaijão',
            city: 'Cidade de Baku',
            bio: 'Um ecossistema inteligente para comunicação ao vivo onde pessoas do mundo todo conversam livremente sem barreiras linguísticas.',
            close: 'Fechar'
        },
        ja: {
            role: '開発者 • Hello Friends',
            dobLabel: '生年月日',
            country: 'アゼルバイジャン',
            city: 'バクー市',
            bio: '世界中の人々が言葉の壁なく自由に交流できるスマートなライブコミュニケーション・エコシステム。',
            close: '閉じる'
        },
        zh: {
            role: '创始人 • Hello Friends',
            dobLabel: '出生日期',
            country: '阿塞拜疆',
            city: '巴库市',
            bio: '一个智能实时交流生态系统，让世界各地的人们自由沟通，打破语言障碍。',
            close: '关闭'
        }
    };

    function detectLang() {
        let raw = '';
        try {
            if (window.myProfileInfo && window.myProfileInfo.langCode) {
                raw = window.myProfileInfo.langCode;
            } else if (typeof window.getLangPref === 'function') {
                raw = window.getLangPref();
            } else if (window.currentLang) {
                raw = window.currentLang;
            } else {
                raw = localStorage.getItem('hf_lang')
                    || localStorage.getItem('appLang')
                    || localStorage.getItem('lang')
                    || document.documentElement.lang
                    || navigator.language
                    || 'en';
            }
        } catch (e) {
            raw = 'en';
        }
        let code = String(raw || 'en').split('-')[0].toLowerCase();
        if (code === 'kz') code = 'kk';
        return DICT[code] ? code : 'en';
    }

    function injectStyles() {
        if (document.getElementById('hf-creator-styles')) return;
        const style = document.createElement('style');
        style.id = 'hf-creator-styles';
        style.textContent = `
            .hf-creator-overlay {
                position: fixed;
                inset: 0;
                z-index: 99999;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 16px;
                background: rgba(5, 11, 15, 0.78);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
            }
            .hf-creator-overlay.active {
                display: flex;
                animation: hfCreatorFade 0.2s ease;
            }
            @keyframes hfCreatorFade {
                from { opacity: 0; transform: scale(0.96); }
                to { opacity: 1; transform: scale(1); }
            }
            .hf-creator-card {
                position: relative;
                width: 100%;
                max-width: 370px;
                padding: 28px 20px 22px;
                border-radius: 26px;
                background: linear-gradient(180deg, rgba(16, 30, 28, 0.97) 0%, rgba(11, 20, 24, 0.98) 100%);
                border: 1px solid rgba(0, 250, 173, 0.45);
                box-shadow: 0 0 45px rgba(0, 250, 173, 0.18), 0 20px 50px rgba(0, 0, 0, 0.7);
                color: #ffffff;
                font-family: inherit;
                box-sizing: border-box;
            }
            .hf-creator-x {
                position: absolute;
                top: 14px;
                right: 14px;
                width: 34px;
                height: 34px;
                border-radius: 50%;
                border: 1px solid rgba(255, 255, 255, 0.16);
                background: rgba(255, 255, 255, 0.10);
                color: #ffffff;
                font-size: 16px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            }
            .hf-creator-avatar-wrap {
                display: flex;
                justify-content: center;
                margin-bottom: 14px;
            }
            .hf-creator-avatar {
                width: 92px;
                height: 92px;
                border-radius: 50%;
                object-fit: cover;
                object-position: center;
                border: 2px solid rgba(0, 250, 173, 0.65);
                box-shadow: 0 0 24px rgba(0, 250, 173, 0.25);
            }
            .hf-creator-name {
                text-align: center;
                font-size: 21px;
                font-weight: 700;
                margin: 0 0 4px;
                color: #ffffff;
            }
            .hf-creator-role {
                text-align: center;
                font-size: 13px;
                font-weight: 600;
                color: #00e699;
                margin: 0 0 18px;
            }
            .hf-creator-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 10px;
                margin-bottom: 12px;
            }
            .hf-creator-box {
                padding: 12px 14px;
                border-radius: 16px;
                border: 1px solid rgba(255, 255, 255, 0.14);
                background: rgba(255, 255, 255, 0.03);
            }
            .hf-creator-label {
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 0.06em;
                color: #9ab0a8;
                text-transform: uppercase;
                margin-bottom: 5px;
            }
            .hf-creator-val {
                font-size: 14px;
                font-weight: 700;
                color: #ffffff;
            }
            .hf-creator-loc-top {
                display: flex;
                align-items: center;
                gap: 6px;
                font-size: 13px;
                font-weight: 700;
                color: #ffffff;
                margin-bottom: 4px;
            }
            .hf-creator-loc-top img {
                width: 18px;
                height: 13px;
                border-radius: 2px;
                object-fit: cover;
                flex-shrink: 0;
            }
            .hf-creator-city {
                font-size: 13px;
                font-weight: 600;
                color: #d6e4df;
            }
            .hf-creator-bio {
                padding: 13px 15px;
                border-radius: 16px;
                border: 1px solid rgba(255, 255, 255, 0.14);
                background: rgba(255, 255, 255, 0.03);
                font-size: 13px;
                line-height: 1.5;
                color: #e5f2ed;
                margin-bottom: 18px;
            }
            .hf-creator-close-btn {
                width: 100%;
                padding: 13px 16px;
                border: none;
                border-radius: 14px;
                background: linear-gradient(90deg, #00d66c 0%, #00e676 100%);
                color: #ffffff;
                font-size: 15px;
                font-weight: 700;
                cursor: pointer;
                box-shadow: 0 6px 20px rgba(0, 230, 118, 0.35);
            }
            .hf-creator-close-btn:active {
                transform: scale(0.98);
            }
        `;
        document.head.appendChild(style);
    }

    function ensureModal() {
        injectStyles();
        let overlay = document.getElementById('hf-creator-modal');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'hf-creator-modal';
            overlay.className = 'hf-creator-overlay';
            overlay.addEventListener('click', function (e) {
                if (e.target === overlay) window.closeCreatorModal();
            });
            document.body.appendChild(overlay);
        }
        return overlay;
    }

    window.openCreatorModal = function () {
        if (window.closeDropdown) window.closeDropdown();
        if (window.closeAllMenus) window.closeAllMenus();

        const lang = detectLang();
        const t = DICT[lang];
        const dir = lang === 'ar' ? 'rtl' : 'ltr';
        const overlay = ensureModal();

        overlay.innerHTML = `
            <div class="hf-creator-card" dir="${dir}">
                <button type="button" class="hf-creator-x" onclick="window.closeCreatorModal()" aria-label="${t.close}">✕</button>
                <div class="hf-creator-avatar-wrap">
                    <img class="hf-creator-avatar" src="${CREATOR_AVATAR}" alt="${CREATOR_NAME}"
                         onerror="this.onerror=null;this.src='${CREATOR_FALLBACK}';">
                </div>
                <h3 class="hf-creator-name">${CREATOR_NAME}</h3>
                <div class="hf-creator-role">${t.role}</div>
                <div class="hf-creator-grid">
                    <div class="hf-creator-box">
                        <div class="hf-creator-label">${t.dobLabel}</div>
                        <div class="hf-creator-val">${CREATOR_DOB}</div>
                    </div>
                    <div class="hf-creator-box">
                        <div class="hf-creator-loc-top">
                            <img src="https://flagcdn.com/w20/az.png" alt="AZ" onerror="this.style.display='none'">
                            <span>${t.country}</span>
                        </div>
                        <div class="hf-creator-city">${t.city}</div>
                    </div>
                </div>
                <div class="hf-creator-bio">${t.bio}</div>
                <button type="button" class="hf-creator-close-btn" onclick="window.closeCreatorModal()">${t.close}</button>
            </div>
        `;

        overlay.classList.add('active');
    };

    window.closeCreatorModal = function () {
        const overlay = document.getElementById('hf-creator-modal');
        if (overlay) overlay.classList.remove('active');
    };

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') window.closeCreatorModal();
    });
})();
