/* ==========================================================================
   Preloader Animation
   ========================================================================== */

class PreloaderManager {
    constructor() {
        this.preloader = document.getElementById('preloader');
        this.progressBar = document.querySelector('.progress-bar');
        this.progressText = document.querySelector('.progress-text');
        this.logoText = document.querySelector('.logo-text');
        this.logoSubtitle = document.querySelector('.logo-subtitle');
        
        this.progress = 0;
        this.targetProgress = 0;
        this.isComplete = false;
        
        this.init();
    }
    
    init() {
        // Prevent scrolling during preload
        document.body.style.overflow = 'hidden';
        
        // Start the loading animation
        this.animateEntry();
        this.simulateLoading();
    }
    
    animateEntry() {
        const tl = gsap.timeline();
        
        // Initial state
        gsap.set([this.logoText, this.logoSubtitle], { 
            opacity: 0, 
            y: 50,
            scale: 0.8
        });
        
        gsap.set('.progress-container', { 
            opacity: 0, 
            y: 30 
        });
        
        // Entry animation
        tl.to(this.logoText, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "back.out(1.7)"
        })
        .to(this.logoSubtitle, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.5")
        .to('.progress-container', {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out"
        }, "-=0.3");
    }
    
    simulateLoading() {
        // Simulate loading progress
        const loadingInterval = setInterval(() => {
            if (this.targetProgress < 100) {
                this.targetProgress += Math.random() * 15 + 5;
                if (this.targetProgress > 100) this.targetProgress = 100;
            }
            
            // Smooth progress animation
            const progressInterval = setInterval(() => {
                if (this.progress < this.targetProgress) {
                    this.progress += 2;
                    this.updateProgress();
                } else {
                    clearInterval(progressInterval);
                }
            }, 50);
            
            if (this.targetProgress >= 100) {
                clearInterval(loadingInterval);
                setTimeout(() => this.completeLoading(), 500);
            }
        }, 300);
    }
    
    updateProgress() {
        const percentage = Math.min(this.progress, 100);
        
        // Update progress bar
        this.progressBar.style.setProperty('--progress', `${percentage}%`);
        gsap.to(this.progressBar, {
            '--progress': `${percentage}%`,
            duration: 0.3,
            ease: "power2.out"
        });
        
        // Update progress text
        this.progressText.textContent = `${Math.round(percentage)}%`;
        
        // Add subtle glow effect when near completion
        if (percentage > 80) {
            gsap.to(this.logoText, {
                textShadow: `0 0 20px rgba(0, 212, 255, ${(percentage - 80) / 20 * 0.5})`,
                duration: 0.3
            });
        }
    }
    
    completeLoading() {
        if (this.isComplete) return;
        this.isComplete = true;
        
        const tl = gsap.timeline({
            onComplete: () => {
                // Enable scrolling
                document.body.style.overflow = '';
                
                // Remove preloader from DOM
                this.preloader.remove();
                
                // Initialize main animations
                if (window.AnimationManager) {
                    window.AnimationManager.initScrollAnimations();
                }
            }
        });
        
        // Exit animation
        tl.to(this.progressText, {
            opacity: 0,
            y: -20,
            duration: 0.3
        })
        .to(this.progressBar, {
            opacity: 0,
            scale: 0.8,
            duration: 0.4
        }, "-=0.2")
        .to(this.logoSubtitle, {
            opacity: 0,
            y: -30,
            duration: 0.5
        }, "-=0.3")
        .to(this.logoText, {
            opacity: 0,
            y: -50,
            scale: 1.2,
            duration: 0.8,
            ease: "back.in(1.7)"
        }, "-=0.4")
        .to(this.preloader, {
            opacity: 0,
            duration: 0.5,
            ease: "power2.inOut"
        }, "-=0.3");
    }
}

// Enhanced CSS for progress bar animation
const style = document.createElement('style');
style.textContent = `
    .progress-bar::before {
        width: var(--progress, 0%);
    }
`;
document.head.appendChild(style);

// Initialize preloader when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.preloaderManager = new PreloaderManager();
});