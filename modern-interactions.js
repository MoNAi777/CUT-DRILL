// Modern Theme Controller and Advanced Interactions

class ModernThemeController {
    constructor() {
        this.init();
    }

    init() {
        this.createThemeToggle();
        this.setupThemeToggle();
        this.loadSavedTheme();
        this.setupModernAnimations();
        this.setupAdvancedScrollEffects();
        this.setupParticleBackground();
        this.setupModernLoading();
    }

    // Create Dark Mode Toggle Button
    createThemeToggle() {
        const toggle = document.createElement('button');
        toggle.className = 'theme-toggle';
        toggle.innerHTML = '<i class="fas fa-moon"></i>';
        toggle.setAttribute('aria-label', 'Toggle dark mode');
        document.body.appendChild(toggle);
    }

    // Setup Theme Toggle Functionality
    setupThemeToggle() {
        const toggle = document.querySelector('.theme-toggle');
        const toggleIcon = toggle.querySelector('i');
        
        toggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Smooth transition
            document.documentElement.style.transition = 'all 0.3s ease';
            document.documentElement.setAttribute('data-theme', newTheme);
            
            // Update icon
            toggleIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            
            // Save preference
            localStorage.setItem('theme', newTheme);
            
            // Remove transition after animation
            setTimeout(() => {
                document.documentElement.style.transition = '';
            }, 300);
            
            // Add visual feedback
            this.addToggleFeedback(toggle);
        });
    }

    // Load Saved Theme
    loadSavedTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        const toggleIcon = document.querySelector('.theme-toggle i');
        if (toggleIcon) {
            toggleIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    // Add Toggle Visual Feedback
    addToggleFeedback(toggle) {
        toggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            toggle.style.transform = 'scale(1.1)';
            setTimeout(() => {
                toggle.style.transform = 'scale(1)';
            }, 100);
        }, 100);
    }

    // Setup Modern Animations
    setupModernAnimations() {
        // Enhanced Intersection Observer for elements
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Add staggered animation for grid items
                    if (entry.target.classList.contains('service-card')) {
                        const cards = entry.target.parentElement.children;
                        const index = Array.from(cards).indexOf(entry.target);
                        entry.target.style.animationDelay = `${index * 0.1}s`;
                    }
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        const animatableElements = document.querySelectorAll(
            '.service-card, .testimonial-card, .gallery-item, .feature, .contact-item'
        );
        
        animatableElements.forEach(el => {
            el.classList.add('fade-up');
            observer.observe(el);
        });
    }

    // Advanced Scroll Effects
    setupAdvancedScrollEffects() {
        let ticking = false;

        const updateScrollEffects = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;

            // Parallax for hero background
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.style.transform = `translateY(${rate * 0.1}px)`;
            }

            // Header blur effect on scroll
            const header = document.querySelector('.header');
            if (header) {
                const blur = Math.min(scrolled / 100, 1) * 20;
                header.style.backdropFilter = `blur(${blur}px)`;
                header.style.background = scrolled > 50 
                    ? 'rgba(255, 255, 255, 0.9)' 
                    : 'rgba(255, 255, 255, 0.7)';
            }

            // Update progress indicator
            this.updateScrollProgress();
            
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        });
    }

    // Scroll Progress Indicator
    updateScrollProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        let progressBar = document.querySelector('.scroll-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress';
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: linear-gradient(90deg, #667eea, #764ba2);
                z-index: 10000;
                transition: width 0.1s ease;
            `;
            document.body.appendChild(progressBar);
        }
        
        progressBar.style.width = scrolled + '%';
    }

    // Modern Particle Background
    setupParticleBackground() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        // Create canvas for particles
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.opacity = '0.6';
        hero.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let particles = [];

        // Resize canvas
        const resizeCanvas = () => {
            canvas.width = hero.offsetWidth;
            canvas.height = hero.offsetHeight;
        };

        // Particle class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 3 - 1.5;
                this.speedY = Math.random() * 3 - 1.5;
                this.opacity = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                ctx.globalAlpha = this.opacity;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = '#667eea';
                ctx.fill();
            }
        }

        // Initialize particles
        const initParticles = () => {
            particles = [];
            for (let i = 0; i < 50; i++) {
                particles.push(new Particle());
            }
        };

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });

            requestAnimationFrame(animate);
        };

        // Start animation
        resizeCanvas();
        initParticles();
        animate();

        window.addEventListener('resize', () => {
            resizeCanvas();
            initParticles();
        });
    }

    // Modern Loading Screen
    setupModernLoading() {
        const loadingScreen = document.createElement('div');
        loadingScreen.className = 'modern-loading-screen';
        loadingScreen.innerHTML = `
            <div class="loading-content">
                <div class="loading-logo">
                    <h1 class="modern-gradient-text">Daniel</h1>
                    <h2 class="hero-subtitle-main">Cut & Drill</h2>
                </div>
                <div class="loading-spinner">
                    <div class="spinner-ring"></div>
                    <div class="spinner-ring"></div>
                    <div class="spinner-ring"></div>
                </div>
            </div>
        `;

        // Add loading screen styles
        const loadingStyles = document.createElement('style');
        loadingStyles.textContent = `
            .modern-loading-screen {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                transition: opacity 0.5s ease;
            }
            
            .loading-content {
                text-align: center;
                color: white;
            }
            
            .loading-spinner {
                display: flex;
                justify-content: center;
                gap: 10px;
                margin-top: 2rem;
            }
            
            .spinner-ring {
                width: 20px;
                height: 20px;
                border: 3px solid rgba(255, 255, 255, 0.3);
                border-top: 3px solid white;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            .spinner-ring:nth-child(2) { animation-delay: 0.2s; }
            .spinner-ring:nth-child(3) { animation-delay: 0.4s; }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        
        document.head.appendChild(loadingStyles);
        document.body.appendChild(loadingScreen);

        // Remove loading screen when page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.remove();
                    loadingStyles.remove();
                }, 500);
            }, 1500);
        });
    }
}

