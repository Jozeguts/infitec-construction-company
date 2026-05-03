//Gallery
class ModernGallery {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.loadMoreBtn = document.getElementById('loadMoreBtn');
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
        // Create modal structure
        this.modal = document.createElement('div');
        this.modal.className = 'gallery-modal';
        this.modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 51, 102, 0.95); /* Matches --gradient-overlay */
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

        // Modal close button
        this.modal.querySelector('.modal-close').addEventListener('click', () => {
            this.closeModal();
        });

        // Close modal on outside click
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.style.display === 'flex') {
                this.closeModal();
            }
        });
    }

    setupEventListeners() {
        // Filter button events
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleFilterClick(e.target.closest('.filter-btn'));
            });
        });

        // Load more button event
        if (this.loadMoreBtn) {
            this.loadMoreBtn.addEventListener('click', () => {
                this.loadMoreItems();
            });
        }

        // Keyboard navigation for filter buttons
        this.filterButtons.forEach(button => {
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleFilterClick(button);
                }
            });
        });

        // Card click events for accessibility
        this.galleryItems.forEach(item => {
            const card = item.querySelector('.gallery-card');
            card.setAttribute('tabindex', '0');
            card.addEventListener('click', () => {
                this.handleCardClick(item);
            });
            
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleCardClick(item);
                }
            });
        });

        // Window resize event with debounce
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
            // Fallback for browsers without IntersectionObserver
            this.galleryItems.forEach(item => {
                item.classList.add('fade-in');
            });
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
                const img = item.querySelector('.card-image img');
                if (img && img.src) {
                    img.dataset.src = img.src;
                    img.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f0f0f0"/><text x="200" y="150" text-anchor="middle" fill="%23999" font-family="Arial" font-size="16">Loading...</text></svg>';
                    imageObserver.observe(img);
                }
            });
        }
    }

    handleFilterClick(button) {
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
            const category = item.dataset.category;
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
        const card = item.querySelector('.gallery-card');
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);

        this.showCardDetails(item);
    }

    showCardDetails(item) {
        const img = item.querySelector('.card-image img');
        const title = item.querySelector('.card-title').textContent;
        const description = item.querySelector('.card-description').textContent;
        const category = item.dataset.category;
        const date = item.querySelector('.card-date').textContent;

        // Update modal content
        this.modal.querySelector('.modal-image').src = img.src;
        this.modal.querySelector('.modal-image').alt = title;
        this.modal.querySelector('.modal-title').textContent = title;
        this.modal.querySelector('.modal-category').textContent = category;
        this.modal.querySelector('.modal-description').textContent = description;
        this.modal.querySelector('.modal-meta').innerHTML = `<i class="fas fa-calendar"></i> ${date}`;

        // Show modal with animation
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
        const galleryGrid = document.querySelector('.gallery-grid');
        if (galleryGrid) {
            galleryGrid.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    }

    handleResize() {
        this.updateItemVisibility();
    }

    setFilter(filter) {
        const button = document.querySelector(`[data-filter="${filter}"]`);
        if (button) {
            this.handleFilterClick(button);
        }
    }

    addItem(itemData) {
        const galleryGrid = document.querySelector('.gallery-grid');
        if (!galleryGrid) return;
        const newItem = this.createGalleryItem(itemData);
        galleryGrid.appendChild(newItem);
        this.galleryItems = document.querySelectorAll('.gallery-item');
        
        // Setup lazy loading for new item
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

            const img = item.querySelector('.card-image img');
            if (img && img.src) {
                img.dataset.src = img.src;
                img.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f0f0f0"/><text x="200" y="150" text-anchor="middle" fill="%23999" font-family="Arial" font-size="16">Loading...</text></svg>';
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
        const card = item.querySelector('.gallery-card');
        card.setAttribute('tabindex', '0');
        card.addEventListener('click', () => {
            this.handleCardClick(item);
        });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.handleCardClick(item);
            }
        });
    }

    createGalleryItem(data) {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.dataset.category = data.category;
        
        item.innerHTML = `
            <div class="gallery-card" tabindex="0">
                <div class="card-image">
                    <img src="${data.image}" alt="${data.title}">
                    <div class="card-overlay">
                        <div class="overlay-content">
                            <i class="fas fa-search-plus"></i>
                            <span>View Details</span>
                        </div>
                    </div>
                </div>
                <div class="card-content">
                    <span class="card-category">${data.category}</span>
                    <h3 class="card-title">${data.title}</h3>
                    <p class="card-description">${data.description}</p>
                    <div class="card-meta">
                        <span class="card-date">
                            <i class="fas fa-calendar"></i>
                            ${data.date}
                        </span>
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
        const gallery = new ModernGallery();
        window.modernGallery = gallery;

        //erformance monitoring
        if ('performance' in window) {
            window.addEventListener('load', () => {
                const loadTime = performance.now();
                console.log(`Gallery loaded in ${Math.round(loadTime)}ms`);
            });
        }

        //error handling for images
        document.querySelectorAll('.gallery-item img').forEach(img => {
            img.addEventListener('error', (e) => {
                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f0f0f0"/><text x="200" y="150" text-anchor="middle" fill="%23999" font-family="Arial" font-size="16">Image not available</text></svg>';
            });
        });

    } catch (error) {
        console.error('Failed to initialize ModernGallery:', error);
    }
});