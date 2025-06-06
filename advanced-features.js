// Advanced Features for Daniel Drilling Website

// Performance optimization - defer non-critical JavaScript
window.addEventListener('load', function() {
    initAdvancedFeatures();
});

function initAdvancedFeatures() {
    // Initialize all advanced features
    initLazyLoading();
    initScrollSpy();
    initImageLightbox();
    initContactFormValidation();
    initCookieConsent();
    initAnalytics();
    initServiceWorker();
}

// Lazy Loading for Images (when added)
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Scroll Spy for Navigation
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                updateActiveNavLink(id);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-80px 0px -80px 0px'
    });
    
    sections.forEach(section => sectionObserver.observe(section));
}

function updateActiveNavLink(activeId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('active');
        }
    });
}

// Image Lightbox for Gallery
function initImageLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            openLightbox(item);
        });
    });
}

function openLightbox(item) {
    const lightbox = createLightboxElement();
    document.body.appendChild(lightbox);
    document.body.classList.add('lightbox-open');
    
    // Add image and details
    const title = item.querySelector('.gallery-overlay h4')?.textContent || 'תמונה';
    const description = item.querySelector('.gallery-overlay p')?.textContent || '';
    
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <div class="lightbox-header">
                <h3>${title}</h3>
                <button class="lightbox-close">&times;</button>
            </div>
            <div class="lightbox-image">
                <div class="gallery-placeholder">
                    <i class="fas fa-image"></i>
                    <p>${description}</p>
                </div>
            </div>
        </div>
    `;
    
    // Close lightbox events
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    
    document.addEventListener('keydown', handleLightboxKeydown);
}

function createLightboxElement() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;
    return lightbox;
}

function closeLightbox() {
    const lightbox = document.querySelector('.lightbox-overlay');
    if (lightbox) {
        lightbox.remove();
        document.body.classList.remove('lightbox-open');
        document.removeEventListener('keydown', handleLightboxKeydown);
    }
}

function handleLightboxKeydown(e) {
    if (e.key === 'Escape') {
        closeLightbox();
    }
}

// Advanced Contact Form Validation
function initContactFormValidation() {
    const form = document.querySelector('.contact-form form');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });
    
    form.addEventListener('submit', handleFormSubmit);
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.getAttribute('name');
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'שדה זה הוא חובה';
    }
    
    // Specific validations
    switch (fieldName) {
        case 'phone':
            if (value && !isValidIsraeliPhone(value)) {
                isValid = false;
                errorMessage = 'מספר טלפון לא תקין';
            }
            break;
        case 'email':
            if (value && !isValidEmail(value)) {
                isValid = false;
                errorMessage = 'כתובת אימייל לא תקינה';
            }
            break;
    }
    
    showFieldValidation(field, isValid, errorMessage);
    return isValid;
}

function isValidIsraeliPhone(phone) {
    const cleanPhone = phone.replace(/[\s-()]/g, '');
    return /^(05\d{8}|0[2-4,8-9]\d{7})$/.test(cleanPhone);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFieldValidation(field, isValid, message) {
    clearFieldError(field);
    
    if (!isValid) {
        field.classList.add('field-error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = 'color: #e74c3c; font-size: 0.8rem; margin-top: 0.3rem;';
        field.parentNode.appendChild(errorDiv);
    }
}

function clearFieldError(field) {
    field.classList.remove('field-error');
    const errorMessage = field.parentNode.querySelector('.field-error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isFormValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });
    
    if (isFormValid) {
        submitForm(form);
    } else {
        showFormError('אנא תקן את השגיאות בטופס');
    }
}

function submitForm(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> שולח...';
    
    // Simulate form submission (replace with actual submission logic)
    setTimeout(() => {
        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = originalText;
        
        // Create WhatsApp message and redirect
        const formData = new FormData(form);
        const whatsappMessage = createWhatsAppMessage(formData);
        window.open(`https://wa.me/972501234567?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
        
        // Show success message
        showFormSuccess('הטופס נשלח בהצלחה! תועבר לוואטסאפ.');
        form.reset();
    }, 1500);
}

function createWhatsAppMessage(formData) {
    let message = `שלום, אני ${formData.get('name')}.\n`;
    message += `טלפון: ${formData.get('phone')}\n`;
    if (formData.get('email')) message += `אימייל: ${formData.get('email')}\n`;
    message += `סוג שירות: ${formData.get('service')}\n`;
    if (formData.get('message')) message += `הודעה: ${formData.get('message')}`;
    return message;
}

function showFormError(message) {
    showFormMessage(message, 'error');
}

function showFormSuccess(message) {
    showFormMessage(message, 'success');
}

function showFormMessage(message, type) {
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) existingMessage.remove();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        padding: 1rem;
        margin: 1rem 0;
        border-radius: 5px;
        ${type === 'error' ? 'background: #ffe6e6; color: #d63031; border: 1px solid #d63031;' : 'background: #e6ffe6; color: #00b894; border: 1px solid #00b894;'}
    `;
    
    const form = document.querySelector('.contact-form form');
    form.insertBefore(messageDiv, form.firstChild);
    
    setTimeout(() => messageDiv.remove(), 5000);
}

// Cookie Consent (GDPR compliance)
function initCookieConsent() {
    if (localStorage.getItem('cookieConsent')) return;
    
    const cookieBanner = document.createElement('div');
    cookieBanner.className = 'cookie-banner';
    cookieBanner.innerHTML = `
        <div class="cookie-content">
            <p>אתר זה משתמש בעוגיות כדי לשפר את חוויית הגלישה שלך.</p>
            <div class="cookie-buttons">
                <button class="btn btn-primary accept-cookies">אני מסכים</button>
                <button class="btn btn-secondary decline-cookies">דחה</button>
            </div>
        </div>
    `;
    
    cookieBanner.style.cssText = `
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: rgba(44, 62, 80, 0.95);
        color: white;
        padding: 1rem;
        z-index: 10000;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(cookieBanner);
    
    cookieBanner.querySelector('.accept-cookies').addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'accepted');
        cookieBanner.remove();
    });
    
    cookieBanner.querySelector('.decline-cookies').addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'declined');
        cookieBanner.remove();
    });
}

// Basic Analytics (Privacy-friendly)
function initAnalytics() {
    if (localStorage.getItem('cookieConsent') !== 'accepted') return;
    
    // Track page view
    trackEvent('page_view', {
        page: window.location.pathname,
        title: document.title
    });
    
    // Track clicks on important elements
    document.querySelectorAll('.btn, .nav-link').forEach(element => {
        element.addEventListener('click', (e) => {
            trackEvent('click', {
                element: e.target.textContent.trim(),
                url: e.target.href || ''
            });
        });
    });
}

function trackEvent(eventName, data) {
    // Simple analytics - you can replace with Google Analytics, etc.
    console.log('Analytics Event:', eventName, data);
    
    // Store in localStorage for basic analytics
    const events = JSON.parse(localStorage.getItem('siteEvents') || '[]');
    events.push({
        event: eventName,
        data: data,
        timestamp: new Date().toISOString()
    });
    
    // Keep only last 100 events
    if (events.length > 100) {
        events.splice(0, events.length - 100);
    }
    
    localStorage.setItem('siteEvents', JSON.stringify(events));
}

// Service Worker for offline capability
function initServiceWorker() {
    if ('serviceWorker' in navigator && 'caches' in window) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered successfully');
            })
            .catch(error => {
                console.log('Service Worker registration failed');
            });
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export functions for use in other files
window.AdvancedFeatures = {
    trackEvent,
    showFormMessage,
    debounce,
    throttle
};