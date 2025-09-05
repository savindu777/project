/* ==========================================================================
   GitHub Projects Fetcher
   ========================================================================== */

class ProjectsManager {
    constructor() {
        this.username = 'savindu777';
        this.projectsGrid = document.getElementById('projects-grid');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.projects = [];
        this.filteredProjects = [];
        this.currentFilter = 'all';
        
        this.init();
    }
    
    init() {
        this.setupFilterButtons();
        this.fetchProjects();
    }
    
    setupFilterButtons() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const filter = e.target.getAttribute('data-filter');
                this.setActiveFilter(filter);
                this.filterProjects(filter);
            });
        });
    }
    
    setActiveFilter(filter) {
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        this.currentFilter = filter;
    }

    async fetchProjects() {
    try {
        const response = await fetch(
            `https://api.github.com/users/${this.username}/repos?sort=updated&per_page=12`,
            {
                headers: {
                    Accept: "application/vnd.github.mercy-preview+json"
                }
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const repos = await response.json();

        this.projects = repos
            .filter(repo => !repo.fork && !repo.archived)
            .map(repo => this.transformRepo(repo));

        this.renderProjects();

    } catch (error) {
        console.error('Error fetching projects:', error);
        this.renderFallbackProjects();
    }
}




    
    // async fetchProjects() {
    //     try {
    //         const response = await fetch(`https://api.github.com/users/${this.username}/repos?sort=updated&per_page=12`);
            
    //         if (!response.ok) {
    //             throw new Error(`HTTP error! status: ${response.status}`);
    //         }
            
    //         const repos = await response.json();
            
    //         // Filter out forks and add additional metadata
    //         this.projects = repos
    //             .filter(repo => !repo.fork && !repo.archived)
    //             .map(repo => this.transformRepo(repo));
            
    //         this.renderProjects();
            
    //     } catch (error) {
    //         console.error('Error fetching projects:', error);
    //         this.renderFallbackProjects();
    //     }
    // }
    
    transformRepo(repo) {
        // Determine project category based on language and topics
        const category = this.categorizeProject(repo);
        
        return {
            id: repo.id,
            name: repo.name,
            description: repo.description || 'No description available',
            language: repo.language,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            url: repo.html_url,
            homepage: repo.homepage,
            topics: repo.topics || [],
            updated: new Date(repo.updated_at),
            category: category
        };
    }
    
    categorizeProject(repo) {
        const language = repo.language?.toLowerCase() || '';
        const topics = repo.topics || [];
        const name = repo.name.toLowerCase();
        
        // Mobile projects
        if (language.includes('swift') || 
            language.includes('kotlin') || 
            language.includes('dart') ||
            topics.some(topic => ['mobile', 'android', 'ios', 'flutter', 'react-native'].includes(topic.toLowerCase()))) {
            return 'mobile';
        }
        
        // API projects
        if (language.includes('python') ||
            language.includes('node') ||
            language.includes('go') ||
            topics.some(topic => ['api', 'backend', 'server', 'express', 'fastapi'].includes(topic.toLowerCase())) ||
            name.includes('api') ||
            name.includes('backend') ||
            name.includes('server')) {
            return 'api';
        }
        
        // Default to web
        return 'web';
    }
    
    renderProjects() {
        // Remove skeleton loaders
        this.clearSkeletonLoaders();
        
        // Render all projects initially
        this.filteredProjects = [...this.projects];
        this.updateProjectsDisplay();
        
        // Animate project cards
        if (window.AnimationManager) {
            setTimeout(() => {
                window.AnimationManager.animateProjectCards();
            }, 100);
        }
    }
    
    clearSkeletonLoaders() {
        const skeletons = document.querySelectorAll('.project-skeleton');
        skeletons.forEach(skeleton => skeleton.remove());
    }
    
    filterProjects(category) {
        if (category === 'all') {
            this.filteredProjects = [...this.projects];
        } else {
            this.filteredProjects = this.projects.filter(project => project.category === category);
        }
        
        this.updateProjectsDisplay();
    }
    
    updateProjectsDisplay() {
        // Fade out current projects
        gsap.to('.project-card', {
            opacity: 0,
            y: 20,
            duration: 0.3,
            stagger: 0.05,
            onComplete: () => {
                this.renderProjectCards();
                this.animateProjectsIn();
            }
        });
    }
    
    renderProjectCards() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => card.remove());
        
        if (this.filteredProjects.length === 0) {
            this.renderEmptyState();
            return;
        }
        
        this.filteredProjects.forEach(project => {
            const projectCard = this.createProjectCard(project);
            this.projectsGrid.appendChild(projectCard);
        });
    }
    
    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-category', project.category);
        
        const languageIcon = this.getLanguageIcon(project.language);
        const formattedDate = this.formatDate(project.updated);
        
        card.innerHTML = `
            <div class="project-image">
                ${languageIcon}
                <div class="project-stats">
                    <span class="stat">⭐ ${project.stars}</span>
                    <span class="stat">🍴 ${project.forks}</span>
                </div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.language ? `<span class="project-tag">${project.language}</span>` : ''}
                    ${project.topics.slice(0, 3).map(topic => `<span class="project-tag">${topic}</span>`).join('')}
                    <span class="project-tag date">${formattedDate}</span>
                </div>
                <div class="project-links">
                    <a href="${project.url}" target="_blank" class="project-link">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        View Code
                    </a>
                    ${project.homepage ? `
                        <a href="${project.homepage}" target="_blank" class="project-link">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M10 6V8H5V19H16V14H18V20A1 1 0 0 1 17 21H4A1 1 0 0 1 3 20V7A1 1 0 0 1 4 6H10ZM21 3V11H19L19 6.413L11.207 14.207L9.793 12.793L17.585 5H13V3H21Z"/>
                            </svg>
                            Live Demo
                        </a>
                    ` : ''}
                </div>
            </div>
        `;
        
        // Add hover effects
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -10,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        return card;
    }
    
    getLanguageIcon(language) {
        const icons = {
            'JavaScript': '🟨',
            'TypeScript': '🔷',
            'Python': '🐍',
            'Java': '☕',
            'C++': '⚡',
            'React': '⚛️',
            'Vue': '💚',
            'HTML': '🌐',
            'CSS': '🎨',
            'PHP': '🐘',
            'Ruby': '💎',
            'Go': '🔵',
            'Rust': '🦀',
            'Swift': '🍎',
            'Kotlin': '🤖'
        };
        
        return `<span class="language-icon">${icons[language] || '📁'}</span>`;
    }
    
    formatDate(date) {
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) return '1 day ago';
        if (diffDays < 30) return `${diffDays} days ago`;
        if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
        return `${Math.floor(diffDays / 365)} years ago`;
    }
    
    animateProjectsIn() {
        gsap.from('.project-card', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out(1.7)"
        });
    }
    
    renderEmptyState() {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.innerHTML = `
            <div class="empty-content">
                <div class="empty-icon">📁</div>
                <h3>No projects found</h3>
                <p>No projects match the selected filter.</p>
            </div>
        `;
        
        this.projectsGrid.appendChild(emptyState);
        
        gsap.from('.empty-state', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out"
        });
    }
    
    renderFallbackProjects() {
        this.clearSkeletonLoaders();
        
        // Fallback projects data
        const fallbackProjects = [
            {
                id: 1,
                name: 'Portfolio Website',
                description: 'A modern, responsive portfolio website built with vanilla JavaScript and GSAP animations.',
                language: 'JavaScript',
                stars: 15,
                forks: 3,
                url: 'https://github.com/savindu777/portfolio',
                homepage: null,
                topics: ['portfolio', 'gsap', 'responsive'],
                category: 'web'
            }
            
        ];
        
        this.projects = fallbackProjects;
        this.filteredProjects = [...this.projects];
        this.renderProjectCards();
        this.animateProjectsIn();
    }
}

