// InfitecBuild
class InfitecBuild {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navbarToggler = document.querySelector('.navbar-toggler');
        this.loaderOverlay = document.querySelector('.loader-overlay');
        this.backToTopBtn = null;
        this.projectItems = document.querySelectorAll('.project-card');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.socialIcons = document.querySelectorAll('.social-icons a, .navbar-icons a');

        // Initialize Gallery
        this.gallery = new ModernGallery({
            itemSelector: '.project-card',
            containerSelector: '.projects-main .row',
            loadMoreBtnId: 'loadMoreBtn'
        });

        this.init();
    }

    init() {
        this.setupBackToTopButton();
        this.setupEventListeners();
        this.setupIntersectionObserver();
        this.setupSocialIcons();
        this.hideLoader();
    }

    setupBackToTopButton() {
        // Create back-to-top button
        this.backToTopBtn = document.createElement('button');
        this.backToTopBtn.className = 'back-to-top-btn';
        this.backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        this.backToTopBtn.setAttribute('aria-label', 'Back to top');
        document.body.appendChild(this.backToTopBtn);
    }

    setupEventListeners() {
        // Smooth scrolling for nav links
        document.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href !== '#') {
                    const target = document.querySelector(href) || document.querySelector(href.split('#')[1]);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    } else {
                        window.location.href = href;
                    }
                    // Close mobile menu if open
                    if (this.navbarToggler && this.navbarToggler.getAttribute('aria-expanded') === 'true') {
                        this.navbarToggler.click();
                    }
                }
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', utils.debounce(() => {
            this.handleScroll();
        }, 100));

        // Back-to-top button click
        this.backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Keyboard navigation for social icons
        this.socialIcons.forEach(icon => {
            icon.setAttribute('tabindex', '0');
            icon.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    icon.click();
                }
            });
        });

        // CTA button animation
        const ctaButton = document.querySelector('.cta-section .btn');
        if (ctaButton) {
            ctaButton.addEventListener('click', () => {
                ctaButton.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    ctaButton.style.transform = '';
                }, 150);
            });
        }
    }

    setupIntersectionObserver() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '50px'
            });

            this.projectItems.forEach(item => {
                observer.observe(item);
            });

            // Observe hero section
            const heroSection = document.querySelector('.projects-hero');
            if (heroSection) {
                observer.observe(heroSection);
            }
        } else {
            // Fallback
            this.projectItems.forEach(item => item.classList.add('fade-in'));
            const heroSection = document.querySelector('.projects-hero');
            if (heroSection) heroSection.classList.add('fade-in');
        }
    }

    setupSocialIcons() {
        this.socialIcons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'translateY(-3px) scale(1.1)';
            });
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = '';
            });
        });
    }

    handleScroll() {
        // Navbar scroll effect
        if (window.scrollY > 50) {
            this.navbar.classList.add('scrolled');
            this.backToTopBtn.classList.add('show');
        } else {
            this.navbar.classList.remove('scrolled');
            this.backToTopBtn.classList.remove('show');
        }
    }

    hideLoader() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                if (this.loaderOverlay) {
                    this.loaderOverlay.classList.add('fade-out');
                    setTimeout(() => {
                        this.loaderOverlay.style.display = 'none';
                    }, 400);
                }
            }, 1000);
        });
    }
}

//class to work with project cards
class ModernGallery {
    constructor(config = {}) {
        this.itemSelector = config.itemSelector || '.gallery-item';
        this.containerSelector = config.containerSelector || '.gallery-grid';
        this.loadMoreBtnId = config.loadMoreBtnId || 'loadMoreBtn';

        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.galleryItems = document.querySelectorAll(this.itemSelector);
        this.loadMoreBtn = document.getElementById(this.loadMoreBtnId);
        this.modal = null;
        this.currentFilter = 'all';
        this.visibleItems = 6;
        this.itemsPerLoad = 3;

        this.init();
    }

    init() {
        this.setupModal();
        this.setupEventListeners();
        this.setupIntersectionObserver();
        this.setupLazyLoading();
        this.hideExtraItems();
        this.updateLoadMoreButton();
    }

