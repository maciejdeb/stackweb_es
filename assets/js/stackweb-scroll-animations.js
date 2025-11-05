// StackWeb Scroll-Triggered Animations
(function() {
    'use strict';
    
    // Configuration
    const config = {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before element enters viewport
        animationClasses: [
            'stackweb-scroll-fade',
            'stackweb-scroll-scale',
            'stackweb-scroll-left',
            'stackweb-scroll-right'
        ]
    };
    
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Intersection Observer callback
    function handleIntersection(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class to trigger animation
                entry.target.classList.add('is-visible');
                
                // Optional: Stop observing after animation (one-time animation)
                // Uncomment next line if you want animations to trigger only once
                // observer.unobserve(entry.target);
            } else {
                // Optional: Remove visible class when element leaves viewport
                // This allows animations to retrigger when scrolling back
                // Comment out next line if you want one-time animations
                entry.target.classList.remove('is-visible');
            }
        });
    }
    
    // Initialize Intersection Observer
    function initScrollAnimations() {
        // Skip animations if user prefers reduced motion
        if (prefersReducedMotion) {
            // Make all elements visible immediately
            config.animationClasses.forEach(className => {
                const elements = document.querySelectorAll(`.${className}`);
                elements.forEach(el => el.classList.add('is-visible'));
            });
            return;
        }
        
        // Create observer
        const observer = new IntersectionObserver(handleIntersection, {
            threshold: config.threshold,
            rootMargin: config.rootMargin
        });
        
        // Observe all elements with animation classes
        config.animationClasses.forEach(className => {
            const elements = document.querySelectorAll(`.${className}`);
            elements.forEach(el => observer.observe(el));
        });
        
        // Also observe elements with data-stackweb-animate attribute
        const dataAnimateElements = document.querySelectorAll('[data-stackweb-animate]');
        dataAnimateElements.forEach(el => {
            const animationType = el.getAttribute('data-stackweb-animate');
            const delay = el.getAttribute('data-stackweb-delay') || '0';
            
            // Add appropriate class based on animation type
            el.classList.add(`stackweb-scroll-${animationType}`);
            
            // Add delay if specified
            if (delay !== '0') {
                el.style.transitionDelay = `${delay}ms`;
            }
            
            observer.observe(el);
        });
    }
    
    // Stagger animations for groups of elements
    function initStaggeredAnimations() {
        const staggerGroups = document.querySelectorAll('[data-stackweb-stagger]');
        
        staggerGroups.forEach(group => {
            const children = group.children;
            const staggerDelay = parseInt(group.getAttribute('data-stackweb-stagger')) || 100;
            
            Array.from(children).forEach((child, index) => {
                child.style.transitionDelay = `${index * staggerDelay}ms`;
                child.classList.add('stackweb-scroll-fade');
            });
        });
    }
    
    // Add animation classes to elements based on data attributes
    function initDataAttributeAnimations() {
        // Replace data-sal with stackweb animations
        const salElements = document.querySelectorAll('[data-sal]');
        
        salElements.forEach(el => {
            const salAnimation = el.getAttribute('data-sal');
            const salDelay = el.getAttribute('data-sal-delay') || '0';
            
            // Map sal animations to stackweb animations
            const animationMap = {
                'slide-up': 'fade',
                'slide-down': 'fade',
                'slide-left': 'left',
                'slide-right': 'right',
                'fade': 'fade',
                'zoom-in': 'scale',
                'zoom-out': 'scale'
            };
            
            const stackwebAnimation = animationMap[salAnimation] || 'fade';
            
            // Add stackweb animation class
            el.classList.add(`stackweb-scroll-${stackwebAnimation}`);
            
            // Add delay
            if (salDelay !== '0') {
                el.style.transitionDelay = `${salDelay}ms`;
            }
        });
    }
    
    // Parallax effect for hero section
    function initParallaxEffect() {
        const parallaxElements = document.querySelectorAll('[data-stackweb-parallax]');
        
        if (parallaxElements.length === 0) return;
        
        function updateParallax() {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.getAttribute('data-stackweb-parallax')) || 0.5;
                const yPos = -(scrolled * speed);
                el.style.transform = `translateY(${yPos}px)`;
            });
        }
        
        // Use requestAnimationFrame for smooth performance
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateParallax();
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        // Initial call
        updateParallax();
    }
    
    // Add hover effects to pricing cards
    function initPricingCardEffects() {
        const pricingCards = document.querySelectorAll('.rts-pricing__single, .pricing-card, [data-stackweb-pricing]');
        
        pricingCards.forEach(card => {
            card.classList.add('stackweb-pricing-card');
        });
    }
    
    // Add hover effects to feature icons
    function initFeatureIconEffects() {
        const featureIcons = document.querySelectorAll('.rts-service__single--icon, .feature-icon, [data-stackweb-icon]');
        
        featureIcons.forEach(icon => {
            icon.classList.add('stackweb-feature-icon');
        });
    }
    
    // Add shine effect to CTA buttons
    function initButtonEffects() {
        const ctaButtons = document.querySelectorAll('.primary__btn, .cta-button, [data-stackweb-button]');
        
        ctaButtons.forEach(button => {
            button.classList.add('stackweb-button-shine');
        });
    }
    
    // Performance monitoring
    function logPerformance() {
        if (window.performance && window.performance.timing) {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            
            console.log('StackWeb Animations loaded in:', pageLoadTime, 'ms');
        }
    }
    
    // Initialize all animations
    function init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }
        
        // Initialize all animation systems
        initScrollAnimations();
        initStaggeredAnimations();
        initDataAttributeAnimations();
        initParallaxEffect();
        initPricingCardEffects();
        initFeatureIconEffects();
        initButtonEffects();
        
        // Log performance in development
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            logPerformance();
        }
        
        // Add loaded class to body
        document.body.classList.add('stackweb-animations-loaded');
    }
    
    // Start initialization
    init();
    
    // Expose API for manual control
    window.StackWebAnimations = {
        version: '1.0.0',
        reinit: init,
        config: config
    };
    
})();
