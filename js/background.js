/* ==========================================================================
   3D Background Animation Manager
   ========================================================================== */

class BackgroundManager {
    constructor() {
        this.canvas = document.getElementById('background-canvas');
        this.particles = document.querySelectorAll('.particle');
        this.mouseX = 0;
        this.mouseY = 0;
        this.isMouseMoving = false;
        
        this.init();
    }
    
    init() {
        this.setupMouseTracking();
        this.setupParticleInteraction();
        this.createAdditionalEffects();
    }
    
    setupMouseTracking() {
        let mouseTimeout;
        
        document.addEventListener('mousemove', (e) => {
            this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
            this.isMouseMoving = true;
            
            clearTimeout(mouseTimeout);
            mouseTimeout = setTimeout(() => {
                this.isMouseMoving = false;
            }, 150);
            
            this.updateParticlePositions();
        });
    }
    
    setupParticleInteraction() {
        this.particles.forEach((particle, index) => {
            // Set random initial positions
            const randomX = Math.random() * 100;
            const randomY = Math.random() * 100;
            
            gsap.set(particle, {
                left: `${randomX}%`,
                top: `${randomY}%`,
                scale: Math.random() * 0.5 + 0.5
            });
            
            // Add unique floating animation
            gsap.to(particle, {
                x: `+=${Math.random() * 200 - 100}`,
                y: `+=${Math.random() * 200 - 100}`,
                rotation: 360,
                duration: 20 + Math.random() * 20,
                repeat: -1,
                yoyo: true,
                ease: "none"
            });
            
            // Add subtle pulsing
            gsap.to(particle, {
                opacity: Math.random() * 0.3 + 0.3,
                scale: Math.random() * 0.3 + 0.7,
                duration: 3 + Math.random() * 4,
                repeat: -1,
                yoyo: true,
                ease: "power2.inOut",
                delay: Math.random() * 2
            });
        });
    }
    
    updateParticlePositions() {
        if (!this.isMouseMoving) return;
        
        this.particles.forEach((particle, index) => {
            const factor = (index % 3 + 1) * 0.03;
            const offsetX = this.mouseX * factor * 20;
            const offsetY = this.mouseY * factor * 20;
            
            gsap.to(particle, {
                x: `+=${offsetX}`,
                y: `+=${offsetY}`,
                duration: 2,
                ease: "power2.out"
            });
        });
    }
    
    createAdditionalEffects() {
        // Create floating geometric shapes
        this.createFloatingShapes();
        
        // Add scroll-based parallax
        this.setupScrollParallax();
    }
    
    createFloatingShapes() {
        const shapes = ['circle', 'triangle', 'square'];
        
        for (let i = 0; i < 5; i++) {
            const shape = document.createElement('div');
            const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
            
            shape.className = `floating-shape ${shapeType}`;
            shape.style.cssText = `
                position: absolute;
                width: ${20 + Math.random() * 30}px;
                height: ${20 + Math.random() * 30}px;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                opacity: ${Math.random() * 0.3 + 0.1};
                pointer-events: none;
            `;
            
            if (shapeType === 'circle') {
                shape.style.borderRadius = '50%';
                shape.style.background = `rgba(0, 212, 255, ${Math.random() * 0.3 + 0.1})`;
            } else if (shapeType === 'triangle') {
                shape.style.width = '0';
                shape.style.height = '0';
                shape.style.borderLeft = '15px solid transparent';
                shape.style.borderRight = '15px solid transparent';
                shape.style.borderBottom = `30px solid rgba(139, 92, 246, ${Math.random() * 0.3 + 0.1})`;
            } else {
                shape.style.background = `rgba(255, 0, 110, ${Math.random() * 0.3 + 0.1})`;
                shape.style.transform = 'rotate(45deg)';
            }
            
            this.canvas.appendChild(shape);
            
            // Animate the shape
            gsap.to(shape, {
                y: -window.innerHeight - 100,
                rotation: 360,
                duration: 15 + Math.random() * 10,
                repeat: -1,
                ease: "none",
                delay: Math.random() * 10
            });
        }
    }
    
    setupScrollParallax() {
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            
            // Parallax effect for particles
            this.particles.forEach((particle, index) => {
                gsap.to(particle, {
                    y: -100 - (index * 10),
                    scrollTrigger: {
                        trigger: document.body,
                        start: "top top",
                        end: "bottom top",
                        scrub: true
                    }
                });
            });
        }
    }
    
    // Method to add dynamic particles based on user interaction
    addInteractiveParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'interactive-particle';
        particle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 4px;
            height: 4px;
            background: var(--primary-color);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
        `;
        
        this.canvas.appendChild(particle);
        
        // Animate the particle
        gsap.to(particle, {
            opacity: 0,
            scale: 0,
            y: -100,
            duration: 2,
            ease: "power2.out",
            onComplete: () => particle.remove()
        });
    }
}

// Initialize background manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.backgroundManager = new BackgroundManager();
});