    setupModal() {
        this.modal = document.createElement('div');
        this.modal.className = 'gallery-modal';
        this.modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--gradient-overlay);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: var(--z-modal);
            opacity: 0;
            transition: opacity var(--transition-default);
            overflow-y: auto;
            padding: var(--space-xl);
        `;
        this.modal.innerHTML = `
            <div class="modal-content" style="
                background: var(--light-color);
                border-radius: var(--radius-xl);
                box-shadow: var(--shadow-xl);
                max-width: 600px;
                width: 100%;
                padding: var(--space-lg);
                transform: scale(0.8);
                transition: transform var(--transition-default);
            ">
                <button class="modal-close" style="
                    position: absolute;
                    top: var(--space-md);
                    right: var(--space-md);
                    background: none;
                    border: none;
                    font-size: var(--fs-lg);
                    color: var(--text-primary);
                    cursor: pointer;
                    transition: color var(--transition-default);
                ">×</button>
                <img class="modal-image" style="
                    width: 100%;
                    height: 300px;
                    object-fit: cover;
                    border-radius: var(--radius-md);
                    margin-bottom: var(--space-md);
                " src="" alt="">
                <h2 class="modal-title" style="
                    font-size: var(--fs-2xl);
                    color: var(--primary-color);
                    margin-bottom: var(--space-sm);
                "></h2>
                <span class="modal-category" style="
                    display: inline-block;
                    padding: var(--space-xs) var(--space-md);
                    background: var(--gradient-primary);
                    color: var(--light-color);
                    font-size: var(--fs-sm);
                    border-radius: var(--radius-full);
                    margin-bottom: var(--space-sm);
                "></span>
                <p class="modal-description" style="
                    color: var(--text-secondary);
                    margin-bottom: var(--space-md);
                "></p>
                <div class="modal-meta" style="
                    font-size: var(--fs-sm);
                    color: var(--text-muted);
                "></div>
            </div>
        `;
        document.body.appendChild(this.modal);

        this.modal.querySelector('.modal-close').addEventListener('click', () => {
            this.closeModal();
        });

        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.style.display === 'flex') {
                this.closeModal();
            }
        });
    }

    setupEventListeners() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleFilterClick(e.target.closest('.filter-btn'));
            });
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleFilterClick(button);
                }
            });
        });

        if (this.loadMoreBtn) {
            this.loadMoreBtn.addEventListener('click', () => {
                this.loadMoreItems();
            });
        }

        this.galleryItems.forEach(item => {
            item.setAttribute('tabindex', '0');
            item.addEventListener('click', () => {
                this.handleCardClick(item);
            });
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleCardClick(item);
                }
            });
        });

        window.addEventListener('resize', utils.debounce(() => {
            this.handleResize();
        }, 250));
    }

    setupIntersectionObserver() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '50px'
            });

            this.galleryItems.forEach(item => {
                observer.observe(item);
            });
        } else {
            this.galleryItems.forEach(item => item.classList.add('fade-in'));
        }
    }

    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '100px'
            });

            this.galleryItems.forEach(item => {
                const img = item.querySelector('.project-img img');
                if (img && img.src) {
                    img.dataset.src = img.src;
                    img.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%23f0f0f0"/><text x="300" y="200" text-anchor="middle" fill="%23999" font-family="Arial" font-size="16">Loading...</text></svg>';
                    imageObserver.observe(img);
                }
            });
        }
    }

    handle889FilterClick(button) {
        if (!button) return;
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        this.currentFilter = button.dataset.filter;
        this.filterItems(this.currentFilter);
        this.visibleItems = 6;
        this.updateItemVisibility();
        this.updateLoadMoreButton();
        this.scrollToGallery();
    }

    filterItems(filter) {
        this.galleryItems.forEach((item, index) => {
            const category = item.dataset.category || 'other';
            const shouldShow = filter === 'all' || category === filter;

            if (shouldShow) {
                item.classList.remove('hidden');
                setTimeout(() => {
                    item.classList.add('zoom-in');
                }, index * 100);
            } else {
                item.classList.add('hidden');
                item.classList.remove('zoom-in');
            }
        });
    }

    hideExtraItems() {
        const visibleItems = this.getVisibleItems();
        visibleItems.forEach((item, index) => {
            item.style.display = index < this.visibleItems ? 'block' : 'none';
        });
    }

    updateItemVisibility() {
        const visibleItems = this.getVisibleItems();
        visibleItems.forEach((item, index) => {
            if (index < this.visibleItems) {
                item.style.display = 'block';
                if (index >= this.visibleItems - this.itemsPerLoad) {
                    setTimeout(() => {
                        item.classList.add('fade-in');
                    }, (index - (this.visibleItems - this.itemsPerLoad)) * 150);
                }
            } else {
                item.style.display = 'none';
            }
        });
    }

    getVisibleItems() {
        return Array.from(this.galleryItems).filter(item =>
            !item.classList.contains('hidden')
        );
    }

    loadMoreItems() {
        this.visibleItems += this.itemsPerLoad;
        this.updateItemVisibility();
        this.updateLoadMoreButton();

        if (this.loadMoreBtn) {
            this.loadMoreBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.loadMoreBtn.style.transform = 'scale(1)';
            }, 150);
        }
    }

    updateLoadMoreButton() {
        if (!this.loadMoreBtn) return;
        const visibleItems = this.getVisibleItems();
        const hasMoreItems = this.visibleItems < visibleItems.length;

        this.loadMoreBtn.style.display = hasMoreItems ? 'flex' : 'none';

        const buttonText = this.loadMoreBtn.querySelector('span');
        if (buttonText) {
            const remainingItems = visibleItems.length - this.visibleItems;
            buttonText.textContent = hasMoreItems ? `Load More (${remainingItems})` : 'Load More';
        }
    }

    handleCardClick(item) {
        item.style.transform = 'scale(0.98)';
        setTimeout(() => {
            item.style.transform = '';
        }, 150);

        this.showCardDetails(item);
    }

    showCardDetails(item) {
        const img = item.querySelector('.project-img img');
        const title = item.querySelector('.project-title').textContent;
        const description = item.querySelector('.project-desc').textContent;
        const category = item.dataset.category || 'other';
        const meta = item.querySelector('.project-meta').innerHTML;

        this.modal.querySelector('.modal-image').src = img.src;
        this.modal.querySelector('.modal-image').alt = title;
        this.modal.querySelector('.modal-title').textContent = title;
        this.modal.querySelector('.modal-category').textContent = category;
        this.modal.querySelector('.modal-description').textContent = description;
        this.modal.querySelector('.modal-meta').innerHTML = meta;

        this.modal.style.display = 'flex';
        setTimeout(() => {
            this.modal.style.opacity = '1';
            this.modal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 10);
    }

    closeModal() {
        this.modal.style.opacity = '0';
        this.modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
        setTimeout(() => {
            this.modal.style.display = 'none';
        }, 300);
    }

    scrollToGallery() {
        const galleryContainer = document.querySelector(this.containerSelector);
        if (galleryContainer) {
            galleryContainer.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    handleResize() {
        this.updateItemVisibility();
    }

    addItem(itemData) {
        const galleryContainer = document.querySelector(this.containerSelector);
        if (!galleryContainer) return;
        const newItem = this.createGalleryItem(itemData);
        galleryContainer.appendChild(newItem);
        this.galleryItems = document.querySelectorAll(this.itemSelector);

        this.setupLazyLoadingForItem(newItem);
        this.setupIntersectionObserverForItem(newItem);
        this.setupCardEvents(newItem);
        this.updateLoadMoreButton();
    }

    setupLazyLoadingForItem(item) {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '100px'
            });

            const img = item.querySelector('.project-img img');
            if (img && img.src) {
                img.dataset.src = img.src;
                img.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%23f0f0f0"/><text x="300" y="200" text-anchor="middle" fill="%23999" font-family="Arial" font-size="16">Loading...</text></svg>';
                imageObserver.observe(img);
            }
        }
    }

    setupIntersectionObserverForItem(item) {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '50px'
            });
            observer.observe(item);
        } else {
            item.classList.add('fade-in');
        }
    }

    setupCardEvents(item) {
        item.setAttribute('tabindex', '0');
        item.addEventListener('click', () => {
            this.handleCardClick(item);
        });
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.handleCardClick(item);
            }
        });
    }

    createGalleryItem(data) {
        const item = document.createElement('div');
        item.className = 'col-md-6 col-lg-4';
        item.innerHTML = `
            <div class="project-card shadow-sm" tabindex="0" data-category="${data.category}">
                <div class="project-img">
                    <img src="${data.image}" alt="${data.title}" class="img-fluid">
                </div>
                <div class="project-body">
                    <h3 class="project-title">${data.title}</h3>
                    <p class="project-desc">${data.description}</p>
                    <div class="project-meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${data.location}</span>
                        <span><i class="fas fa-calendar"></i> ${data.date}</span>
                    </div>
                </div>
            </div>
        `;
        return item;
    }
}

// Utility functions
const utils = {
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    },

    getDeviceType() {
        const width = window.innerWidth;
        if (width < 480) return 'mobile';
        if (width < 768) return 'tablet';
        return 'desktop';
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        const website = new InfitecBuild();

        //performance monitoring
        if ('performance' in window) {
            window.addEventListener('load', () => {
                const loadTime = performance.now();
                console.log(`Website loaded in ${Math.round(loadTime)}ms`);
            });
        }

        //error handling for images
        document.querySelectorAll('.project-img img').forEach(img => {
            img.addEventListener('error', (e) => {
                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%23f0f0f0"/><text x="300" y="200" text-anchor="middle" fill="%23999" font-family="Arial" font-size="16">Image not available</text></svg>';
            });
        });


    } catch (error) {
        console.error('Failed to initialize InfitecBuild:', error);
    }
});