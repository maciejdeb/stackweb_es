// Hero Services Animation - Spanish Version (DEBUG)
(function() {
    'use strict';
    
    console.log('🚀 Hero Services Animation ES - Starting...');
    
    const services = [
        {
            id: 'hosting',
            title: 'Hosting Web',
            description: 'Hosting rápido y confiable para tu sitio web',
            features: [
                'Almacenamiento NVMe SSD',
                'Certificado SSL gratuito',
                'Copias de seguridad diarias',
                '99.9% Tiempo activo'
            ],
            price: '£2.99',
            period: '/mes',
            icon: 'server',
            link: 'hosting_s.html'
        },
        {
            id: 'wordpress',
            title: 'Hosting WordPress',
            description: 'Hosting optimizado para sitios WordPress',
            features: [
                'Instalación con 1 clic',
                'Actualizaciones automáticas',
                'Acceso WP-CLI',
                'Entorno de pruebas'
            ],
            price: '£4.99',
            period: '/mes',
            icon: 'wordpress',
            link: 'wordpress-hosting_s.html'
        },
        {
            id: 'vps',
            title: 'Hosting VPS',
            description: 'Control total con recursos dedicados',
            features: [
                'Acceso Root',
                'CPU y RAM dedicados',
                'Sistema operativo personalizado',
                'Recursos escalables'
            ],
            price: '£9.99',
            period: '/mes',
            icon: 'database',
            link: 'vps-hosting_s.html'
        },
        {
            id: 'email',
            title: 'Hosting de Email',
            description: 'Email profesional para tu negocio',
            features: [
                'Email con dominio propio',
                'Protección contra spam',
                'Acceso móvil',
                '10GB de almacenamiento'
            ],
            price: '£1.99',
            period: '/mes',
            icon: 'envelope',
            link: 'email-hosting_s.html'
        },
        {
            id: 'domain',
            title: 'Registro de Dominios',
            description: 'Asegura tu dominio perfecto',
            features: [
                '500+ extensiones',
                'Privacidad WHOIS gratuita',
                'Gestión fácil',
                'Renovación automática'
            ],
            price: '£9.99',
            period: '/año',
            icon: 'globe',
            link: 'domain-checker.html'
        },
        {
            id: 'ssl',
            title: 'Certificados SSL',
            description: 'Asegura tu sitio web con HTTPS',
            features: [
                'Let\'s Encrypt gratuito',
                'Opciones premium',
                'Instalación automática',
                'Cifrado de 256 bits'
            ],
            price: 'Gratis',
            period: '',
            icon: 'lock',
            link: 'ssl-certificates_s.html'
        }
    ];
    
    console.log('✅ Services loaded:', services.length);
    
    let currentIndex = 0;
    let autoPlayInterval;
    const AUTOPLAY_DELAY = 4000;
    
    function initHeroAnimation() {
        console.log('🎬 Initializing hero animation...');
        
        const container = document.querySelector('.services-carousel');
        console.log('📦 Container found:', container);
        
        if (!container) {
            console.error('❌ ERROR: .services-carousel container not found!');
            console.log('Available elements:', document.querySelectorAll('[class*="service"]'));
            return;
        }
        
        console.log('✅ Container found, creating cards...');
        
        // Create service cards
        services.forEach((service, index) => {
            const card = createServiceCard(service, index);
            container.appendChild(card);
            console.log(`✅ Card ${index + 1} created:`, service.title);
        });
        
        // Create navigation dots
        createNavigationDots();
        console.log('✅ Navigation dots created');
        
        // Create navigation arrows
        createNavigationArrows();
        console.log('✅ Navigation arrows created');
        
        // Set initial active card
        updateCards();
        console.log('✅ Cards updated');
        
        // Start autoplay
        startAutoPlay();
        console.log('✅ Autoplay started');
        
        // Pause on hover
        const showcase = document.querySelector('.hero-services-showcase');
        if (showcase) {
            showcase.addEventListener('mouseenter', stopAutoPlay);
            showcase.addEventListener('mouseleave', startAutoPlay);
            console.log('✅ Hover events attached');
        }
        
        console.log('🎉 Hero animation initialized successfully!');
    }
    
    function createServiceCard(service, index) {
        const card = document.createElement('div');
        card.className = `service-card ${service.id}`;
        card.dataset.index = index;
        
        const iconHTML = getIconSVG(service.icon);
        
        card.innerHTML = `
            <div class="service-icon">
                ${iconHTML}
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <ul class="service-features">
                ${service.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <div class="service-price">
                Desde
                <strong>${service.price}</strong>
                ${service.period}
            </div>
            <a href="${service.link}" class="service-card-cta">
                Más información
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
                </svg>
            </a>
        `;
        
        return card;
    }
    
    function getIconSVG(iconType) {
        const icons = {
            server: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 2h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm0 8h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zm0 8h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1zM6 5h2v2H6V5zm0 8h2v2H6v-2zm0 8h2v2H6v-2z"/></svg>',
            wordpress: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 15.5l-3-8 1.5-.5 2 5.5 2-5.5 1.5.5-3 8zm7-7.5c0 .55-.45 1-1 1h-2v2h2c.55 0 1 .45 1 1s-.45 1-1 1h-2v2h-2v-8h4c.55 0 1 .45 1 1z"/></svg>',
            database: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.59 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm6 14c0 .55-2.69 2-6 2s-6-1.45-6-2v-2.23c1.61.78 3.72 1.23 6 1.23s4.39-.45 6-1.23V17zm0-4.55c-1.3.95-3.58 1.55-6 1.55s-4.7-.6-6-1.55V9.64c1.47.83 3.61 1.36 6 1.36s4.53-.53 6-1.36v2.81zM12 9C8.69 9 6 7.55 6 7s2.69-2 6-2 6 1.45 6 2-2.69 2-6 2z"/></svg>',
            envelope: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
            globe: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>',
            lock: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/></svg>'
        };
        return icons[iconType] || icons.server;
    }
    
    function createNavigationDots() {
        const navContainer = document.createElement('div');
        navContainer.className = 'services-nav';
        
        services.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = 'nav-dot';
            dot.setAttribute('aria-label', `Go to service ${index + 1}`);
            dot.setAttribute('role', 'button');
            dot.setAttribute('tabindex', '0');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dot.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    goToSlide(index);
                }
            });
            navContainer.appendChild(dot);
        });
        
        document.querySelector('.hero-services-showcase').appendChild(navContainer);
    }
    
    function createNavigationArrows() {
        const arrowsContainer = document.createElement('div');
        arrowsContainer.className = 'services-nav-arrows';
        
        const prevArrow = document.createElement('button');
        prevArrow.className = 'nav-arrow nav-arrow-prev';
        prevArrow.setAttribute('aria-label', 'Servicio anterior');
        prevArrow.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path fill-rule="evenodd" d="M15.707 4.293a1 1 0 010 1.414L9.414 12l6.293 6.293a1 1 0 01-1.414 1.414l-7-7a1 1 0 010-1.414l7-7a1 1 0 011.414 0z" clip-rule="evenodd"/>
            </svg>
        `;
        prevArrow.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + services.length) % services.length;
            updateCards();
            resetAutoPlay();
        });
        
        const nextArrow = document.createElement('button');
        nextArrow.className = 'nav-arrow nav-arrow-next';
        nextArrow.setAttribute('aria-label', 'Siguiente servicio');
        nextArrow.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path fill-rule="evenodd" d="M8.293 4.293a1 1 0 011.414 0l7 7a1 1 0 010 1.414l-7 7a1 1 0 01-1.414-1.414L15.586 12 9.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
            </svg>
        `;
        nextArrow.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });
        
        arrowsContainer.appendChild(prevArrow);
        arrowsContainer.appendChild(nextArrow);
        
        document.querySelector('.hero-services-showcase').appendChild(arrowsContainer);
    }
    
    function updateCards() {
        const cards = document.querySelectorAll('.service-card');
        const dots = document.querySelectorAll('.nav-dot');
        
        cards.forEach((card, index) => {
            card.classList.remove('active', 'prev', 'next');
            
            if (index === currentIndex) {
                card.classList.add('active');
            } else if (index === (currentIndex - 1 + services.length) % services.length) {
                card.classList.add('prev');
            } else if (index === (currentIndex + 1) % services.length) {
                card.classList.add('next');
            }
        });
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function goToSlide(index) {
        currentIndex = index;
        updateCards();
        resetAutoPlay();
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % services.length;
        updateCards();
    }
    
    function startAutoPlay() {
        stopAutoPlay();
        autoPlayInterval = setInterval(nextSlide, AUTOPLAY_DELAY);
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }
    
    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }
    
    // Keyboard navigation
    function handleKeyboard(e) {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            currentIndex = (currentIndex - 1 + services.length) % services.length;
            updateCards();
            resetAutoPlay();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextSlide();
            resetAutoPlay();
        }
    }
    
    document.addEventListener('keydown', handleKeyboard);
    
    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                currentIndex = (currentIndex - 1 + services.length) % services.length;
                updateCards();
            }
            resetAutoPlay();
        }
    }
    
    function addTouchSupport() {
        const showcase = document.querySelector('.hero-services-showcase');
        if (!showcase) return;
        
        showcase.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        showcase.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        console.log('⏳ Waiting for DOM to load...');
        document.addEventListener('DOMContentLoaded', () => {
            console.log('✅ DOM loaded!');
            initHeroAnimation();
            addTouchSupport();
        });
    } else {
        console.log('✅ DOM already loaded!');
        initHeroAnimation();
        addTouchSupport();
    }
    
})();