// Enhanced Form Interactions
class ModernFormController {
    constructor() {
        this.init();
    }

    init() {
        this.setupFormAnimations();
        this.setupRealTimeValidation();
    }

    setupFormAnimations() {
        const inputs = document.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Add floating label effect
            const parent = input.parentElement;
            if (!parent.classList.contains('form-group')) return;
            
            input.addEventListener('focus', () => {
                parent.classList.add('focused');
                input.style.transform = 'scale(1.02)';
                input.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
            });
            
            input.addEventListener('blur', () => {
                parent.classList.remove('focused');
                input.style.transform = 'scale(1)';
                input.style.boxShadow = '';
            });
        });
    }

    setupRealTimeValidation() {
        const form = document.querySelector('.contact-form form');
        if (!form) return;

        const inputs = form.querySelectorAll('input[required], select[required]');
        
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.validateField(input);
            });
        });
    }

    validateField(field) {
        const isValid = field.checkValidity();
        const parent = field.parentElement;
        
        parent.classList.remove('valid', 'invalid');
        parent.classList.add(isValid ? 'valid' : 'invalid');
        
        // Add visual feedback
        if (isValid) {
            field.style.borderColor = '#43e97b';
            field.style.boxShadow = '0 0 0 2px rgba(67, 233, 123, 0.2)';
        } else {
            field.style.borderColor = '#f5576c';
            field.style.boxShadow = '0 0 0 2px rgba(245, 87, 108, 0.2)';
        }
    }
}

// Modern Mouse Cursor Effects
class ModernCursorEffects {
    constructor() {
        this.init();
    }

    init() {
        if (window.innerWidth < 768) return; // Skip on mobile
        
        this.setupCustomCursor();
        this.setupHoverEffects();
    }

    setupCustomCursor() {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            transition: all 0.1s ease;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(cursor);

        let mouseX = 0, mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX - 10 + 'px';
            cursor.style.top = mouseY - 10 + 'px';
        });

        // Hide default cursor
        document.body.style.cursor = 'none';
    }

    setupHoverEffects() {
        const hoverElements = document.querySelectorAll('a, button, .service-card, .gallery-item');
        const cursor = document.querySelector('.custom-cursor');
        
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                if (cursor) {
                    cursor.style.transform = 'scale(2)';
                    cursor.style.opacity = '0.7';
                }
            });
            
            element.addEventListener('mouseleave', () => {
                if (cursor) {
                    cursor.style.transform = 'scale(1)';
                    cursor.style.opacity = '1';
                }
            });
        });
    }
}

// Initialize all modern features
document.addEventListener('DOMContentLoaded', () => {
    new ModernThemeController();
    new ModernFormController();
    new ModernCursorEffects();
    
    // Add modern CSS animations
    const modernAnimationsCSS = document.createElement('style');
    modernAnimationsCSS.textContent = `
        .fade-up {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .form-group.focused input,
        .form-group.focused select,
        .form-group.focused textarea {
            border-color: var(--primary-gradient);
        }
        
        .form-group.valid input,
        .form-group.valid select {
            border-color: #43e97b;
        }
        
        .form-group.invalid input,
        .form-group.invalid select {
            border-color: #f5576c;
        }
    `;
    document.head.appendChild(modernAnimationsCSS);
});

// Export for global access
window.ModernTheme = ModernThemeController;