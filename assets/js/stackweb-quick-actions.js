/**
 * StackWeb Quick Actions Menu
 * Floating action buttons for quick access to key features
 */

(function() {
    'use strict';

    const QuickActions = {
        container: null,
        toggle: null,
        isOpen: false,
        
        // Configuration
        config: {
            actions: {
                en: [
                    { icon: '💬', text: 'Live Chat', url: '#', class: 'chat', tooltip: 'Chat with us now' },
                    { icon: '📧', text: 'Email Us', url: 'contact.html', class: 'email', tooltip: 'Send us an email' },
                    { icon: '📞', text: 'Call Us', url: 'tel:+441234567890', class: 'phone', tooltip: 'Call us directly' },
                    { icon: '❓', text: 'Help Center', url: 'help/', class: 'support', tooltip: 'Browse help articles' }
                ],
                pl: [
                    { icon: '💬', text: 'Czat na żywo', url: '#', class: 'chat', tooltip: 'Porozmawiaj z nami' },
                    { icon: '📧', text: 'Email', url: 'contact.html', class: 'email', tooltip: 'Wyślij nam email' },
                    { icon: '📞', text: 'Zadzwoń', url: 'tel:+48123456789', class: 'phone', tooltip: 'Zadzwoń do nas' },
                    { icon: '❓', text: 'Pomoc', url: 'help/', class: 'support', tooltip: 'Centrum pomocy' }
                ],
                de: [
                    { icon: '💬', text: 'Live-Chat', url: '#', class: 'chat', tooltip: 'Chatten Sie mit uns' },
                    { icon: '📧', text: 'E-Mail', url: 'contact.html', class: 'email', tooltip: 'Senden Sie uns eine E-Mail' },
                    { icon: '📞', text: 'Anrufen', url: 'tel:+491234567890', class: 'phone', tooltip: 'Rufen Sie uns an' },
                    { icon: '❓', text: 'Hilfe', url: 'help/', class: 'support', tooltip: 'Hilfezentrum' }
                ],
                es: [
                    { icon: '💬', text: 'Chat en vivo', url: '#', class: 'chat', tooltip: 'Chatea con nosotros' },
                    { icon: '📧', text: 'Email', url: 'contact.html', class: 'email', tooltip: 'Envíanos un email' },
                    { icon: '📞', text: 'Llamar', url: 'tel:+34123456789', class: 'phone', tooltip: 'Llámanos' },
                    { icon: '❓', text: 'Ayuda', url: 'help/', class: 'support', tooltip: 'Centro de ayuda' }
                ]
            }
        },
        
        init() {
            this.detectLanguage();
            this.createMenu();
            this.attachEvents();
            console.log('✓ Quick Actions menu initialized');
        },
        
        detectLanguage() {
            // Detect language from HTML lang attribute or URL
            const htmlLang = document.documentElement.lang || 'en';
            const urlLang = window.location.pathname.includes('-pl') ? 'pl' :
                           window.location.pathname.includes('-de') ? 'de' :
                           window.location.pathname.includes('-es') ? 'es' : 'en';
            
            this.currentLang = urlLang || htmlLang.split('-')[0] || 'en';
            
            // Fallback to English if language not found
            if (!this.config.actions[this.currentLang]) {
                this.currentLang = 'en';
            }
        },
        
        createMenu() {
            // Check if menu already exists
            if (document.querySelector('.quick-actions')) {
                return;
            }
            
            const actions = this.config.actions[this.currentLang];
            
            // Create container
            const container = document.createElement('div');
            container.className = 'quick-actions';
            container.setAttribute('role', 'navigation');
            container.setAttribute('aria-label', 'Quick actions menu');
            
            // Create menu
            const menu = document.createElement('div');
            menu.className = 'quick-actions-menu';
            
            // Create action buttons
            actions.forEach(action => {
                const button = document.createElement('a');
                button.href = action.url;
                button.className = `quick-action-btn ${action.class}`;
                button.setAttribute('data-tooltip', action.tooltip);
                button.setAttribute('aria-label', action.text);
                
                // Add live chat indicator for chat button
                if (action.class === 'chat') {
                    const indicator = document.createElement('span');
                    indicator.className = 'live-chat-indicator';
                    button.style.position = 'relative';
                    button.appendChild(indicator);
                }
                
                button.innerHTML += `
                    <span class="quick-action-icon">${action.icon}</span>
                    <span class="quick-action-text">${action.text}</span>
                `;
                
                menu.appendChild(button);
            });
            
            // Create toggle button
            const toggle = document.createElement('button');
            toggle.className = 'quick-actions-toggle';
            toggle.setAttribute('aria-label', 'Toggle quick actions menu');
            toggle.setAttribute('aria-expanded', 'false');
            
            // Assemble menu
            container.appendChild(menu);
            container.appendChild(toggle);
            
            // Add to page
            document.body.appendChild(container);
            
            this.container = container;
            this.toggle = toggle;
        },
        
        attachEvents() {
            // Toggle menu
            this.toggle.addEventListener('click', () => this.toggleMenu());
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (this.isOpen && !this.container.contains(e.target)) {
                    this.closeMenu();
                }
            });
            
            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.closeMenu();
                }
            });
            
            // Handle action clicks
            const actionButtons = this.container.querySelectorAll('.quick-action-btn');
            actionButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const href = button.getAttribute('href');
                    
                    // Handle live chat
                    if (button.classList.contains('chat')) {
                        e.preventDefault();
                        this.openLiveChat();
                    }
                    
                    // Track action
                    this.trackAction(button.classList[1]);
                    
                    // Close menu after action
                    setTimeout(() => this.closeMenu(), 300);
                });
            });
            
            // Auto-hide on scroll down, show on scroll up
            let lastScrollTop = 0;
            window.addEventListener('scroll', () => {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                if (scrollTop > lastScrollTop && scrollTop > 300) {
                    // Scrolling down
                    this.container.style.transform = 'translateY(150px)';
                    this.container.style.opacity = '0.3';
                } else {
                    // Scrolling up
                    this.container.style.transform = 'translateY(0)';
                    this.container.style.opacity = '1';
                }
                
                lastScrollTop = scrollTop;
            }, { passive: true });
        },
        
        toggleMenu() {
            if (this.isOpen) {
                this.closeMenu();
            } else {
                this.openMenu();
            }
        },
        
        openMenu() {
            this.container.classList.add('active');
            this.toggle.classList.add('active');
            this.toggle.setAttribute('aria-expanded', 'true');
            this.isOpen = true;
        },
        
        closeMenu() {
            this.container.classList.remove('active');
            this.toggle.classList.remove('active');
            this.toggle.setAttribute('aria-expanded', 'false');
            this.isOpen = false;
        },
        
        openLiveChat() {
            // Show toast notification
            if (window.Toast) {
                Toast.info('Live chat will open here', 'Coming Soon');
            }
            
            // In production, this would open your live chat widget
            // Example: window.LiveChat.open();
            console.log('Opening live chat...');
        },
        
        trackAction(actionType) {
            // Track user interactions for analytics
            console.log('Quick action clicked:', actionType);
            
            // In production, send to analytics
            // Example: gtag('event', 'quick_action', { action_type: actionType });
        }
    };

    // ===================================
    // ENHANCED BACK TO TOP BUTTON
    // ===================================
    const BackToTopEnhanced = {
        button: null,
        
        init() {
            // Check if back-to-top already exists from page-loader.js
            this.button = document.querySelector('.back-to-top');
            
            if (this.button) {
                this.enhanceExisting();
            }
        },
        
        enhanceExisting() {
            // Add visible class based on scroll
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    this.button.classList.add('visible');
                } else {
                    this.button.classList.remove('visible');
                }
            }, { passive: true });
        }
    };

    // ===================================
    // KEYBOARD SHORTCUTS
    // ===================================
    const KeyboardShortcuts = {
        init() {
            document.addEventListener('keydown', (e) => {
                // Ctrl/Cmd + K to open quick actions
                if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                    e.preventDefault();
                    QuickActions.toggleMenu();
                }
                
                // Ctrl/Cmd + / to open help
                if ((e.ctrlKey || e.metaKey) && e.key === '/') {
                    e.preventDefault();
                    window.location.href = 'help/';
                }
            });
        }
    };

    // ===================================
    // MOBILE OPTIMIZATION
    // ===================================
    const MobileOptimization = {
        init() {
            // Detect mobile device
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
            if (isMobile) {
                // Add compact mode on mobile
                const quickActions = document.querySelector('.quick-actions');
                if (quickActions) {
                    quickActions.classList.add('compact');
                }
                
                // Prevent menu from staying open on orientation change
                window.addEventListener('orientationchange', () => {
                    QuickActions.closeMenu();
                });
            }
        }
    };

    // ===================================
    // INITIALIZE
    // ===================================
    function init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                QuickActions.init();
                BackToTopEnhanced.init();
                KeyboardShortcuts.init();
                MobileOptimization.init();
            });
        } else {
            QuickActions.init();
            BackToTopEnhanced.init();
            KeyboardShortcuts.init();
            MobileOptimization.init();
        }
    }

    // Initialize
    init();

    // Make QuickActions globally available
    window.QuickActions = QuickActions;

})();
