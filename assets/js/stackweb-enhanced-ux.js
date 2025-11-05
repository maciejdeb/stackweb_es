/**
 * StackWeb Enhanced UX Components
 * Professional loading states, progress indicators, and toast notifications
 */

(function() {
    'use strict';

    // ===================================
    // SCROLL PROGRESS INDICATOR
    // ===================================
    function initScrollProgress() {
        // Create progress bar element
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress-bar';
        document.body.appendChild(progressBar);

        // Update progress on scroll
        function updateProgress() {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
            
            progressBar.style.width = Math.min(scrollPercent, 100) + '%';
        }

        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress(); // Initial call
    }

    // ===================================
    // TOAST NOTIFICATION SYSTEM
    // ===================================
    const ToastManager = {
        container: null,
        
        init() {
            if (!this.container) {
                this.container = document.createElement('div');
                this.container.className = 'toast-container';
                document.body.appendChild(this.container);
            }
        },
        
        show(options) {
            this.init();
            
            const {
                type = 'info', // success, error, info, warning
                title = '',
                message = '',
                duration = 4000
            } = options;
            
            // Create toast element
            const toast = document.createElement('div');
            toast.className = `toast toast-${type}`;
            
            // Icon based on type
            const icons = {
                success: '✓',
                error: '✕',
                info: 'i',
                warning: '!'
            };
            
            toast.innerHTML = `
                <div class="toast-icon">${icons[type]}</div>
                <div class="toast-content">
                    ${title ? `<div class="toast-title">${title}</div>` : ''}
                    <div class="toast-message">${message}</div>
                </div>
                <button class="toast-close" aria-label="Close">×</button>
            `;
            
            this.container.appendChild(toast);
            
            // Show animation
            setTimeout(() => toast.classList.add('show'), 10);
            
            // Close button
            const closeBtn = toast.querySelector('.toast-close');
            closeBtn.addEventListener('click', () => this.hide(toast));
            
            // Auto hide
            if (duration > 0) {
                setTimeout(() => this.hide(toast), duration);
            }
            
            return toast;
        },
        
        hide(toast) {
            toast.classList.remove('show');
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 300);
        },
        
        success(message, title = 'Success') {
            return this.show({ type: 'success', title, message });
        },
        
        error(message, title = 'Error') {
            return this.show({ type: 'error', title, message });
        },
        
        info(message, title = 'Info') {
            return this.show({ type: 'info', title, message });
        },
        
        warning(message, title = 'Warning') {
            return this.show({ type: 'warning', title, message });
        }
    };

    // Make ToastManager globally available
    window.Toast = ToastManager;

    // ===================================
    // BUTTON LOADING STATES
    // ===================================
    function enhanceButtons() {
        // Add loading state to buttons with data-loading attribute
        document.addEventListener('click', function(e) {
            const button = e.target.closest('[data-loading]');
            if (!button) return;
            
            // Don't add loading if already loading
            if (button.classList.contains('btn-loading')) return;
            
            // Add loading state
            button.classList.add('btn-loading');
            button.setAttribute('disabled', 'disabled');
            
            // Store original text
            const originalText = button.innerHTML;
            button.setAttribute('data-original-text', originalText);
            
            // Remove loading after specified time or default 2 seconds
            const loadingTime = parseInt(button.getAttribute('data-loading')) || 2000;
            
            setTimeout(() => {
                button.classList.remove('btn-loading');
                button.removeAttribute('disabled');
            }, loadingTime);
        });
    }

    // ===================================
    // FORM ENHANCEMENTS
    // ===================================
    function enhanceForms() {
        // Add enhanced class to form inputs
        const formInputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], textarea');
        
        formInputs.forEach(input => {
            const wrapper = document.createElement('div');
            wrapper.className = 'form-input-enhanced';
            input.parentNode.insertBefore(wrapper, input);
            wrapper.appendChild(input);
            
            // Add feedback element
            const feedback = document.createElement('div');
            feedback.className = 'form-feedback';
            wrapper.appendChild(feedback);
            
            // Real-time validation
            input.addEventListener('blur', function() {
                validateInput(this);
            });
            
            input.addEventListener('input', function() {
                // Remove error state on input
                const wrapper = this.closest('.form-input-enhanced');
                if (wrapper) {
                    wrapper.classList.remove('has-error');
                }
            });
        });
    }

    function validateInput(input) {
        const wrapper = input.closest('.form-input-enhanced');
        if (!wrapper) return;
        
        const feedback = wrapper.querySelector('.form-feedback');
        let isValid = true;
        let message = '';
        
        // Required field validation
        if (input.hasAttribute('required') && !input.value.trim()) {
            isValid = false;
            message = 'This field is required';
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                isValid = false;
                message = 'Please enter a valid email address';
            }
        }
        
        // Update UI
        if (!isValid) {
            wrapper.classList.add('has-error');
            wrapper.classList.remove('has-success');
            if (feedback) feedback.textContent = message;
        } else if (input.value) {
            wrapper.classList.remove('has-error');
            wrapper.classList.add('has-success');
            if (feedback) feedback.textContent = '';
        }
        
        return isValid;
    }

    // ===================================
    // DOMAIN SEARCH ENHANCEMENT
    // ===================================
    function enhanceDomainSearch() {
        const domainForm = document.querySelector('.domain-search-form');
        if (!domainForm) return;
        
        domainForm.addEventListener('submit', function(e) {
            const input = this.querySelector('input[name="query"]');
            const submitBtn = this.querySelector('.domain-submit-btn');
            
            if (!input.value.trim()) {
                e.preventDefault();
                Toast.error('Please enter a domain name', 'Domain Required');
                input.focus();
                return;
            }
            
            // Add loading state
            if (submitBtn) {
                submitBtn.classList.add('btn-loading');
                Toast.info('Checking domain availability...', 'Please Wait');
            }
        });
    }

    // ===================================
    // COPY TO CLIPBOARD
    // ===================================
    function initCopyToClipboard() {
        document.addEventListener('click', function(e) {
            const copyBtn = e.target.closest('[data-copy]');
            if (!copyBtn) return;
            
            const textToCopy = copyBtn.getAttribute('data-copy');
            
            // Copy to clipboard
            navigator.clipboard.writeText(textToCopy).then(() => {
                // Show feedback
                const feedback = document.createElement('div');
                feedback.className = 'copy-feedback';
                feedback.textContent = 'Copied!';
                
                copyBtn.style.position = 'relative';
                copyBtn.appendChild(feedback);
                
                setTimeout(() => feedback.classList.add('show'), 10);
                
                setTimeout(() => {
                    feedback.classList.remove('show');
                    setTimeout(() => feedback.remove(), 300);
                }, 2000);
                
                Toast.success('Copied to clipboard!');
            }).catch(() => {
                Toast.error('Failed to copy', 'Error');
            });
        });
    }

    // ===================================
    // REVEAL ON SCROLL
    // ===================================
    function initRevealOnScroll() {
        const elements = document.querySelectorAll('.reveal-on-scroll');
        if (elements.length === 0) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        elements.forEach(el => observer.observe(el));
    }

    // ===================================
    // ENHANCED CTA BUTTONS
    // ===================================
    function enhanceCTAButtons() {
        const ctaButtons = document.querySelectorAll('.primary__btn, .hero-cta-main, .bonus-cta-button');
        
        ctaButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Don't interfere with actual navigation
                if (this.getAttribute('href') && this.getAttribute('href') !== '#') {
                    return;
                }
                
                // Add ripple effect (already handled by micro-interactions)
                // Show loading state for demo purposes
                if (this.getAttribute('data-demo-loading')) {
                    e.preventDefault();
                    this.classList.add('btn-loading');
                    
                    setTimeout(() => {
                        this.classList.remove('btn-loading');
                        this.classList.add('btn-success-state');
                        Toast.success('Action completed successfully!');
                        
                        setTimeout(() => {
                            this.classList.remove('btn-success-state');
                        }, 2000);
                    }, 1500);
                }
            });
        });
    }

    // ===================================
    // FORM SUBMISSION HANDLING
    // ===================================
    function handleFormSubmissions() {
        const forms = document.querySelectorAll('form[data-enhanced]');
        
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Validate all inputs
                const inputs = this.querySelectorAll('input[required], textarea[required]');
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!validateInput(input)) {
                        isValid = false;
                    }
                });
                
                if (!isValid) {
                    Toast.error('Please fill in all required fields', 'Validation Error');
                    return;
                }
                
                // Show success message
                const submitBtn = this.querySelector('[type="submit"]');
                if (submitBtn) {
                    submitBtn.classList.add('btn-loading');
                }
                
                // Simulate submission
                setTimeout(() => {
                    if (submitBtn) {
                        submitBtn.classList.remove('btn-loading');
                        submitBtn.classList.add('btn-success-state');
                    }
                    
                    Toast.success('Your request has been submitted successfully!', 'Success');
                    
                    // Reset form after delay
                    setTimeout(() => {
                        this.reset();
                        if (submitBtn) {
                            submitBtn.classList.remove('btn-success-state');
                        }
                        
                        // Remove validation states
                        const wrappers = this.querySelectorAll('.form-input-enhanced');
                        wrappers.forEach(w => {
                            w.classList.remove('has-success', 'has-error');
                        });
                    }, 2000);
                }, 1500);
            });
        });
    }

    // ===================================
    // INITIALIZE ALL ENHANCEMENTS
    // ===================================
    function init() {
        // Check if reduced motion is preferred
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (!prefersReducedMotion) {
            initScrollProgress();
            initRevealOnScroll();
        }
        
        enhanceButtons();
        enhanceForms();
        enhanceDomainSearch();
        initCopyToClipboard();
        enhanceCTAButtons();
        handleFormSubmissions();
        
        console.log('✓ StackWeb Enhanced UX initialized');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ===================================
    // DEMO FUNCTIONS (for testing)
    // ===================================
    window.StackWebUX = {
        showToast: (type, message, title) => {
            Toast.show({ type, message, title });
        },
        showSuccess: (message) => Toast.success(message),
        showError: (message) => Toast.error(message),
        showInfo: (message) => Toast.info(message),
        showWarning: (message) => Toast.warning(message)
    };

})();
