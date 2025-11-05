// StackWeb Micro-Interactions JavaScript
(function () {
    'use strict';

    // ==========================================
    // 1. RIPPLE EFFECT ON BUTTONS
    // ==========================================

    function createRipple(event) {
        const button = event.currentTarget;

        // Don't add ripple if button is disabled
        if (button.disabled) return;

        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('stackweb-ripple-effect');

        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }

    function initRippleEffects() {
        const rippleElements = document.querySelectorAll(
            '.primary__btn, .secondary__btn, .stackweb-ripple, [data-ripple]'
        );

        rippleElements.forEach(element => {
            if (!element.classList.contains('stackweb-ripple')) {
                element.classList.add('stackweb-ripple');
            }
            element.addEventListener('click', createRipple);
        });
    }

    // ==========================================
    // 2. SCROLL PROGRESS INDICATOR
    // ==========================================

    function initScrollProgress() {
        // Create progress bar
        const progressBar = document.createElement('div');
        progressBar.className = 'stackweb-scroll-progress';
        document.body.appendChild(progressBar);

        // Update on scroll
        function updateProgress() {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;

            progressBar.style.width = scrollPercent + '%';
        }

        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress(); // Initial call
    }

    // ==========================================
    // 3. BUTTON LOADING STATES
    // ==========================================

    function setButtonLoading(button, loading = true) {
        if (loading) {
            button.classList.add('btn-loading');
            button.setAttribute('disabled', 'disabled');
            button.dataset.originalText = button.textContent;
        } else {
            button.classList.remove('btn-loading');
            button.removeAttribute('disabled');
            if (button.dataset.originalText) {
                button.textContent = button.dataset.originalText;
            }
        }
    }

    function initButtonLoadingStates() {
        // Auto-handle form submissions
        const forms = document.querySelectorAll('form');

        forms.forEach(form => {
            form.addEventListener('submit', function (e) {
                const submitButton = form.querySelector('[type="submit"]');
                if (submitButton) {
                    setButtonLoading(submitButton, true);

                    // Reset after 3 seconds if form doesn't redirect
                    setTimeout(() => {
                        setButtonLoading(submitButton, false);
                    }, 3000);
                }
            });
        });
    }

    // ==========================================
    // 4. ENHANCED TOOLTIPS
    // ==========================================

    function initTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');

        tooltipElements.forEach(element => {
            // Add ARIA attributes for accessibility
            element.setAttribute('aria-label', element.dataset.tooltip);
            element.setAttribute('role', 'tooltip');
        });
    }

    // ==========================================
    // 5. CLICK FEEDBACK FOR CARDS
    // ==========================================

    function initCardClickFeedback() {
        const cards = document.querySelectorAll(
            '.rts-pricing__single, .rts-service__single, .stackweb-pricing-card, [data-clickable-card]'
        );

        cards.forEach(card => {
            card.style.cursor = 'pointer';

            card.addEventListener('click', function (e) {
                // Don't trigger if clicking a button or link inside
                if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
                    return;
                }

                // Add click animation
                card.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 150);

                // Check if card has a link
                const link = card.querySelector('a.primary__btn, a[href]');
                if (link) {
                    setTimeout(() => {
                        link.click();
                    }, 150);
                }
            });
        });
    }

    // ==========================================
    // 6. FORM INPUT ENHANCEMENTS
    // ==========================================

    function initFormEnhancements() {
        const inputs = document.querySelectorAll('input, textarea, select');

        inputs.forEach(input => {
            // Add focus class to parent
            input.addEventListener('focus', function () {
                const parent = input.closest('.form-group, .input-group');
                if (parent) {
                    parent.classList.add('is-focused');
                }
            });

            input.addEventListener('blur', function () {
                const parent = input.closest('.form-group, .input-group');
                if (parent) {
                    parent.classList.remove('is-focused');
                }
            });

            // Add filled class when input has value
            input.addEventListener('input', function () {
                if (input.value) {
                    input.classList.add('is-filled');
                } else {
                    input.classList.remove('is-filled');
                }
            });

            // Initial check
            if (input.value) {
                input.classList.add('is-filled');
            }
        });
    }

    // ==========================================
    // 7. SMOOTH ANCHOR SCROLLING
    // ==========================================

    function initSmoothScrolling() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');

        anchorLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                const href = link.getAttribute('href');

                // Skip if it's just "#"
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();

                    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset;
                    const headerHeight = document.querySelector('header')?.offsetHeight || 0;

                    window.scrollTo({
                        top: offsetTop - headerHeight - 20,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ==========================================
    // 8. IMAGE LAZY LOADING WITH FADE
    // ==========================================

    function initImageLazyLoad() {
        const images = document.querySelectorAll('img[data-src]');

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.5s ease';

                    img.onload = () => {
                        img.style.opacity = '1';
                        img.removeAttribute('data-src');
                    };

                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // ==========================================
    // 9. COPY TO CLIPBOARD FEEDBACK
    // ==========================================

    function initCopyToClipboard() {
        const copyButtons = document.querySelectorAll('[data-copy]');

        copyButtons.forEach(button => {
            button.addEventListener('click', async function () {
                const textToCopy = button.dataset.copy;

                try {
                    await navigator.clipboard.writeText(textToCopy);

                    // Visual feedback
                    const originalText = button.textContent;
                    button.textContent = '✓ Copied!';
                    button.style.background = '#4CAF50';

                    setTimeout(() => {
                        button.textContent = originalText;
                        button.style.background = '';
                    }, 2000);
                } catch (err) {
                    console.error('Failed to copy:', err);
                }
            });
        });
    }

    // ==========================================
    // 10. KEYBOARD NAVIGATION ENHANCEMENTS
    // ==========================================

    function initKeyboardNavigation() {
        // Add visible focus indicators
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-nav');
            }
        });

        document.addEventListener('mousedown', function () {
            document.body.classList.remove('keyboard-nav');
        });

        // Add keyboard shortcuts
        document.addEventListener('keydown', function (e) {
            // Ctrl/Cmd + K for search
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                const searchInput = document.querySelector('input[type="search"], input[name="search"]');
                if (searchInput) {
                    searchInput.focus();
                }
            }
        });
    }

    // ==========================================
    // 11. NOTIFICATION SYSTEM
    // ==========================================

    function showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `stackweb-notification stackweb-notification-${type}`;
        notification.textContent = message;

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#FF0003' : '#0774FF'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            font-size: 14px;
            font-weight: 500;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        .keyboard-nav *:focus {
            outline: 3px solid #0774FF !important;
            outline-offset: 2px !important;
        }
    `;
    document.head.appendChild(style);

    // ==========================================
    // 12. PERFORMANCE MONITORING
    // ==========================================

    function monitorPerformance() {
        // Monitor long tasks
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.duration > 50) {
                        console.warn('Long task detected:', entry.duration + 'ms');
                    }
                }
            });

            try {
                observer.observe({ entryTypes: ['longtask'] });
            } catch (e) {
                // longtask not supported
            }
        }
    }

    // ==========================================
    // INITIALIZATION
    // ==========================================

    function init() {
        // Wait for DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // Initialize all micro-interactions
        initRippleEffects();
        initScrollProgress();
        initButtonLoadingStates();
        initTooltips();
        initCardClickFeedback();
        initFormEnhancements();
        initSmoothScrolling();
        initImageLazyLoad();
        initCopyToClipboard();
        initKeyboardNavigation();

        // Monitor performance in development
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            monitorPerformance();
        }

        // Mark as loaded
        document.body.classList.add('stackweb-micro-interactions-loaded');

        console.log('✓ StackWeb Micro-Interactions loaded');
    }

    // Start
    init();

    // Expose API
    window.StackWebMicroInteractions = {
        version: '1.0.0',
        showNotification: showNotification,
        setButtonLoading: setButtonLoading,
        reinit: init
    };

})();
