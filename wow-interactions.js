// WOW Interactions - Advanced JavaScript for Amazing UX

class WowEffects {
    constructor() {
        this.init();
    }

    init() {
        this.setupLoadingScreen();
        this.setupParticleSystem();
        this.setupScrollReveal();
        this.setupMagneticButtons();
        this.setupTiltCards();
        this.setupCursorTrail();
        this.setupTypewriterEffect();
        this.setupParallax();
        this.setupImageProgressive();
        this.setupSmoothScroll();
        this.setupGlitchEffect();
    }

    // Loading Screen with Logo Animation
    setupLoadingScreen() {
        const loadingScreen = document.createElement('div');
        loadingScreen.className = 'loading-screen';
        loadingScreen.innerHTML = `
            <div class="loading-content">
                <div class="loading-logo">
                    <h1 class="glitch-effect" data-text="Daniel">Daniel</h1>
                    <p class="typewriter-enhanced">Cut & Drill</p>
                </div>
                <div class="loading-animation"></div>
            </div>
        `;
        
        document.body.appendChild(loadingScreen);
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => loadingScreen.remove(), 500);
            }, 2000);
        });
    }

    // Particle System for Hero Section
    setupParticleSystem() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'hero-particles';
        hero.appendChild(particlesContainer);

        const morphingBg = document.createElement('div');
        morphingBg.className = 'morphing-bg';
        morphingBg.innerHTML = `
            <div class="morphing-shape"></div>
            <div class="morphing-shape"></div>
            <div class="morphing-shape"></div>
        `;
        hero.appendChild(morphingBg);

        // Create particles
        for (let i = 0; i < 50; i++) {
            this.createParticle(particlesContainer);
        }

        setInterval(() => {
            this.createParticle(particlesContainer);
        }, 300);
    }

    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        
        container.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 25000);
    }

    // Scroll Reveal Animation
    setupScrollReveal() {
        const revealElements = document.querySelectorAll('.service-card, .testimonial-card, .gallery-item, .feature');
        
        revealElements.forEach(el => {
            el.classList.add('scroll-reveal');
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Add stagger effect for multiple items
                    const siblings = Array.from(entry.target.parentNode.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => observer.observe(el));
    }

    // Magnetic Button Effect
    setupMagneticButtons() {
        const buttons = document.querySelectorAll('.btn, .nav-link');
        
        buttons.forEach(btn => {
            btn.classList.add('magnetic-btn');
            
            btn.addEventListener('mouseenter', (e) => {
                btn.style.transform = 'scale(1.05)';
            });
            
            btn.addEventListener('mouseleave', (e) => {
                btn.style.transform = 'scale(1)';
            });
            
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
            });
        });
    }

    // Tilt Effect for Cards
    setupTiltCards() {
        const cards = document.querySelectorAll('.service-card, .testimonial-card, .gallery-item');
        
        cards.forEach(card => {
            card.classList.add('tilt-card');
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / centerY * 10;
                const rotateY = (centerX - x) / centerX * 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
    }

    // Cursor Trail Effect
    setupCursorTrail() {
        if (window.innerWidth < 768) return; // Skip on mobile
        
        const trail = [];
        const trailLength = 20;
        
        for (let i = 0; i < trailLength; i++) {
            const dot = document.createElement('div');
            dot.className = 'cursor-trail';
            dot.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: linear-gradient(45deg, #3498db, #2980b9);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                opacity: ${1 - i / trailLength};
                transition: all 0.1s ease;
            `;
            document.body.appendChild(dot);
            trail.push(dot);
        }
        
        let mouseX = 0, mouseY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateTrail() {
            let x = mouseX, y = mouseY;
            
            trail.forEach((dot, index) => {
                const nextDot = trail[index + 1] || trail[0];
                
                dot.style.left = x + 'px';
                dot.style.top = y + 'px';
                
                if (nextDot) {
                    x += (nextDot.offsetLeft - x) * 0.3;
                    y += (nextDot.offsetTop - y) * 0.3;
                }
            });
            
            requestAnimationFrame(animateTrail);
        }
        
        animateTrail();
    }

    // Enhanced Typewriter Effect
    setupTypewriterEffect() {
        const typewriterElements = document.querySelectorAll('.typewriter-enhanced');
        
        typewriterElements.forEach((element, index) => {
            const text = element.textContent;
            element.textContent = '';
            
            setTimeout(() => {
                this.typeText(element, text, 50);
            }, index * 1000);
        });
    }

    typeText(element, text, speed) {
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                element.classList.remove('typewriter-enhanced');
            }
        }, speed);
    }

    // Parallax Scrolling
    setupParallax() {
        const parallaxElements = document.querySelectorAll('.hero, .about, .services');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.3 + index * 0.1;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Progressive Image Loading
    setupImageProgressive() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('progressive-img');
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            img.classList.add('progressive-img');
            imageObserver.observe(img);
        });
    }

    // Smooth Scroll Enhancement
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Add a bounce effect when reaching target
                    target.style.animation = 'bounceIn 0.6s ease';
                    setTimeout(() => {
                        target.style.animation = '';
                    }, 600);
                }
            });
        });
    }

    // Glitch Effect for Special Text
    setupGlitchEffect() {
        const specialTexts = document.querySelectorAll('.glitch-effect');
        
        specialTexts.forEach(text => {
            if (!text.getAttribute('data-text')) {
                text.setAttribute('data-text', text.textContent);
            }
            
            // Trigger glitch on hover
            text.addEventListener('mouseenter', () => {
                text.style.animation = 'glitch-anim-1 0.3s infinite';
            });
            
            text.addEventListener('mouseleave', () => {
                text.style.animation = '';
            });
        });
    }
}

// Enhanced Contact Form with Real-time Validation
class EnhancedContactForm {
    constructor() {
        this.form = document.querySelector('.contact-form form');
        this.init();
    }

    init() {
        if (!this.form) return;
        
        this.setupRealTimeValidation();
        this.setupSubmissionAnimation();
        this.setupSuccessAnimation();
    }

    setupRealTimeValidation() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('input', () => this.validateField(input));
            input.addEventListener('focus', () => this.addFocusEffect(input));
            input.addEventListener('blur', () => this.removeFocusEffect(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const isValid = this.checkFieldValidity(field, value);
        
        this.updateFieldUI(field, isValid);
        return isValid;
    }

    checkFieldValidity(field, value) {
        if (field.hasAttribute('required') && !value) return false;
        
        switch (field.type) {
            case 'email':
                return !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            case 'tel':
                return !value || /^(05\d{8}|0[2-4,8-9]\d{7})$/.test(value.replace(/[\s-()]/g, ''));
            default:
                return true;
        }
    }

    updateFieldUI(field, isValid) {
        field.classList.remove('field-valid', 'field-invalid');
        field.classList.add(isValid ? 'field-valid' : 'field-invalid');
    }

    addFocusEffect(field) {
        if (field.parentElement) {
            field.parentElement.style.transform = 'scale(1.02)';
        }
        field.style.boxShadow = '0 0 20px rgba(52, 152, 219, 0.3)';
    }

    removeFocusEffect(field) {
        if (field.parentElement) {
            field.parentElement.style.transform = 'scale(1)';
        }
        field.style.boxShadow = '';
    }

    setupSubmissionAnimation() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = this.form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<div class="loading-animation" style="width: 20px; height: 20px; border-width: 2px; border-top-color: white; display: inline-block;"></div>';
            submitBtn.disabled = true;
            
            // Simulate form processing
            setTimeout(() => {
                this.showSuccessAnimation();
                submitBtn.innerHTML = 'הודעה נשלחה!';
                submitBtn.style.background = '#27ae60';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    this.form.reset();
                }, 3000);
            }, 2000);
        });
    }

    showSuccessAnimation() {
        const successMessage = document.createElement('div');
        successMessage.innerHTML = `
            <div style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(45deg, #27ae60, #2ecc71);
                color: white;
                padding: 20px 40px;
                border-radius: 15px;
                box-shadow: 0 20px 40px rgba(0,0,0,0.2);
                z-index: 10000;
                animation: bounceIn 0.6s ease;
            ">
                <i class="fas fa-check-circle" style="font-size: 2rem; margin-left: 10px;"></i>
                הודעה נשלחה בהצלחה!
            </div>
        `;
        
        document.body.appendChild(successMessage);
        
        setTimeout(() => {
            successMessage.remove();
        }, 3000);
    }
}

// Initialize all WOW effects when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new WowEffects();
    new EnhancedContactForm();
});

// Export for use in other files
if (typeof window !== 'undefined') {
    window.WowEffects = WowEffects;
}