// Additional CSS for project stats and empty state
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .project-stats {
        position: absolute;
        top: var(--spacing-sm);
        right: var(--spacing-sm);
        display: flex;
        gap: var(--spacing-xs);
    }
    
    .stat {
        background: rgba(0, 0, 0, 0.7);
        color: var(--text-primary);
        padding: var(--spacing-xs) var(--spacing-sm);
        border-radius: var(--border-radius-sm);
        font-size: 0.75rem;
        font-family: var(--font-mono);
    }
    
    .language-icon {
        font-size: 3rem;
    }
    
    .project-tag.date {
        background: var(--accent-color);
        color: var(--bg-primary);
    }
    
    .empty-state {
        grid-column: 1 / -1;
        text-align: center;
        padding: var(--spacing-3xl);
    }
    
    .empty-content {
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: var(--border-radius-lg);
        padding: var(--spacing-3xl);
        backdrop-filter: blur(10px);
    }
    
    .empty-icon {
        font-size: 3rem;
        margin-bottom: var(--spacing-lg);
    }
    
    .empty-content h3 {
        color: var(--text-primary);
        margin-bottom: var(--spacing-sm);
    }
    
    .empty-content p {
        color: var(--text-secondary);
    }
`;
document.head.appendChild(additionalStyles);

// Initialize projects manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.projectsManager = new ProjectsManager();
});