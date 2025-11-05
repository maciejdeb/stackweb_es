/**
 * StackWeb Professional Page Loader
 * Handles page loading states and smooth transitions
 */

(function() {
    'use strict';

    // ===================================
    // PAGE LOADER
    // ===================================
    const PageLoader = {
        loader: null,
        minDisplayTime: 500, // Minimum time to show loader (prevents flash)
        startTime: Date.now(),
        
        init() {
            // Create loader element
            this.createLoader();
            
            // Hide loader when page is fully loaded
            if (document.readyState === 'complete') {
                this.hide();
            } else {
                window.addEventListener('load', () => this.hide());
            }
            
            // Fallback: hide after max 5 seconds
            setTimeout(() => this.hide(), 5000);
        },
        
        createLoader() {
            // Add loading class to prevent scrolling
            document.documentElement.classList.add('loading');
            document.body.classList.add('loading');
            
            // Check if loader already exists
            if (document.querySelector('.page-loader')) {
                this.loader = document.querySelector('.page-loader');
                return;
            }
            
            // Create loader HTML
            const loaderHTML = `
                <div class="page-loader" role="status" aria-live="polite">
                    <div class="loader-content">
                        <img src="assets/images/logo/stackweb-logo.png" 
                             alt="StackWeb" 
                             class="loader-logo"
                             onerror="this.style.display='none'">
                        <div class="loader-spinner">
                            <div class="spinner-ring"></div>
                            <div class="spinner-ring"></div>
                        </div>
                        <div class="loader-text">
                            Loading<span class="loader-dots"></span>
                        </div>
                        <div class="loader-progress">
                            <div class="loader-progress-bar"></div>
                        </div>
                    </div>
                    <span class="sr-only">Page is loading, please wait...</span>
                </div>
            `;
            
            // Insert at beginning of body
            document.body.insertAdjacentHTML('afterbegin', loaderHTML);
            this.loader = document.querySelector('.page-loader');
        },
        
        hide() {
            if (!this.loader) return;
            
            // Calculate elapsed time
            const elapsedTime = Date.now() - this.startTime;
            const remainingTime = Math.max(0, this.minDisplayTime - elapsedTime);
            
            // Wait for minimum display time
            setTimeout(() => {
                this.loader.classList.add('loaded');
                
                // Remove loading class to restore scrolling
                document.documentElement.classList.remove('loading');
                document.body.classList.remove('loading');
                
                // Add fade-in animation to main content
                const mainContent = document.querySelector('body');
                if (mainContent) {
                    mainContent.classList.add('fade-in-content');
                }
                
                // Remove loader from DOM after transition
                setTimeout(() => {
                    if (this.loader && this.loader.parentNode) {
                        this.loader.remove();
                    }
                }, 500);
                
                console.log('✓ Page loaded successfully');
            }, remainingTime);
        },
        
        show() {
            if (this.loader) {
                this.loader.classList.remove('loaded');
                this.loader.style.display = 'flex';
            }
        }
    };

    // ===================================
    // SMOOTH PAGE TRANSITIONS
    // ===================================
    const PageTransitions = {
        init() {
            // Handle internal link clicks
            document.addEventListener('click', (e) => {
                const link = e.target.closest('a');
                
                // Check if it's an internal link
                if (!link || !link.href) return;
                if (link.target === '_blank') return;
                if (link.href.startsWith('mailto:') || link.href.startsWith('tel:')) return;
                if (link.getAttribute('data-no-transition')) return;
                
                // Check if it's same domain
                const linkUrl = new URL(link.href);
                if (linkUrl.origin !== window.location.origin) return;
                
                // Prevent default and add transition
                e.preventDefault();
                this.transitionToPage(link.href);
            });
        },
        
        transitionToPage(url) {
            // Show loader
            PageLoader.show();
            
            // Navigate after short delay
            setTimeout(() => {
                window.location.href = url;
            }, 300);
        }
    };

    // ===================================
    // LAZY LOADING IMAGES
    // ===================================
    const LazyLoader = {
        init() {
            // Use Intersection Observer for lazy loading
            if ('IntersectionObserver' in window) {
                const imageObserver = new IntersectionObserver((entries, observer) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            this.loadImage(img);
                            observer.unobserve(img);
                        }
                    });
                }, {
                    rootMargin: '50px 0px',
                    threshold: 0.01
                });
                
                // Observe all images with data-src
                document.querySelectorAll('img[data-src]').forEach(img => {
                    imageObserver.observe(img);
                });
            } else {
                // Fallback for browsers without Intersection Observer
                document.querySelectorAll('img[data-src]').forEach(img => {
                    this.loadImage(img);
                });
            }
        },
        
        loadImage(img) {
            const src = img.getAttribute('data-src');
            if (!src) return;
            
            // Create new image to preload
            const tempImg = new Image();
            tempImg.onload = () => {
                img.src = src;
                img.removeAttribute('data-src');
                img.classList.add('loaded');
            };
            tempImg.onerror = () => {
                console.warn('Failed to load image:', src);
                img.classList.add('error');
            };
            tempImg.src = src;
        }
    };

    // ===================================
    // PERFORMANCE MONITORING
    // ===================================
    const PerformanceMonitor = {
        init() {
            if (!window.performance || !window.performance.timing) return;
            
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const timing = window.performance.timing;
                    const loadTime = timing.loadEventEnd - timing.navigationStart;
                    const domReady = timing.domContentLoadedEventEnd - timing.navigationStart;
                    
                    console.log('📊 Performance Metrics:');
                    console.log(`   DOM Ready: ${domReady}ms`);
                    console.log(`   Page Load: ${loadTime}ms`);
                    
                    // Show warning if page is slow
                    if (loadTime > 3000) {
                        console.warn('⚠️ Page load time exceeds 3 seconds');
                    }
                }, 0);
            });
        }
    };

    // ===================================
    // RESOURCE PRELOADING
    // ===================================
    const ResourcePreloader = {
        init() {
            // Preload critical resources
            this.preloadCriticalImages();
            this.preloadFonts();
        },
        
        preloadCriticalImages() {
            const criticalImages = [
                'assets/images/logo/stackweb-logo.png',
                'assets/images/logo/stackweb-logo-dark.png'
            ];
            
            criticalImages.forEach(src => {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'image';
                link.href = src;
                document.head.appendChild(link);
            });
        },
        
        preloadFonts() {
            // System fonts are used, so no custom font preloading needed
            // This method is here for future use if custom fonts are added
        }
    };

    // ===================================
    // OFFLINE DETECTION
    // ===================================
    const OfflineDetector = {
        init() {
            window.addEventListener('online', () => {
                if (window.Toast) {
                    Toast.success('You are back online!', 'Connection Restored');
                }
            });
            
            window.addEventListener('offline', () => {
                if (window.Toast) {
                    Toast.warning('You are currently offline', 'No Internet Connection');
                }
            });
        }
    };

    // ===================================
    // BACK TO TOP BUTTON
    // ===================================
    const BackToTop = {
        button: null,
        
        init() {
            this.createButton();
            this.attachEvents();
        },
        
        createButton() {
            const button = document.createElement('button');
            button.className = 'back-to-top';
            button.innerHTML = '↑';
            button.setAttribute('aria-label', 'Back to top');
            button.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, #0774FF 0%, #033AA7 100%);
                color: white;
                border: none;
                border-radius: 50%;
                font-size: 24px;
                cursor: pointer;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
                z-index: 1000;
                box-shadow: 0 4px 15px rgba(7, 116, 255, 0.3);
            `;
            
            document.body.appendChild(button);
            this.button = button;
        },
        
        attachEvents() {
            // Show/hide based on scroll position
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    this.button.style.opacity = '1';
                    this.button.style.visibility = 'visible';
                } else {
                    this.button.style.opacity = '0';
                    this.button.style.visibility = 'hidden';
                }
            }, { passive: true });
            
            // Scroll to top on click
            this.button.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
            
            // Hover effect
            this.button.addEventListener('mouseenter', () => {
                this.button.style.transform = 'translateY(-5px)';
                this.button.style.boxShadow = '0 6px 20px rgba(7, 116, 255, 0.4)';
            });
            
            this.button.addEventListener('mouseleave', () => {
                this.button.style.transform = 'translateY(0)';
                this.button.style.boxShadow = '0 4px 15px rgba(7, 116, 255, 0.3)';
            });
        }
    };

    // ===================================
    // INITIALIZE ALL FEATURES
    // ===================================
    function init() {
        // Check if reduced motion is preferred
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        // Always init page loader
        PageLoader.init();
        
        // Init other features
        if (!prefersReducedMotion) {
            PageTransitions.init();
        }
        
        LazyLoader.init();
        PerformanceMonitor.init();
        ResourcePreloader.init();
        OfflineDetector.init();
        BackToTop.init();
        
        console.log('✓ StackWeb Page Loader initialized');
    }

    // Initialize immediately (before DOM ready for loader)
    init();

    // Make PageLoader globally available
    window.PageLoader = PageLoader;

})();
