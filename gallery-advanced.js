// Advanced Gallery with Lightbox, Filters, and 3D Effects

class AdvancedGallery {
    constructor() {
        this.currentFilter = 'all';
        this.lightboxIndex = 0;
        this.galleryItems = [];
        this.init();
    }

    init() {
        this.setupGalleryData();
        this.createFilterButtons();
        this.createAdvancedGallery();
        this.setupLightbox();
        this.setupKeyboardNavigation();
    }

    setupGalleryData() {
        this.galleryItems = [
            {
                id: 1,
                category: 'ceramic',
                title: 'קידוח במטבח - קרמיקה',
                description: 'קידוח מדויק לברז במטבח, אריח קרמיקה 60x60',
                beforeImage: 'placeholder-before-1',
                afterImage: 'placeholder-after-1',
                featured: true
            },
            {
                id: 2,
                category: 'marble',
                title: 'עבודה בשיש טבעי',
                description: 'קידוח במשטח שיש למכסה ביקורת, עבודה מקצועית',
                beforeImage: 'placeholder-before-2',
                afterImage: 'placeholder-after-2',
                featured: false
            },
            {
                id: 3,
                category: 'porcelain',
                title: 'פורצלן איכותי',
                description: 'קידוח באריח פורצלן דק במיוחד, ללא סדיקים',
                beforeImage: 'placeholder-before-3',
                afterImage: 'placeholder-after-3',
                featured: true
            },
            {
                id: 4,
                category: 'repair',
                title: 'תיקון מושלם',
                description: 'תיקון חור שנוצר בטעות, החזרה למצב מקורי',
                beforeImage: 'placeholder-before-4',
                afterImage: 'placeholder-after-4',
                featured: false
            },
            {
                id: 5,
                category: 'ceramic',
                title: 'מכסה ביקורת מותאם',
                description: 'יצירת מכסה ביקורת המשתלב בצורה מושלמת',
                beforeImage: 'placeholder-before-5',
                afterImage: 'placeholder-after-5',
                featured: true
            },
            {
                id: 6,
                category: 'marble',
                title: 'שיש במקלחת',
                description: 'קידוח לאינסטלציה במקלחת, שיש טרוורטין',
                beforeImage: 'placeholder-before-6',
                afterImage: 'placeholder-after-6',
                featured: false
            }
        ];
    }

