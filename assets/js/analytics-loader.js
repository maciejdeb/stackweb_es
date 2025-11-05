/**
 * Analytics Loader for StackWeb
 * Conditional loading of analytics scripts based on cookie consent
 * Version: 1.0
 * Last Updated: January 20, 2025
 */

const AnalyticsLoader = {
    /**
     * Initialize analytics based on consent
     * This should be called after CookieConsent is initialized
     */
    init: function() {
        // Check if CookieConsent is available
        if (typeof CookieConsent === 'undefined') {
            console.warn('CookieConsent not found. Analytics will not load.');
            return;
        }

        // Load analytics if consent is given
        if (CookieConsent.hasConsent('analytics')) {
            this.loadGoogleAnalytics();
            this.loadOtherAnalytics();
        }

        // Load marketing scripts if consent is given
        if (CookieConsent.hasConsent('marketing')) {
            this.loadMarketingScripts();
        }
    },

    /**
     * Load Google Analytics (GA4)
     * Replace 'G-XXXXXXXXXX' with your actual GA4 Measurement ID
     */
    loadGoogleAnalytics: function() {
        const measurementId = 'G-XXXXXXXXXX'; // TODO: Replace with actual GA4 ID

        // Check if already loaded
        if (window.gtag) {
            console.log('Google Analytics already loaded');
            return;
        }

        // Create and append the GA4 script
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.appendChild(script);

        // Initialize gtag
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        
        gtag('js', new Date());
        gtag('config', measurementId, {
            'anonymize_ip': true, // GDPR compliance: anonymize IP addresses
            'cookie_flags': 'SameSite=None;Secure' // Cookie security
        });

        console.log('Google Analytics loaded with consent');
    },

    /**
     * Load Google Tag Manager (alternative to GA4)
     * Replace 'GTM-XXXXXXX' with your actual GTM ID
     */
    loadGoogleTagManager: function() {
        const gtmId = 'GTM-XXXXXXX'; // TODO: Replace with actual GTM ID

        // Check if already loaded
        if (window.google_tag_manager) {
            console.log('Google Tag Manager already loaded');
            return;
        }

        // GTM script
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer',gtmId);

        console.log('Google Tag Manager loaded with consent');
    },

    /**
     * Load other analytics services
     * Add your other analytics tools here (Hotjar, Mixpanel, etc.)
     */
    loadOtherAnalytics: function() {
        // Example: Hotjar
        // this.loadHotjar();

        // Example: Microsoft Clarity
        // this.loadMicrosoftClarity();

        // Example: Matomo (privacy-friendly alternative)
        // this.loadMatomo();
    },

    /**
     * Load Hotjar (example)
     * Replace 'XXXXXXX' with your Hotjar site ID
     */
    loadHotjar: function() {
        const hjid = 'XXXXXXX'; // TODO: Replace with actual Hotjar ID
        const hjsv = '6';

        if (window.hj) {
            console.log('Hotjar already loaded');
            return;
        }

        (function(h,o,t,j,a,r){
            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
            h._hjSettings={hjid:hjid,hjsv:hjsv};
            a=o.getElementsByTagName('head')[0];
            r=o.createElement('script');r.async=1;
            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
            a.appendChild(r);
        })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');

        console.log('Hotjar loaded with consent');
    },

    /**
     * Load Microsoft Clarity (example)
     * Replace 'XXXXXXXXXX' with your Clarity project ID
     */
    loadMicrosoftClarity: function() {
        const clarityId = 'XXXXXXXXXX'; // TODO: Replace with actual Clarity ID

        if (window.clarity) {
            console.log('Microsoft Clarity already loaded');
            return;
        }

        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", clarityId);

        console.log('Microsoft Clarity loaded with consent');
    },

    /**
     * Load Matomo Analytics (privacy-friendly, self-hosted option)
     * Replace with your Matomo URL and site ID
     */
    loadMatomo: function() {
        const matomoUrl = 'https://your-matomo-domain.com/'; // TODO: Replace with your Matomo URL
        const siteId = '1'; // TODO: Replace with your site ID

        if (window._paq) {
            console.log('Matomo already loaded');
            return;
        }

        var _paq = window._paq = window._paq || [];
        _paq.push(['trackPageView']);
        _paq.push(['enableLinkTracking']);
        
        (function() {
            var u=matomoUrl;
            _paq.push(['setTrackerUrl', u+'matomo.php']);
            _paq.push(['setSiteId', siteId]);
            var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
            g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
        })();

        console.log('Matomo loaded with consent');
    },

    /**
     * Load marketing and advertising scripts
     */
    loadMarketingScripts: function() {
        // Example: Facebook Pixel
        // this.loadFacebookPixel();

        // Example: Google Ads Conversion Tracking
        // this.loadGoogleAds();

        // Example: LinkedIn Insight Tag
        // this.loadLinkedInInsight();
    },

    /**
     * Load Facebook Pixel (example)
     * Replace 'XXXXXXXXXXXXXXX' with your Facebook Pixel ID
     */
    loadFacebookPixel: function() {
        const pixelId = 'XXXXXXXXXXXXXXX'; // TODO: Replace with actual Pixel ID

        if (window.fbq) {
            console.log('Facebook Pixel already loaded');
            return;
        }

        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        
        fbq('init', pixelId);
        fbq('track', 'PageView');

        console.log('Facebook Pixel loaded with consent');
    },

    /**
     * Load Google Ads Conversion Tracking (example)
     * Replace 'AW-XXXXXXXXXX' with your Google Ads conversion ID
     */
    loadGoogleAds: function() {
        const conversionId = 'AW-XXXXXXXXXX'; // TODO: Replace with actual conversion ID

        // Google Ads uses gtag, so ensure GA is loaded first
        if (!window.gtag) {
            this.loadGoogleAnalytics();
        }

        gtag('config', conversionId);

        console.log('Google Ads tracking loaded with consent');
    },

    /**
     * Load LinkedIn Insight Tag (example)
     * Replace 'XXXXXX' with your LinkedIn Partner ID
     */
    loadLinkedInInsight: function() {
        const partnerId = 'XXXXXX'; // TODO: Replace with actual Partner ID

        if (window._linkedin_data_partner_ids) {
            console.log('LinkedIn Insight Tag already loaded');
            return;
        }

        _linkedin_partner_id = partnerId;
        window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
        window._linkedin_data_partner_ids.push(_linkedin_partner_id);

        (function(l) {
            if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
            window.lintrk.q=[]}
            var s = document.getElementsByTagName("script")[0];
            var b = document.createElement("script");
            b.type = "text/javascript";b.async = true;
            b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
            s.parentNode.insertBefore(b, s);
        })(window.lintrk);

        console.log('LinkedIn Insight Tag loaded with consent');
    },

    /**
     * Track custom events (only if analytics consent is given)
     * @param {string} eventName - Name of the event
     * @param {object} eventParams - Event parameters
     */
    trackEvent: function(eventName, eventParams = {}) {
        if (!CookieConsent.hasConsent('analytics')) {
            console.log('Analytics consent not given. Event not tracked:', eventName);
            return;
        }

        // Track with Google Analytics if available
        if (window.gtag) {
            gtag('event', eventName, eventParams);
        }

        // Track with Matomo if available
        if (window._paq) {
            _paq.push(['trackEvent', eventParams.category || 'General', eventName, eventParams.label]);
        }

        // Track with Hotjar if available
        if (window.hj) {
            hj('event', eventName);
        }

        console.log('Event tracked:', eventName, eventParams);
    },

    /**
     * Track page views (only if analytics consent is given)
     * @param {string} pagePath - Path of the page
     */
    trackPageView: function(pagePath) {
        if (!CookieConsent.hasConsent('analytics')) {
            console.log('Analytics consent not given. Page view not tracked:', pagePath);
            return;
        }

        // Track with Google Analytics if available
        if (window.gtag) {
            gtag('config', 'G-XXXXXXXXXX', {'page_path': pagePath});
        }

        // Track with Matomo if available
        if (window._paq) {
            _paq.push(['setCustomUrl', pagePath]);
            _paq.push(['trackPageView']);
        }

        console.log('Page view tracked:', pagePath);
    }
};

// Auto-initialize when DOM is ready and after CookieConsent
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        // Wait a bit for CookieConsent to initialize
        setTimeout(function() {
            AnalyticsLoader.init();
        }, 500);
    });
} else {
    setTimeout(function() {
        AnalyticsLoader.init();
    }, 500);
}

// Make it globally available
window.AnalyticsLoader = AnalyticsLoader;
