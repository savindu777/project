/* ==========================================================================
   Main Application Logic
   ========================================================================== */

class PortfolioApp {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.contactForm = document.getElementById('contact-form');
        
        this.currentSection = 'home';
        this.isMenuOpen = false;
        
        this.init();
    }
    
    init() {
        this.setupNavigation();
        this.setupScrollEffects();
        this.setupContactForm();
        this.setupSmoothScrolling();
        this.setupKeyboardNavigation();
    }
    
    setupNavigation() {
        // Mobile menu toggle
        this.hamburger.addEventListener('click', () => {
            this.toggleMobileMenu();
        });
        
        // Navigation link clicks
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToSection(targetId);
                
                // Close mobile menu if open
                if (this.isMenuOpen) {
                    this.toggleMobileMenu();
                }
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isMenuOpen && 
                !this.navMenu.contains(e.target) && 
                !this.hamburger.contains(e.target)) {
                this.toggleMobileMenu();
            }
        });
    }
    
    toggleMobileMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        this.hamburger.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
        
        // Animate menu items
        if (this.isMenuOpen) {
            gsap.from('.nav-menu .nav-link', {
                opacity: 0,
                y: 20,
                duration: 0.5,
                stagger: 0.1,
                ease: "back.out(1.7)"
            });
        }
    }
    
    setupScrollEffects() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            
            // Navbar scroll effects
            if (scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
            
            // Hide/show navbar on scroll
            if (scrollY > lastScrollY && scrollY > 100) {
                gsap.to(this.navbar, {
                    y: -70,
                    duration: 0.3,
                    ease: "power2.out"
                });
            } else {
                gsap.to(this.navbar, {
                    y: 0,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
            
            lastScrollY = scrollY;
            
            // Update active navigation
            this.updateActiveNavigation();
        });
    }
    
    updateActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                this.setActiveNavLink(sectionId);
            }
        });
    }
    
    setActiveNavLink(sectionId) {
        if (this.currentSection === sectionId) return;
        
        this.currentSection = sectionId;
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }
    
    setupContactForm() {
        this.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission();
        });
        
        // Add real-time validation
        const inputs = this.contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.validateField(input);
                }
            });
        });
    }
    
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        
        // Remove existing error states
        field.classList.remove('error');
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) existingError.remove();
        
        // Validation logic
        if (!value) {
            isValid = false;
            this.showFieldError(field, 'This field is required');
        } else if (field.type === 'email' && !this.isValidEmail(value)) {
            isValid = false;
            this.showFieldError(field, 'Please enter a valid email address');
        }
        
        return isValid;
    }
    
    showFieldError(field, message) {
        field.classList.add('error');
        
        const errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        field.parentNode.appendChild(errorElement);
        
        gsap.from(errorElement, {
            opacity: 0,
            y: -10,
            duration: 0.3
        });
    }
    
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    handleFormSubmission() {
        // Validate all fields
        const inputs = this.contactForm.querySelectorAll('input, textarea');
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });
        
        if (!isFormValid) return;
        
        // Animate form submission
        if (window.AnimationManager) {
            window.AnimationManager.animateFormSubmission();
        }
        
        // Reset form after delay
        setTimeout(() => {
            this.contactForm.reset();
        }, 2000);
    }
    
    setupSmoothScrolling() {
        // Override default anchor behavior
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href').substring(1);
                this.scrollToSection(targetId);
            });
        });
    }
    
    scrollToSection(sectionId) {
        const target = document.getElementById(sectionId);
        if (!target) return;
        
        const navbarHeight = this.navbar.offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight;
        
        gsap.to(window, {
            scrollTo: {
                y: targetPosition,
                autoKill: false
            },
            duration: 1,
            ease: "power2.inOut"
        });
    }
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // ESC key closes mobile menu
            if (e.key === 'Escape' && this.isMenuOpen) {
                this.toggleMobileMenu();
            }
            
            // Arrow keys for section navigation
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'ArrowUp':
                        e.preventDefault();
                        this.navigateToSection('prev');
                        break;
                    case 'ArrowDown':
                        e.preventDefault();
                        this.navigateToSection('next');
                        break;
                }
            }
        });
    }
    
    navigateToSection(direction) {
        const sections = ['home', 'about', 'projects', 'contact'];
        const currentIndex = sections.indexOf(this.currentSection);
        
        let nextIndex;
        if (direction === 'next') {
            nextIndex = currentIndex < sections.length - 1 ? currentIndex + 1 : 0;
        } else {
            nextIndex = currentIndex > 0 ? currentIndex - 1 : sections.length - 1;
        }
        
        this.scrollToSection(sections[nextIndex]);
    }
}

// Global utility functions
window.scrollToSection = function(sectionId) {
    if (window.portfolioApp) {
        window.portfolioApp.scrollToSection(sectionId);
    }
};

// Add error field styles
const errorStyles = document.createElement('style');
errorStyles.textContent = `
    .form-group input.error,
    .form-group textarea.error {
        border-color: var(--error-color);
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }
    
    .error-message {
        display: block;
        color: var(--error-color);
        font-size: 0.875rem;
        margin-top: var(--spacing-xs);
    }
`;
document.head.appendChild(errorStyles);

// Initialize portfolio app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.portfolioApp = new PortfolioApp();
});

// Performance optimization: Debounce scroll events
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