    createFilterButtons() {
        const gallerySection = document.querySelector('#gallery');
        const existingHeader = gallerySection.querySelector('.section-header');
        
        const filterContainer = document.createElement('div');
        filterContainer.className = 'gallery-filters';
        filterContainer.innerHTML = `
            <button class="filter-btn active" data-filter="all">הכל</button>
            <button class="filter-btn" data-filter="featured">פרויקטים מובילים</button>
            <button class="filter-btn" data-filter="ceramic">קרמיקה</button>
            <button class="filter-btn" data-filter="marble">שיש</button>
            <button class="filter-btn" data-filter="porcelain">פורצלן</button>
            <button class="filter-btn" data-filter="repair">תיקונים</button>
        `;
        
        existingHeader.appendChild(filterContainer);
        
        // Add filter functionality
        filterContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                this.handleFilterClick(e.target);
            }
        });
    }

    handleFilterClick(button) {
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Apply filter
        this.currentFilter = button.dataset.filter;
        this.filterGallery();
    }

    filterGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item-advanced');
        
        galleryItems.forEach(item => {
            const category = item.dataset.category;
            const featured = item.dataset.featured === 'true';
            
            let shouldShow = false;
            
            switch (this.currentFilter) {
                case 'all':
                    shouldShow = true;
                    break;
                case 'featured':
                    shouldShow = featured;
                    break;
                default:
                    shouldShow = category === this.currentFilter;
            }
            
            if (shouldShow) {
                item.style.display = 'block';
                item.style.animation = 'fadeInScale 0.5s ease forwards';
            } else {
                item.style.animation = 'fadeOutScale 0.3s ease forwards';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    }

    createAdvancedGallery() {
        const existingGallery = document.querySelector('.gallery-grid');
        existingGallery.innerHTML = '';
        existingGallery.className = 'gallery-grid-advanced';
        
        this.galleryItems.forEach((item, index) => {
            const galleryItem = this.createGalleryItem(item, index);
            existingGallery.appendChild(galleryItem);
        });
    }

    createGalleryItem(item, index) {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item-advanced card-3d';
        galleryItem.dataset.category = item.category;
        galleryItem.dataset.featured = item.featured;
        galleryItem.dataset.index = index;
        
        galleryItem.innerHTML = `
            <div class="card-3d-inner">
                <div class="gallery-item-front">
                    <div class="gallery-image-container">
                        <div class="gallery-placeholder before-image">
                            <i class="fas fa-image"></i>
                            <p>לפני הקידוח</p>
                        </div>
                        <div class="gallery-overlay">
                            <div class="overlay-content">
                                <h4>${item.title}</h4>
                                <p>${item.description}</p>
                                <div class="gallery-actions">
                                    <button class="btn-view-before" data-index="${index}">
                                        <i class="fas fa-eye"></i> לפני
                                    </button>
                                    <button class="btn-view-after" data-index="${index}">
                                        <i class="fas fa-check-circle"></i> אחרי
                                    </button>
                                    <button class="btn-compare" data-index="${index}">
                                        <i class="fas fa-exchange-alt"></i> השוואה
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="gallery-item-back">
                    <div class="gallery-image-container">
                        <div class="gallery-placeholder after-image">
                            <i class="fas fa-check-circle"></i>
                            <p>אחרי הקידוח</p>
                        </div>
                        <div class="gallery-info">
                            <h4>${item.title}</h4>
                            <p>${item.description}</p>
                            <span class="category-tag">${this.getCategoryName(item.category)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add click handlers
        galleryItem.addEventListener('click', (e) => {
            if (e.target.closest('.btn-view-before')) {
                this.openLightbox(index, 'before');
            } else if (e.target.closest('.btn-view-after')) {
                this.openLightbox(index, 'after');
            } else if (e.target.closest('.btn-compare')) {
                this.openComparison(index);
            } else {
                this.flipCard(galleryItem);
            }
        });
        
        return galleryItem;
    }

    getCategoryName(category) {
        const categoryNames = {
            'ceramic': 'קרמיקה',
            'marble': 'שיש',
            'porcelain': 'פורצלן',
            'repair': 'תיקון'
        };
        return categoryNames[category] || category;
    }

    flipCard(cardElement) {
        const inner = cardElement.querySelector('.card-3d-inner');
        inner.style.transform = inner.style.transform.includes('rotateY(180deg)') 
            ? 'rotateY(0deg)' 
            : 'rotateY(180deg)';
    }

    setupLightbox() {
        const lightbox = document.createElement('div');
        lightbox.className = 'advanced-lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <div class="lightbox-header">
                    <h3 class="lightbox-title"></h3>
                    <div class="lightbox-controls">
                        <button class="lightbox-btn" id="prevBtn">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                        <button class="lightbox-btn" id="nextBtn">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="lightbox-btn" id="closeBtn">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>
                <div class="lightbox-body">
                    <div class="lightbox-image-container">
                        <div class="lightbox-image">
                            <div class="gallery-placeholder">
                                <i class="fas fa-image"></i>
                                <p>תמונה</p>
                            </div>
                        </div>
                    </div>
                    <div class="lightbox-info">
                        <p class="lightbox-description"></p>
                        <div class="lightbox-metadata">
                            <span class="metadata-item"><i class="fas fa-tag"></i> <span class="category"></span></span>
                            <span class="metadata-item"><i class="fas fa-calendar"></i> פרויקט מ-2024</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="lightbox-backdrop"></div>
        `;
        
        document.body.appendChild(lightbox);
        
        // Add event listeners
        lightbox.querySelector('#closeBtn').addEventListener('click', () => this.closeLightbox());
        lightbox.querySelector('#prevBtn').addEventListener('click', () => this.navigateLightbox(-1));
        lightbox.querySelector('#nextBtn').addEventListener('click', () => this.navigateLightbox(1));
        lightbox.querySelector('.lightbox-backdrop').addEventListener('click', () => this.closeLightbox());
    }

    openLightbox(index, type = 'before') {
        const item = this.galleryItems[index];
        const lightbox = document.querySelector('.advanced-lightbox');
        
        lightbox.querySelector('.lightbox-title').textContent = item.title;
        lightbox.querySelector('.lightbox-description').textContent = item.description;
        lightbox.querySelector('.category').textContent = this.getCategoryName(item.category);
        
        this.lightboxIndex = index;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        const lightbox = document.querySelector('.advanced-lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    navigateLightbox(direction) {
        this.lightboxIndex += direction;
        if (this.lightboxIndex < 0) this.lightboxIndex = this.galleryItems.length - 1;
        if (this.lightboxIndex >= this.galleryItems.length) this.lightboxIndex = 0;
        
        this.updateLightboxContent();
    }

    updateLightboxContent() {
        const item = this.galleryItems[this.lightboxIndex];
        const lightbox = document.querySelector('.advanced-lightbox');
        
        lightbox.querySelector('.lightbox-title').textContent = item.title;
        lightbox.querySelector('.lightbox-description').textContent = item.description;
        lightbox.querySelector('.category').textContent = this.getCategoryName(item.category);
    }

    openComparison(index) {
        const item = this.galleryItems[index];
        const comparisonModal = document.createElement('div');
        comparisonModal.className = 'comparison-modal';
        comparisonModal.innerHTML = `
            <div class="comparison-content">
                <div class="comparison-header">
                    <h3>${item.title}</h3>
                    <button class="close-comparison">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="comparison-body">
                    <div class="comparison-side before">
                        <h4>לפני</h4>
                        <div class="gallery-placeholder">
                            <i class="fas fa-image"></i>
                            <p>תמונה לפני הקידוח</p>
                        </div>
                    </div>
                    <div class="comparison-divider">
                        <div class="divider-line"></div>
                        <div class="divider-handle">
                            <i class="fas fa-arrows-alt-h"></i>
                        </div>
                    </div>
                    <div class="comparison-side after">
                        <h4>אחרי</h4>
                        <div class="gallery-placeholder">
                            <i class="fas fa-check-circle"></i>
                            <p>תמונה אחרי הקידוח</p>
                        </div>
                    </div>
                </div>
                <div class="comparison-description">
                    <p>${item.description}</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(comparisonModal);
        comparisonModal.classList.add('active');
        
        comparisonModal.querySelector('.close-comparison').addEventListener('click', () => {
            comparisonModal.remove();
        });
        
        setTimeout(() => {
            comparisonModal.addEventListener('click', (e) => {
                if (e.target === comparisonModal) {
                    comparisonModal.remove();
                }
            });
        }, 100);
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            const lightbox = document.querySelector('.advanced-lightbox');
            if (!lightbox.classList.contains('active')) return;
            
            switch (e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.navigateLightbox(1);
                    break;
                case 'ArrowRight':
                    this.navigateLightbox(-1);
                    break;
            }
        });
    }
}

// Initialize Advanced Gallery
document.addEventListener('DOMContentLoaded', () => {
    new AdvancedGallery();
});