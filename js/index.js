class WebsiteController {
    constructor() {
        this.observers = new Map();
        this.throttledHandlers = new Map();
        this.isInitialized = false;
        this.config = {
            loaderDelay: 800,
            scrollRevealThreshold: 0.2,
            carouselInterval: 5000,
            swipeThreshold: 50,
            backToTopThreshold: 300,
            navbarShrinkThreshold: 50
        };

        this.init();
    }

    // ===== INITIALIZATION =====
    init() {
        if (this.isInitialized) return;
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeComponents(), { once: true });
        } else {
            this.initializeComponents();
        }
    }

    initializeComponents() {
        if (this.isInitialized) return;
        this.isInitialized = true;
        this.setupLoader();
        this.setupScrollAnimations();
        this.setupNavigation();
        this.setupCarousel();
        this.setupBackToTop();
        this.setupDropdowns();
        this.setupModals();
        this.setupPreloader();
        this.setupPerformanceOptimizations();
        this.setupNewsletterForm();
    }

    // ===== UTILITY FUNCTIONS =====
    throttle(func, limit) {
        if (this.throttledHandlers.has(func)) {
            return this.throttledHandlers.get(func);
        }

        let lastCall = 0;
        const throttledFunc = (...args) => {
            const now = performance.now();
            if (now - lastCall >= limit) {
                func.apply(this, args);
                lastCall = now;
            }
        };

        this.throttledHandlers.set(func, throttledFunc);
        return throttledFunc;
    }

    debounce(func, wait) {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    // ===== LOADER SETUP =====
    setupLoader() {
        const loaderOverlay = document.querySelector('.loader-overlay');

        if (document.readyState === 'complete') {
            this.activateAnimations();
        } else {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    loaderOverlay?.classList.add('fade-out');
                    this.activateAnimations();
                }, this.config.loaderDelay);
            }, { once: true });
        }
    }

    activateAnimations() {
        const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in, .section-title, .reveal');
        requestAnimationFrame(() => {
            elements.forEach(element => {
                element.classList.add('visible', 'active');
            });
        });
    }

    // ===== SCROLL ANIMATIONS =====
    setupScrollAnimations() {
        const observerOptions = {
            threshold: this.config.scrollRevealThreshold,
            rootMargin: '-50px 0px'
        };

        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-visible', 'active');
                    animationObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const elementsToAnimate = document.querySelectorAll('.reveal, .fade-in, .section-title, .card, .testimonial-item, .about-preview, .cta');
        elementsToAnimate.forEach(element => animationObserver.observe(element));

        this.observers.set('animation', animationObserver);
    }

    // ===== NAVIGATION =====
    setupNavigation() {
        this.setupSmoothScrolling();
        this.setupNavbarShrink();
        this.setupActiveNavigation();
        this.setupMobileNavigation();
    }

    setupSmoothScrolling() {
        document.addEventListener('click', (e) => {
            const anchor = e.target.closest('a[href^="#"]');
            if (!anchor) return;

            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            if (targetId === '#' || targetId === '#top') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            const target = document.querySelector(targetId);
            if (!target) return;

            const navbar = document.querySelector('.navbar');
            const navbarHeight = navbar?.offsetHeight ?? 80;
            const offsetTop = target.offsetTop - navbarHeight;

            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }, { passive: true });
    }

    setupNavbarShrink() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        const handleScroll = this.throttle(() => {
            const shouldShrink = window.scrollY > this.config.navbarShrinkThreshold;
            navbar.classList.toggle('navbar-shrink', shouldShrink);
            navbar.classList.toggle('navbar-sticky', shouldShrink);
        }, 16);

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    setupActiveNavigation() {
        const updateActiveNavLink = this.throttle(() => {
            const scrollPosition = window.scrollY + 100;
            const sections = document.querySelectorAll('section[id], header[id]');

            let activeSection = null;
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (sectionId && scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    activeSection = sectionId;
                }
            });

            document.querySelectorAll('.navbar .nav-link').forEach(link => {
                link.classList.remove('active');
                if (activeSection && link.getAttribute('href') === `#${activeSection}`) {
                    link.classList.add('active');
                }
            });
        }, 16);

        window.addEventListener('scroll', updateActiveNavLink, { passive: true });
        updateActiveNavLink();
    }

    setupMobileNavigation() {
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (!navbarToggler || !navbarCollapse) return;

        // Initialize Bootstrap collapse if available
        if (typeof bootstrap !== 'undefined') {
            const collapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });

            navbarToggler.addEventListener('click', (e) => {
                e.stopPropagation();
                collapse.toggle();
                navbarToggler.setAttribute('aria-expanded', navbarCollapse.classList.contains('show'));
            });
        } else {
            // Fallback for non-Bootstrap environments
            navbarToggler.addEventListener('click', (e) => {
                e.stopPropagation();
                navbarCollapse.classList.toggle('show');
                navbarToggler.setAttribute('aria-expanded', navbarCollapse.classList.contains('show'));
            });
        }

        // Close on nav link click (mobile)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 991 && navbarCollapse.classList.contains('show')) {
                    if (typeof bootstrap !== 'undefined') {
                        bootstrap.Collapse.getInstance(navbarCollapse)?.hide();
                    } else {
                        navbarCollapse.classList.remove('show');
                    }
                    navbarToggler.setAttribute('aria-expanded', 'false');
                }
            });
        });

        // Close on outside click (mobile)
        document.addEventListener('click', (e) => {
            if (
                !navbarToggler.contains(e.target) &&
                !navbarCollapse.contains(e.target) &&
                navbarCollapse.classList.contains('show')
            ) {
                if (typeof bootstrap !== 'undefined') {
                    bootstrap.Collapse.getInstance(navbarCollapse)?.hide();
                } else {
                    navbarCollapse.classList.remove('show');
                }
                navbarToggler.setAttribute('aria-expanded', 'false');
            }
        });

        // Handle resize
        window.addEventListener('resize', this.debounce(() => {
            if (window.innerWidth > 991 && navbarCollapse.classList.contains('show')) {
                if (typeof bootstrap !== 'undefined') {
                    bootstrap.Collapse.getInstance(navbarCollapse)?.hide();
                } else {
                    navbarCollapse.classList.remove('show');
                }
                navbarToggler.setAttribute('aria-expanded', 'false');
            }
        }, 250));
    }

    // ===== CAROUSEL FUNCTIONALITY =====
    setupCarousel() {
        const testimonialCarousel = document.getElementById('testimonialCarousel');
        if (!testimonialCarousel || typeof bootstrap === 'undefined') return;

        const carousel = new bootstrap.Carousel(testimonialCarousel, {
            interval: this.config.carouselInterval,
            wrap: true,
            keyboard: true,
            pause: 'hover'
        });

        this.setupCarouselSwipe(testimonialCarousel, carousel);

        // Initialize main image slider carousel
        const imageSlider = document.getElementById('imageSlider');
        if (imageSlider && typeof bootstrap !== 'undefined') {
            const imageSliderCarousel = new bootstrap.Carousel(imageSlider, {
                interval: this.config.carouselInterval,
                wrap: true,
                keyboard: true,
                pause: 'hover'
            });
            this.setupCarouselSwipe(imageSlider, imageSliderCarousel);
        }
    }

    setupCarouselSwipe(carousel, bootstrapCarousel) {
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, endX, bootstrapCarousel);
        }, { passive: true });
    }

    handleSwipe(startX, endX, carousel) {
        const swipeDistance = endX - startX;
        if (swipeDistance < -this.config.swipeThreshold) {
            carousel.next();
        } else if (swipeDistance > this.config.swipeThreshold) {
            carousel.prev();
        }
    }

    // ===== BACK TO TOP BUTTON =====
    setupBackToTop() {
        let backToTopBtn = document.querySelector('.back-to-top-btn');
        if (!backToTopBtn) {
            backToTopBtn = this.createBackToTopButton();
        }
        const handleScroll = this.throttle(() => {
            backToTopBtn.classList.toggle('show', window.scrollY > this.config.backToTopThreshold);
        }, 16);

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    createBackToTopButton() {
        const button = document.createElement('button');
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.className = 'back-to-top-btn';
        button.setAttribute('aria-label', 'Back to top');
        button.setAttribute('type', 'button');
        document.body.appendChild(button);
        return button;
    }

    // ===== DROPDOWN FUNCTIONALITY =====
    setupDropdowns() {
        const dropdowns = document.querySelectorAll('.navbar .dropdown');

        dropdowns.forEach(dropdown => {
            const toggle = dropdown.querySelector('.nav-link, .dropdown-toggle');
            const menu = dropdown.querySelector('.dropdown-menu');
            if (!toggle || !menu) return;

            const showMenu = (e) => {
                e.preventDefault();
                e.stopPropagation();
                document.querySelectorAll('.navbar .dropdown-menu.show').forEach(m => {
                    if (m !== menu) m.classList.remove('show');
                });
                menu.classList.toggle('show');
                toggle.setAttribute('aria-expanded', menu.classList.contains('show'));
            };

            // Handle click for all devices
            toggle.addEventListener('click', showMenu);

            // Handle touch specifically for smartphones (≤ 576px)
            toggle.addEventListener('touchstart', (e) => {
                if (window.innerWidth <= 576) {
                    e.preventDefault();
                    e.stopPropagation();
                    showMenu(e);
                }
            }, { passive: false });

            // Store listeners for cleanup
            this.observers.set(`dropdown-${dropdown.id || Math.random()}`, { dropdown, showMenu });
        });

        // Close dropdowns on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar .dropdown')) {
                document.querySelectorAll('.navbar .dropdown-menu.show').forEach(menu => {
                    menu.classList.remove('show');
                });
                document.querySelectorAll('.navbar .dropdown-toggle').forEach(toggle => {
                    toggle.setAttribute('aria-expanded', 'false');
                });
            }
        });

        // Close dropdowns on outside touch, optimized for smartphones
        document.addEventListener('touchstart', (e) => {
            if (window.innerWidth <= 576 && !e.target.closest('.navbar .dropdown')) {
                document.querySelectorAll('.navbar .dropdown-menu.show').forEach(menu => {
                    menu.classList.remove('show');
                });
                document.querySelectorAll('.navbar .dropdown-toggle').forEach(toggle => {
                    toggle.setAttribute('aria-expanded', 'false');
                });
            }
        }, { passive: false });
    }

    // ===== MODAL FUNCTIONALITY =====
    setupModals() {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-bs-toggle="modal"]');
            if (!trigger || typeof bootstrap === 'undefined') return;

            const targetSelector = trigger.getAttribute('data-bs-target');
            const modal = document.querySelector(targetSelector);
            if (modal) {
                const bsModal = new bootstrap.Modal(modal);
                bsModal.show();
            }
        });
    }

    // ===== PRELOADER =====
    setupPreloader() {
        const preloader = document.querySelector('.preloader');
        if (!preloader) return;

        const hideLoader = () => {
            preloader.classList.add('preloader-hide');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600);
        };

        if (document.readyState === 'complete') {
            hideLoader();
        } else {
            window.addEventListener('load', hideLoader, { once: true });
        }
    }

    // ===== PERFORMANCE OPTIMIZATIONS =====
    setupPerformanceOptimizations() {
        this.setupLazyLoading();
        this.setupPreloadCriticalResources();
        this.setupResizeHandler();
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        if (!('IntersectionObserver' in window)) {
            images.forEach(img => {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
            });
            return;
        }

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
        this.observers.set('lazyImages', imageObserver);
    }

    setupPreloadCriticalResources() {
        const criticalImages = document.querySelectorAll('img[data-critical="true"]');
        criticalImages.forEach(img => {
            const src = img.src || img.dataset.src;
            if (src) {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'image';
                link.href = src;
                document.head.appendChild(link);
            }
        });
    }

    setupResizeHandler() {
        window.addEventListener('resize', this.debounce(() => {
            window.dispatchEvent(new CustomEvent('optimizedResize'));
        }, 250));
    }

    // ===== NEWSLETTER FORM =====
    setupNewsletterForm() {
        const form = document.getElementById('footerNewsletterForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            const msg = document.getElementById('footerNewsletterMsg');
            if (!emailInput || !msg) return;

            const email = emailInput.value.trim();
            if (email && /@/.test(email)) {
                msg.innerHTML = '<span class="text-success"><i class="fas fa-check-circle"></i> Thank you for subscribing!</span>';
                form.reset();
            } else {
                msg.innerHTML = '<span class="text-danger"><i class="fas fa-exclamation-circle"></i> Please enter a valid email.</span>';
            }
        });
    }

    // ===== CLEANUP =====
    destroy() {
        this.observers.forEach((observer, key) => {
            if (typeof observer.disconnect === 'function') {
                observer.disconnect();
            } else if (key.startsWith('dropdown-')) {
                const { dropdown, showMenu } = observer;
                dropdown.removeEventListener('click', showMenu);
                dropdown.removeEventListener('touchstart', showMenu);
            }
        });
        this.observers.clear();
        this.throttledHandlers.clear();
        this.isInitialized = false;
    }
}
// ===== INITIALIZATION =====
if (!window.websiteController) {
    window.websiteController = new WebsiteController();
}

// ===== ADDITIONAL UTILITIES =====
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function scrollToElement(element, offset = 0) {
    if (!element) return;
    window.scrollTo({
        top: element.offsetTop - offset,
        behavior: 'smooth'
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = WebsiteController;
}