// Translation data for the website
const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.pages': 'Pages',
        'nav.hosting': 'Hosting',
        'nav.domain': 'Domain',
        'nav.technology': 'Technology',
        'nav.helpCenter': 'Help Center',

        // Header
        'header.email': 'contact@hostie.com',
        'header.promo': 'Hosting Flash Sale: Starting at <strong>$2.59/mo</strong> for a limited time',
        'header.liveChat': 'Live Chat',
        'header.login': 'Login',
        'header.clientArea': 'Client Area',

        // Hero Section
        'hero.discount': '30% Discount first month purchase',
        'hero.title': 'Premium Hosting Technologies',
        'hero.description': 'Developing smart solutions in-house and adopting the latest speed and security technologies is our passion.',
        'hero.getStarted': 'Get Started',
        'hero.pricing': 'Plans & Pricing',
        'hero.startingFrom': 'Starting from <span>$2.95</span> per month',

        // Buttons
        'btn.getStarted': 'Get Started',
        'btn.learnMore': 'Learn More',
        'btn.viewPlans': 'View Plans',
    },

    de: {
        // Navigation
        'nav.home': 'Startseite',
        'nav.pages': 'Seiten',
        'nav.hosting': 'Hosting',
        'nav.domain': 'Domain',
        'nav.technology': 'Technologie',
        'nav.helpCenter': 'Hilfecenter',

        // Header
        'header.email': 'kontakt@hostie.com',
        'header.promo': 'Hosting Flash Sale: Ab <strong>2,59 €/Monat</strong> für begrenzte Zeit',
        'header.liveChat': 'Live-Chat',
        'header.login': 'Anmelden',
        'header.clientArea': 'Kundenbereich',

        // Hero Section
        'hero.discount': '30% Rabatt beim ersten Monatskauf',
        'hero.title': 'Premium Hosting-Technologien',
        'hero.description': 'Die Entwicklung intelligenter Lösungen im eigenen Haus und die Einführung der neuesten Geschwindigkeits- und Sicherheitstechnologien ist unsere Leidenschaft.',
        'hero.getStarted': 'Jetzt starten',
        'hero.pricing': 'Preise & Pakete',
        'hero.startingFrom': 'Ab <span>2,95 €</span> pro Monat',

        // Buttons
        'btn.getStarted': 'Jetzt starten',
        'btn.learnMore': 'Mehr erfahren',
        'btn.viewPlans': 'Pakete ansehen',
    },

    pl: {
        // Navigation
        'nav.home': 'Strona główna',
        'nav.pages': 'Strony',
        'nav.hosting': 'Hosting',
        'nav.domain': 'Domena',
        'nav.technology': 'Technologia',
        'nav.helpCenter': 'Centrum pomocy',

        // Header
        'header.email': 'kontakt@hostie.com',
        'header.promo': 'Wyprzedaż hostingu: Od <strong>2,59 €/mies.</strong> przez ograniczony czas',
        'header.liveChat': 'Czat na żywo',
        'header.login': 'Zaloguj się',
        'header.clientArea': 'Panel klienta',

        // Hero Section
        'hero.discount': '30% zniżki przy pierwszym zakupie miesięcznym',
        'hero.title': 'Technologie Premium Hostingu',
        'hero.description': 'Rozwijanie inteligentnych rozwiązań we własnym zakresie i wdrażanie najnowszych technologii szybkości i bezpieczeństwa to nasza pasja.',
        'hero.getStarted': 'Rozpocznij',
        'hero.pricing': 'Plany i ceny',
        'hero.startingFrom': 'Od <span>2,95 €</span> miesięcznie',

        // Buttons
        'btn.getStarted': 'Rozpocznij',
        'btn.learnMore': 'Dowiedz się więcej',
        'btn.viewPlans': 'Zobacz plany',
    },

    es: {
        // Navigation
        'nav.home': 'Inicio',
        'nav.pages': 'Páginas',
        'nav.hosting': 'Hosting',
        'nav.domain': 'Dominio',
        'nav.technology': 'Tecnología',
        'nav.helpCenter': 'Centro de ayuda',

        // Header
        'header.email': 'contacto@hostie.com',
        'header.promo': 'Oferta Flash de Hosting: Desde <strong>2,59 €/mes</strong> por tiempo limitado',
        'header.liveChat': 'Chat en vivo',
        'header.login': 'Iniciar sesión',
        'header.clientArea': 'Área de cliente',

        // Hero Section
        'hero.discount': '30% de descuento en la primera compra mensual',
        'hero.title': 'Tecnologías de Hosting Premium',
        'hero.description': 'Desarrollar soluciones inteligentes internamente y adoptar las últimas tecnologías de velocidad y seguridad es nuestra pasión.',
        'hero.getStarted': 'Comenzar',
        'hero.pricing': 'Planes y precios',
        'hero.startingFrom': 'Desde <span>2,95 €</span> por mes',

        // Buttons
        'btn.getStarted': 'Comenzar',
        'btn.learnMore': 'Saber más',
        'btn.viewPlans': 'Ver planes',
    }
};

// Translation function
function translatePage(lang) {
    const trans = translations[lang] || translations.en;

    // Translate all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (trans[key]) {
            element.innerHTML = trans[key];
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Store language preference
    localStorage.setItem('selectedLanguage', lang);
}

// Initialize translation on page load
document.addEventListener('DOMContentLoaded', function () {
    const savedLang = localStorage.getItem('selectedLanguage') || 'en';
    translatePage(savedLang);
});