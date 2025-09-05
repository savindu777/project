/* ==========================================================================
   GSAP Animations Manager
   ========================================================================== */

class AnimationManager {
    constructor() {
        this.isInitialized = false;
        this.init();
    }
    
    init() {
        // Wait for preloader to complete
        if (document.getElementById('preloader')) {
            setTimeout(() => this.checkPreloaderStatus(), 100);
        } else {
            this.initScrollAnimations();
        }
    }
    
    checkPreloaderStatus() {
        if (!document.getElementById('preloader')) {
            this.initScrollAnimations();
        } else {
            setTimeout(() => this.checkPreloaderStatus(), 100);
        }
    }
    
    initScrollAnimations() {
        if (this.isInitialized) return;
        this.isInitialized = true;
        
        // Register ScrollTrigger
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }
        
        this.setupHeroAnimations();
        this.setupSectionAnimations();
        this.setupSkillAnimations();
        this.setupProjectAnimations();
        this.setupTypewriterEffect();
        this.setupScrollIndicator();
    }
    
    setupHeroAnimations() {
        const tl = gsap.timeline({ delay: 0.5 });
        
        // Hero content entrance
        tl.from('.profile-image-container', {
            opacity: 0,
            scale: 0.8,
            duration: 1,
            ease: "back.out(1.7)"
        })
        .from('.greeting', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.5")
        .from('.name', {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power2.out"
        }, "-=0.3")
        .from('.hero-buttons .cta-button', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)"
        }, "-=0.5");
    }
    
    setupSectionAnimations() {
        // Section titles
        gsap.utils.toArray('.section-title').forEach(title => {
            gsap.from(title, {
                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: title,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            });
        });
        
        // About section content
        gsap.from('.about-text .about-description', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.3,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.about-text',
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
        
        // Contact section animation
        gsap.from('.contact-info', {
            opacity: 0,
            x: -50,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.contact-content',
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
        
        gsap.from('.contact-form', {
            opacity: 0,
            x: 50,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.contact-content',
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        gsap.fromTo('.social-link', 
    {
        opacity: 0,
        x: -30
    },
    {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: '.social-links',
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    }
);
        

    }
    
    setupSkillAnimations() {
        gsap.from('.skill-item', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.skills-grid',
                start: "top 80%",
                toggleActions: "play none none reverse",
                onEnter: () => this.animateSkillBars()
            }
        });
    }
    
    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach((bar, index) => {
            const width = bar.getAttribute('data-width');
            
            gsap.to(bar, {
                width: `${width}%`,
                duration: 1.5,
                delay: index * 0.1,
                ease: "power2.out"
            });
        });
    }
    
    setupProjectAnimations() {
        // Animate filter buttons
        gsap.from('.filter-btn', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: '.projects-filter',
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
        
        // Project cards will be animated when loaded via projects.js
    }
    
    setupTypewriterEffect() {
        const texts = [
            "Full Stack Developer",
            "UI/UX Enthusiast", 
            "Open Source Contributor",
            "Problem Solver"
        ];
        
        const typewriterElement = document.getElementById('typewriter-text');
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        const typeSpeed = 100;
        const deleteSpeed = 50;
        const pauseDuration = 2000;
        
        const typeWriter = () => {
            const currentText = texts[textIndex];
            
            if (!isDeleting) {
                // Typing
                typewriterElement.textContent = currentText.substring(0, charIndex);
                charIndex++;
                
                if (charIndex > currentText.length) {
                    isDeleting = true;
                    setTimeout(typeWriter, pauseDuration);
                    return;
                }
            } else {
                // Deleting
                typewriterElement.textContent = currentText.substring(0, charIndex);
                charIndex--;
                
                if (charIndex < 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    charIndex = 0;
                }
            }
            
            const speed = isDeleting ? deleteSpeed : typeSpeed;
            setTimeout(typeWriter, speed);
        };
        
        // Start typewriter effect after hero animation
        setTimeout(typeWriter, 2000);
    }
    
    setupScrollIndicator() {
        gsap.from('.scroll-indicator', {
            opacity: 0,
            y: 20,
            duration: 1,
            delay: 3,
            ease: "power2.out"
        });
        
        // Hide scroll indicator when scrolling starts
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.create({
                trigger: document.body,
                start: "top -10%",
                onEnter: () => {
                    gsap.to('.scroll-indicator', {
                        opacity: 0,
                        y: 20,
                        duration: 0.5
                    });
                },
                onLeaveBack: () => {
                    gsap.to('.scroll-indicator', {
                        opacity: 1,
                        y: 0,
                        duration: 0.5
                    });
                }
            });
        }
    }
    
    // Method to animate project cards when they're loaded
    animateProjectCards() {
        const projectCards = document.querySelectorAll('.project-card');
        
        gsap.from(projectCards, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.projects-grid',
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    }
    
    // Method to handle form submission animation
    animateFormSubmission() {
        const submitButton = document.querySelector('.submit-button');
        const originalText = submitButton.querySelector('span').textContent;
        
        // Button loading state
        gsap.to(submitButton, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
        
        // Change button text temporarily
        submitButton.querySelector('span').textContent = 'Sending...';
        
        setTimeout(() => {
            submitButton.querySelector('span').textContent = 'Message Sent!';
            
            setTimeout(() => {
                submitButton.querySelector('span').textContent = originalText;
            }, 2000);
        }, 1000);
    }
    
    // Utility method for custom animations
    createCustomAnimation(element, properties, options = {}) {
        const defaults = {
            duration: 1,
            ease: "power2.out"
        };
        
        return gsap.to(element, { ...defaults, ...options, ...properties });
    }
}

// Initialize animation manager
window.AnimationManager = new AnimationManager();