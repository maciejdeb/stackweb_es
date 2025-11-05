/**
 * Cookie Consent Manager for StackWeb
 * GDPR & PECR Compliant Cookie Consent System
 * Version: 1.0
 * Last Updated: January 19, 2025
 */

const CookieConsent = {
    // Configuration
    config: {
        cookieName: 'stackweb_cookie_consent',
        expiryDays: 365,
        categories: ['essential', 'analytics', 'marketing'],
        version: '1.0'
    },

    // Translations for multi-language support
    translations: {
        en: {
            title: 'Cookie Preferences',
            description: 'We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.',
            acceptAll: 'Accept All',
            rejectAll: 'Reject All',
            customize: 'Customize',
            savePreferences: 'Save Preferences',
            essential: 'Essential Cookies',
            analytics: 'Analytics Cookies',
            marketing: 'Marketing Cookies',
            essentialDesc: 'Required for the website to function properly. Cannot be disabled.',
            analyticsDesc: 'Help us understand how visitors interact with our website.',
            marketingDesc: 'Used to deliver personalized advertisements.',
            learnMore: 'Learn more in our',
            cookiePolicy: 'Cookie Policy',
            privacyPolicy: 'Privacy Policy'
        },
        pl: {
            title: 'Preferencje plików cookie',
            description: 'Używamy plików cookie, aby poprawić Twoje doświadczenia podczas przeglądania, dostarczać spersonalizowane treści i analizować nasz ruch. Klikając "Akceptuj wszystkie", wyrażasz zgodę na używanie plików cookie.',
            acceptAll: 'Akceptuj wszystkie',
            rejectAll: 'Odrzuć wszystkie',
            customize: 'Dostosuj',
            savePreferences: 'Zapisz preferencje',
            essential: 'Niezbędne pliki cookie',
            analytics: 'Analityczne pliki cookie',
            marketing: 'Marketingowe pliki cookie',
            essentialDesc: 'Wymagane do prawidłowego działania witryny. Nie można ich wyłączyć.',
            analyticsDesc: 'Pomagają nam zrozumieć, jak odwiedzający korzystają z naszej witryny.',
            marketingDesc: 'Używane do dostarczania spersonalizowanych reklam.',
            learnMore: 'Dowiedz się więcej w naszej',
            cookiePolicy: 'Polityce cookies',
            privacyPolicy: 'Polityce prywatności'
        },
        de: {
            title: 'Cookie-Einstellungen',
            description: 'Wir verwenden Cookies, um Ihr Surferlebnis zu verbessern, personalisierte Inhalte bereitzustellen und unseren Traffic zu analysieren. Durch Klicken auf "Alle akzeptieren" stimmen Sie der Verwendung von Cookies zu.',
            acceptAll: 'Alle akzeptieren',
            rejectAll: 'Alle ablehnen',
            customize: 'Anpassen',
            savePreferences: 'Einstellungen speichern',
            essential: 'Notwendige Cookies',
            analytics: 'Analyse-Cookies',
            marketing: 'Marketing-Cookies',
            essentialDesc: 'Erforderlich für das ordnungsgemäße Funktionieren der Website. Kann nicht deaktiviert werden.',
            analyticsDesc: 'Helfen uns zu verstehen, wie Besucher mit unserer Website interagieren.',
            marketingDesc: 'Werden verwendet, um personalisierte Werbung bereitzustellen.',
            learnMore: 'Erfahren Sie mehr in unserer',
            cookiePolicy: 'Cookie-Richtlinie',
            privacyPolicy: 'Datenschutzerklärung'
        },
        es: {
            title: 'Preferencias de Cookies',
            description: 'Utilizamos cookies para mejorar su experiencia de navegación, ofrecer contenido personalizado y analizar nuestro tráfico. Al hacer clic en "Aceptar todo", usted acepta el uso de cookies.',
            acceptAll: 'Aceptar todo',
            rejectAll: 'Rechazar todo',
            customize: 'Personalizar',
            savePreferences: 'Guardar preferencias',
            essential: 'Cookies esenciales',
            analytics: 'Cookies analíticas',
            marketing: 'Cookies de marketing',
            essentialDesc: 'Necesarias para que el sitio web funcione correctamente. No se pueden desactivar.',
            analyticsDesc: 'Nos ayudan a entender cómo los visitantes interactúan con nuestro sitio web.',
            marketingDesc: 'Se utilizan para ofrecer publicidad personalizada.',
            learnMore: 'Más información en nuestra',
            cookiePolicy: 'Política de Cookies',
            privacyPolicy: 'Política de Privacidad'
        }
    },

    // Current language
    currentLanguage: 'en',

    /**
     * Initialize the cookie consent system
     */
    init: function() {
        // Detect language from HTML lang attribute or URL
        this.detectLanguage();
        
        // Check if user has already made a choice
        const preferences = this.getPreferences();
        
        if (!preferences) {
            // No preferences found, show banner
            this.showBanner();
        } else {
            // Preferences exist, load scripts based on consent
            this.loadConsentedScripts();
        }
    },

    /**
     * Detect the current page language
     */
    detectLanguage: function() {
        const htmlLang = document.documentElement.lang;
        const urlPath = window.location.pathname;
        
        if (htmlLang && this.translations[htmlLang]) {
            this.currentLanguage = htmlLang;
        } else if (urlPath.includes('index-pl.html')) {
            this.currentLanguage = 'pl';
        } else if (urlPath.includes('index-de.html')) {
            this.currentLanguage = 'de';
        } else if (urlPath.includes('index-es.html')) {
            this.currentLanguage = 'es';
        } else {
            this.currentLanguage = 'en';
        }
    },

    /**
     * Get translation text
     */
    t: function(key) {
        return this.translations[this.currentLanguage][key] || this.translations.en[key];
    },

    /**
     * Show the cookie consent banner
     */
    showBanner: function() {
        // Remove existing banner if any
        const existingBanner = document.getElementById('cookie-consent-banner');
        if (existingBanner) {
            existingBanner.remove();
        }

        // Create banner HTML
        const banner = document.createElement('div');
        banner.id = 'cookie-consent-banner';
        banner.className = 'cookie-consent';
        banner.innerHTML = this.getBannerHTML();

        // Add to page
        document.body.appendChild(banner);

        // Add event listeners
        this.attachBannerEvents();

        // Show banner with animation
        setTimeout(() => {
            banner.style.display = 'block';
        }, 100);
    },

    /**
     * Get banner HTML
     */
    getBannerHTML: function() {
        const policyPath = this.getPolicyPath();
        
        return `
            <div class="cookie-consent__content">
                <div class="cookie-consent__text">
                    <h3>${this.t('title')}</h3>
                    <p>${this.t('description')} 
                    ${this.t('learnMore')} 
                    <a href="${policyPath}/cookie-policy.html" target="_blank">${this.t('cookiePolicy')}</a> 
                    ${this.t('privacyPolicy') ? 'and <a href="' + policyPath + '/privacy-policy.html" target="_blank">' + this.t('privacyPolicy') + '</a>' : ''}.
                    </p>
                </div>
                <div class="cookie-consent__buttons">
                    <button class="cookie-consent__btn cookie-consent__btn--accept" id="cookie-accept-all">
                        ${this.t('acceptAll')}
                    </button>
                    <button class="cookie-consent__btn cookie-consent__btn--reject" id="cookie-reject-all">
                        ${this.t('rejectAll')}
                    </button>
                    <button class="cookie-consent__btn cookie-consent__btn--customize" id="cookie-customize">
                        ${this.t('customize')}
                    </button>
                </div>
            </div>
            <div class="cookie-consent__modal" id="cookie-modal" style="display: none;">
                <div class="cookie-consent__modal-content">
                    <h3>${this.t('title')}</h3>
                    <div class="cookie-consent__categories">
                        <div class="cookie-consent__category">
                            <div class="cookie-consent__category-header">
                                <label>
                                    <input type="checkbox" id="consent-essential" checked disabled>
                                    <strong>${this.t('essential')}</strong>
                                </label>
                            </div>
                            <p class="cookie-consent__category-desc">${this.t('essentialDesc')}</p>
                        </div>
                        <div class="cookie-consent__category">
                            <div class="cookie-consent__category-header">
                                <label>
                                    <input type="checkbox" id="consent-analytics">
                                    <strong>${this.t('analytics')}</strong>
                                </label>
                            </div>
                            <p class="cookie-consent__category-desc">${this.t('analyticsDesc')}</p>
                        </div>
                        <div class="cookie-consent__category">
                            <div class="cookie-consent__category-header">
                                <label>
                                    <input type="checkbox" id="consent-marketing">
                                    <strong>${this.t('marketing')}</strong>
                                </label>
                            </div>
                            <p class="cookie-consent__category-desc">${this.t('marketingDesc')}</p>
                        </div>
                    </div>
                    <div class="cookie-consent__modal-buttons">
                        <button class="cookie-consent__btn cookie-consent__btn--accept" id="cookie-save-preferences">
                            ${this.t('savePreferences')}
                        </button>
                        <button class="cookie-consent__btn cookie-consent__btn--reject" id="cookie-modal-close">
                            ${this.t('rejectAll')}
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Get policy path based on language
     */
    getPolicyPath: function() {
        const pathMap = {
            'en': 'legal/en',
            'pl': 'legal/pl',
            'de': 'legal/de',
            'es': 'legal/es'
        };
        return pathMap[this.currentLanguage] || 'legal/en';
    },

    /**
     * Attach event listeners to banner buttons
     */
    attachBannerEvents: function() {
        const acceptBtn = document.getElementById('cookie-accept-all');
        const rejectBtn = document.getElementById('cookie-reject-all');
        const customizeBtn = document.getElementById('cookie-customize');
        const saveBtn = document.getElementById('cookie-save-preferences');
        const modalCloseBtn = document.getElementById('cookie-modal-close');

        if (acceptBtn) {
            acceptBtn.addEventListener('click', () => this.acceptAll());
        }
        if (rejectBtn) {
            rejectBtn.addEventListener('click', () => this.rejectAll());
        }
        if (customizeBtn) {
            customizeBtn.addEventListener('click', () => this.showModal());
        }
        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.saveCustomPreferences());
        }
        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', () => this.rejectAll());
        }
    },

    /**
     * Accept all cookies
     */
    acceptAll: function() {
        const preferences = {
            version: this.config.version,
            timestamp: new Date().toISOString(),
            language: this.currentLanguage,
            preferences: {
                essential: true,
                analytics: true,
                marketing: true
            }
        };
        this.savePreferences(preferences);
        this.hideBanner();
        this.loadConsentedScripts();
    },

    /**
     * Reject all non-essential cookies
     */
    rejectAll: function() {
        const preferences = {
            version: this.config.version,
            timestamp: new Date().toISOString(),
            language: this.currentLanguage,
            preferences: {
                essential: true,
                analytics: false,
                marketing: false
            }
        };
        this.savePreferences(preferences);
        this.hideBanner();
    },

    /**
     * Show customization modal
     */
    showModal: function() {
        const modal = document.getElementById('cookie-modal');
        if (modal) {
            modal.style.display = 'flex';
        }
    },

    /**
     * Hide customization modal
     */
    hideModal: function() {
        const modal = document.getElementById('cookie-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    },

    /**
     * Save custom preferences from modal
     */
    saveCustomPreferences: function() {
        const analyticsChecked = document.getElementById('consent-analytics').checked;
        const marketingChecked = document.getElementById('consent-marketing').checked;

        const preferences = {
            version: this.config.version,
            timestamp: new Date().toISOString(),
            language: this.currentLanguage,
            preferences: {
                essential: true,
                analytics: analyticsChecked,
                marketing: marketingChecked
            }
        };
        this.savePreferences(preferences);
        this.hideModal();
        this.hideBanner();
        this.loadConsentedScripts();
    },

    /**
     * Hide the banner
     */
    hideBanner: function() {
        const banner = document.getElementById('cookie-consent-banner');
        if (banner) {
            banner.style.display = 'none';
        }
    },

    /**
     * Save preferences to localStorage
     */
    savePreferences: function(preferences) {
        try {
            localStorage.setItem(this.config.cookieName, JSON.stringify(preferences));
        } catch (e) {
            console.error('Failed to save cookie preferences:', e);
            // Fallback to session storage
            try {
                sessionStorage.setItem(this.config.cookieName, JSON.stringify(preferences));
            } catch (e2) {
                console.error('Failed to save to session storage:', e2);
            }
        }
    },

    /**
     * Get preferences from localStorage
     */
    getPreferences: function() {
        try {
            const stored = localStorage.getItem(this.config.cookieName);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.error('Failed to read cookie preferences:', e);
            // Try session storage
            try {
                const stored = sessionStorage.getItem(this.config.cookieName);
                if (stored) {
                    return JSON.parse(stored);
                }
            } catch (e2) {
                console.error('Failed to read from session storage:', e2);
            }
        }
        return null;
    },

    /**
     * Check if user has consented to a specific category
     */
    hasConsent: function(category) {
        const preferences = this.getPreferences();
        if (!preferences) {
            return false;
        }
        return preferences.preferences[category] === true;
    },

    /**
     * Load scripts based on consent
     */
    loadConsentedScripts: function() {
        if (this.hasConsent('analytics')) {
            this.loadScripts('analytics');
        }
        if (this.hasConsent('marketing')) {
            this.loadScripts('marketing');
        }
    },

    /**
     * Load scripts for a specific category
     */
    loadScripts: function(category) {
        // Find all script tags with data-cookie-category attribute
        const scripts = document.querySelectorAll(`script[data-cookie-category="${category}"]`);
        
        scripts.forEach(script => {
            if (script.hasAttribute('data-src')) {
                // External script
                const newScript = document.createElement('script');
                newScript.src = script.getAttribute('data-src');
                newScript.type = 'text/javascript';
                
                // Copy other attributes
                Array.from(script.attributes).forEach(attr => {
                    if (attr.name !== 'data-src' && attr.name !== 'data-cookie-category') {
                        newScript.setAttribute(attr.name, attr.value);
                    }
                });
                
                document.head.appendChild(newScript);
            } else {
                // Inline script
                const newScript = document.createElement('script');
                newScript.type = 'text/javascript';
                newScript.textContent = script.textContent;
                document.head.appendChild(newScript);
            }
        });
    },

    /**
     * Open preferences modal (for footer link)
     */
    openPreferences: function() {
        this.showBanner();
        setTimeout(() => {
            this.showModal();
        }, 100);
    },

    /**
     * Reset all preferences (for testing)
     */
    reset: function() {
        try {
            localStorage.removeItem(this.config.cookieName);
            sessionStorage.removeItem(this.config.cookieName);
        } catch (e) {
            console.error('Failed to reset preferences:', e);
        }
        location.reload();
    }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => CookieConsent.init());
} else {
    CookieConsent.init();
}
