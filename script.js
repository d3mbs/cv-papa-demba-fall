// ===== Language Data Structure =====
const languageData = {
    en: {
        title: "Papa Demba Fall - Resume",
        name: "Papa Demba Fall",
        jobTitle: "IT Technician & Network Specialist",
        tagline: "Expert in network infrastructure, system administration, and IT training with extensive experience in Windows/Linux environments",
        contactInfo: {
            email: "p_demba@hotmail.com",
            phone: "+221 77 513 67 88",
            location: "Thiaroye Azur, Dakar, Senegal",
            family: "Married, 5 children"
        },
        sections: {
            summary: {
                title: "Professional Summary",
                content: "Experienced IT Technician with 15+ years of expertise in network administration, system maintenance, and IT training. Specialized in Windows/Linux environments, CISCO networking technologies, and VPN implementations. Proven track record in inventory management, technical support, and training delivery across diverse professional environments."
            },
            experience: {
                title: "Work Experience",
                jobs: [
                    {
                        title: "IT Trainer",
                        company: "Centre de Recherche et d'essai de Sacré-Cœur",
                        period: "Jan 2022 - Present",
                        achievements: [
                            "Delivered comprehensive IT training programs to diverse groups",
                            "Developed curriculum for computer literacy and network fundamentals",
                            "Provided hands-on training in Windows and Linux operating systems",
                            "Mentored trainees in practical IT skills and troubleshooting techniques"
                        ]
                    },
                    {
                        title: "Delivery Manager",
                        company: "Société Commerciale NDIENNE",
                        period: "May 2013 - Dec 2021",
                        achievements: [
                            "Managed inventory and logistics for efficient product delivery",
                            "Handled invoicing and billing systems for commercial operations",
                            "Provided IT maintenance and technical support for company infrastructure",
                            "Streamlined delivery processes and improved operational efficiency"
                        ]
                    },
                    {
                        title: "Assistant Network Administrator",
                        company: "Radiodiffusion Télévision Sénégalaise (RTS)",
                        period: "Oct 2010 - Dec 2010",
                        achievements: [
                            "Implemented VPN connection using OpenVPN between two RTS sites",
                            "Configured network infrastructure for broadcast operations",
                            "Assisted in maintaining television broadcasting network systems",
                            "Gained experience in enterprise-level network management"
                        ]
                    },
                    {
                        title: "Network Administrator",
                        company: "Centre de Pratique Comptables et Fiscales (CPCF)",
                        period: "Apr 2009 - Jul 2009",
                        achievements: [
                            "Designed and deployed complete network infrastructure using Open Source solutions",
                            "Implemented cost-effective networking solutions for financial services environment",
                            "Configured servers and workstations for accounting and fiscal operations",
                            "Provided ongoing network maintenance and user support"
                        ]
                    }
                ]
            },
            education: {
                title: "Education",
                items: [
                    {
                        degree: "Master 1 in Network & Telecommunications",
                        school: "SUP'INFO",
                        period: "2008 - 2009",
                        details: "Master 1 of Computer Science option Network & Telecommunications"
                    },
                    {
                        degree: "Bachelor of Computer Science (BCS)",
                        school: "SUP'INFO",
                        period: "2006 - 2007",
                        details: "Network & Telecommunications specialization"
                    },
                    {
                        degree: "Diplôme Professionnel Spécialisé (DPS)",
                        school: "SUP'INFO",
                        period: "2005 - 2006",
                        details: "Computer Network specialization"
                    },
                    {
                        degree: "Technicien Supérieur Network & Telecommunications",
                        school: "ESP (École Supérieure Polytechnique)",
                        period: "2004 - 2005",
                        details: ""
                    },
                    {
                        degree: "Baccalauréat Série S2",
                        school: "Lycée Blaise Diagne",
                        period: "2003 - 2004",
                        details: "Scientific series with Mathematics and Physics focus"
                    }
                ]
            },
            skills: {
                title: "Technical Skills",
                categories: [
                    {
                        title: "Operating Systems",
                        skills: ["Windows", "Linux", "System Configuration", "Installation"]
                    },
                    {
                        title: "Networking & Infrastructure",
                        skills: ["CISCO Technologies", "VPN Implementation", "OpenVPN", "LAN/WAN Design", "Network Configuration", "Wireless Networks"]
                    },
                    {
                        title: "Development & Programming",
                        skills: ["Scratch", "App Inventor", "Open Source Solutions"]
                    },
                    {
                        title: "Technical Support",
                        skills: ["Computer Diagnostics", "Hardware Repair", "IT Maintenance", "Technical Training", "Troubleshooting"]
                    },
                    {
                        title: "Languages",
                        skills: ["Wolof (Native)", "French (Fluent)", "English (Good Level)", "German (Basic)"]
                    }
                ]
            },
            projects: {
                title: "Key Professional Projects",
                items: [
                    {
                        title: "VPN Implementation - RTS Broadcasting Network",
                        description: "Designed and implemented secure VPN connection using OpenVPN technology to establish reliable communication between two Radiodiffusion Télévision Sénégalaise (RTS) broadcast sites.",
                        technologies: ["OpenVPN", "Network Security", "Linux", "Broadcasting Infrastructure"]
                    },
                    {
                        title: "Complete Network Infrastructure - CPCF",
                        description: "Designed and deployed comprehensive network infrastructure for the Centre de Pratique Comptables et Fiscales using cost-effective Open Source solutions, including server configuration and workstation setup.",
                        technologies: ["Open Source", "Network Design", "Server Administration", "Financial Services IT"]
                    },
                    {
                        title: "Educational App Development",
                        description: "Developed interactive educational applications using visual programming environments to support IT training programs and make programming concepts accessible to beginners.",
                        technologies: ["Scratch", "App Inventor", "Educational Technology", "Visual Programming"]
                    }
                ]
            }
        }
    },
    fr: {
        title: "Papa Demba Fall - CV",
        name: "Papa Demba Fall",
        jobTitle: "Technicien Informatique & Spécialiste Réseau",
        tagline: "Expert en infrastructure réseau, administration système et formation informatique avec une vaste expérience dans les environnements Windows/Linux",
        contactInfo: {
            email: "p_demba@hotmail.com",
            phone: "+221 77 513 67 88",
            location: "Thiaroye Azur, Dakar, Sénégal",
            family: "Marié, 5 enfants"
        },
        sections: {
            summary: {
                title: "Résumé Professionnel",
                content: "Technicien informatique expérimenté avec plus de 15 ans d'expertise en administration réseau, maintenance système et formation informatique. Spécialisé dans les environnements Windows/Linux, les technologies réseau CISCO et l'implémentation VPN. Expérience prouvée en gestion d'inventaire, support technique et formation dans divers environnements professionnels."
            },
            experience: {
                title: "Expériences Professionnelles",
                jobs: [
                    {
                        title: "Formateur en Informatique",
                        company: "Centre de Recherche et d'essai de Sacré-Cœur",
                        period: "Jan 2022 - Présent",
                        achievements: [
                            "Formation complète en informatique pour groupes diversifiés",
                            "Développement de programmes de formation en informatique",
                            "Formation pratique sur les systèmes d'exploitation Windows et Linux",
                            "Encadrement des stagiaires en compétences IT pratiques et techniques de dépannage"
                        ]
                    },
                    {
                        title: "Responsable Livraison",
                        company: "Société Commerciale NDIENNE",
                        period: "Mai 2013 - Déc 2021",
                        achievements: [
                            "Gestion d'inventaire et logistique pour livraison efficace des produits",
                            "Gestion de systèmes de facturation pour opérations commerciales",
                            "Maintenance informatique et support technique pour l'infrastructure d'entreprise",
                            "Optimisation des processus de livraison et amélioration de l'efficacité opérationnelle"
                        ]
                    },
                    {
                        title: "Assistant Administrateur Réseau",
                        company: "Radiodiffusion Télévision Sénégalaise (RTS)",
                        period: "Oct 2010 - Déc 2010",
                        achievements: [
                            "Mise en place de liaison VPN avec OpenVPN entre deux sites RTS",
                            "Configuration d'infrastructure réseau pour opérations de diffusion",
                            "Assistance dans la maintenance des systèmes réseau de télédiffusion",
                            "Expérience acquise en gestion réseau de niveau entreprise"
                        ]
                    },
                    {
                        title: "Administrateur Réseau",
                        company: "Centre de Pratique Comptables et Fiscales (CPCF)",
                        period: "Avr 2009 - Jui 2009",
                        achievements: [
                            "Conception et déploiement d'infrastructure réseau complète avec solutions Open Source",
                            "Implémentation de solutions réseau économiques pour environnement de services financiers",
                            "Configuration de serveurs et postes de travail pour opérations comptables et fiscales",
                            "Maintenance réseau continue et support utilisateur"
                        ]
                    }
                ]
            },
            education: {
                title: "Formation",
                items: [
                    {
                        degree: "Master 1 en Réseau & Télécoms",
                        school: "SUP'INFO",
                        period: "2008 - 2009",
                        details: "Master 1 of Computer Science option Réseau & Télécoms"
                    },
                    {
                        degree: "Bachelor of Computer Science (BCS)",
                        school: "SUP'INFO",
                        period: "2006 - 2007",
                        details: "Option Réseau Télécoms"
                    },
                    {
                        degree: "Diplôme Professionnel Spécialisé (DPS)",
                        school: "SUP'INFO",
                        period: "2005 - 2006",
                        details: "Option Réseau Informatique"
                    },
                    {
                        degree: "Technicien Supérieur Réseau & Télécoms",
                        school: "ESP (École Supérieure Polytechnique)",
                        period: "2004 - 2005",
                        details: ""
                    },
                    {
                        degree: "Baccalauréat Série S2",
                        school: "Lycée Blaise Diagne",
                        period: "2003 - 2004",
                        details: "Série scientifique avec spécialisation Mathématiques et Physique"
                    }
                ]
            },
            skills: {
                title: "Compétences Techniques",
                categories: [
                    {
                        title: "Systèmes d'Exploitation",
                        skills: ["Windows", "Linux", "Configuration Système", "Installation"]
                    },
                    {
                        title: "Réseau & Infrastructure",
                        skills: ["Technologies CISCO", "Implémentation VPN", "OpenVPN", "Conception LAN/WAN", "Configuration Réseau", "Réseaux Sans Fil"]
                    },
                    {
                        title: "Développement & Programmation",
                        skills: ["Scratch", "App Inventor", "Solutions Open Source"]
                    },
                    {
                        title: "Support Technique",
                        skills: ["Diagnostics Informatiques", "Réparation Matérielle", "Maintenance IT", "Formation Technique", "Dépannage"]
                    },
                    {
                        title: "Langues",
                        skills: ["Wolof (Maternelle)", "Français (Courant)", "Anglais (Bon Niveau)", "Allemand (Notions)"]
                    }
                ]
            },
            projects: {
                title: "Projets Professionnels Clés",
                items: [
                    {
                        title: "Implémentation VPN - Réseau de Diffusion RTS",
                        description: "Conception et mise en place d'une liaison VPN sécurisée utilisant la technologie OpenVPN pour établir une communication fiable entre deux sites de la Radiodiffusion Télévision Sénégalaise (RTS).",
                        technologies: ["OpenVPN", "Sécurité Réseau", "Linux", "Infrastructure de Diffusion"]
                    },
                    {
                        title: "Infrastructure Réseau Complète - CPCF",
                        description: "Conception et déploiement d'une infrastructure réseau complète pour le Centre de Pratique Comptables et Fiscales utilisant des solutions Open Source économiques, incluant la configuration serveur et postes de travail.",
                        technologies: ["Open Source", "Conception Réseau", "Administration Serveur", "IT Services Financiers"]
                    },
                    {
                        title: "Développement d'Applications Éducatives",
                        description: "Développement d'applications éducatives interactives utilisant des environnements de programmation visuelle pour soutenir les programmes de formation IT et rendre les concepts de programmation accessibles aux débutants.",
                        technologies: ["Scratch", "App Inventor", "Technologie Éducative", "Programmation Visuelle"]
                    }
                ]
            }
        }
    }
};

// ===== Language Management =====
class LanguageManager {
    constructor() {
        this.languageToggleBtn = document.getElementById('language-btn');
        this.currentLanguage = this.getStoredLanguage() || this.getSystemLanguage();
        
        this.init();
    }
    
    init() {
        // Apply stored language
        this.applyLanguage(this.currentLanguage);
        
        // Add event listener for language toggle
        if (this.languageToggleBtn) {
            this.languageToggleBtn.addEventListener('click', () => this.toggleLanguage());
        }
    }
    
    getSystemLanguage() {
        const browserLang = navigator.language || navigator.userLanguage;
        return browserLang.startsWith('fr') ? 'fr' : 'en';
    }
    
    getStoredLanguage() {
        return localStorage.getItem('resume-language');
    }
    
    applyLanguage(language) {
        const data = languageData[language];
        if (!data) return;
        
        // Update page title
        document.title = data.title;
        
        // Update header content
        this.updateElement('.name', data.name);
        this.updateElement('.title', data.jobTitle);
        this.updateElement('.tagline', data.tagline);
        
        // Update contact info
        const contactItems = document.querySelectorAll('.contact-item');
        if (contactItems.length >= 4) {
            contactItems[0].querySelector('a').textContent = data.contactInfo.email;
            contactItems[1].querySelector('a').textContent = data.contactInfo.phone;
            contactItems[2].querySelector('span:not(.icon)').textContent = data.contactInfo.location;
            contactItems[3].querySelector('span:not(.icon)').textContent = data.contactInfo.family;
        }
        
        // Update sections
        this.updateSummarySection(data.sections.summary);
        this.updateExperienceSection(data.sections.experience);
        this.updateEducationSection(data.sections.education);
        this.updateSkillsSection(data.sections.skills);
        this.updateProjectsSection(data.sections.projects);
        
        this.updateLanguageButton(language);
        this.currentLanguage = language;
        localStorage.setItem('resume-language', language);
    }
    
    updateElement(selector, content) {
        const element = document.querySelector(selector);
        if (element) {
            element.textContent = content;
        }
    }
    
    updateSummarySection(data) {
        const section = document.querySelector('.summary');
        if (section) {
            this.updateElement('.summary .section-title', data.title);
            section.querySelector('p').textContent = data.content;
        }
    }
    
    updateExperienceSection(data) {
        const section = document.querySelector('.experience');
        if (section) {
            this.updateElement('.experience .section-title', data.title);
            const jobs = section.querySelectorAll('.job');
            
            data.jobs.forEach((jobData, index) => {
                if (jobs[index]) {
                    const job = jobs[index];
                    this.updateElement(`#job-${index} .job-title`, jobData.title);
                    this.updateElement(`#job-${index} .company`, jobData.company);
                    this.updateElement(`#job-${index} .period`, jobData.period);
                    
                    const achievements = job.querySelectorAll('.achievements li');
                    jobData.achievements.forEach((achievement, achIndex) => {
                        if (achievements[achIndex]) {
                            achievements[achIndex].textContent = achievement;
                        }
                    });
                }
            });
        }
    }
    
    updateEducationSection(data) {
        const section = document.querySelector('.education');
        if (section) {
            this.updateElement('.education .section-title', data.title);
            const items = section.querySelectorAll('.education-item');
            
            data.items.forEach((itemData, index) => {
                if (items[index]) {
                    const item = items[index];
                    const degree = item.querySelector('.degree');
                    const school = item.querySelector('.school');
                    const period = item.querySelector('.period');
                    const details = item.querySelector('.education-details');
                    
                    if (degree) degree.textContent = itemData.degree;
                    if (school) school.textContent = itemData.school;
                    if (period) period.textContent = itemData.period;
                    if (details && itemData.details) details.textContent = itemData.details;
                }
            });
        }
    }
    
    updateSkillsSection(data) {
        const section = document.querySelector('.skills');
        if (section) {
            this.updateElement('.skills .section-title', data.title);
            const categories = section.querySelectorAll('.skill-category');
            
            data.categories.forEach((categoryData, index) => {
                if (categories[index]) {
                    const category = categories[index];
                    const title = category.querySelector('.skill-category-title');
                    const skillTags = category.querySelectorAll('.skill-tag');
                    
                    if (title) title.textContent = categoryData.title;
                    
                    categoryData.skills.forEach((skill, skillIndex) => {
                        if (skillTags[skillIndex]) {
                            skillTags[skillIndex].textContent = skill;
                        }
                    });
                }
            });
        }
    }
    
    updateProjectsSection(data) {
        const section = document.querySelector('.projects');
        if (section) {
            this.updateElement('.projects .section-title', data.title);
            const projects = section.querySelectorAll('.project');
            
            data.items.forEach((projectData, index) => {
                if (projects[index]) {
                    const project = projects[index];
                    const title = project.querySelector('.project-title');
                    const description = project.querySelector('.project-description');
                    const techTags = project.querySelectorAll('.tech-tag');
                    
                    if (title) title.textContent = projectData.title;
                    if (description) description.textContent = projectData.description;
                    
                    projectData.technologies.forEach((tech, techIndex) => {
                        if (techTags[techIndex]) {
                            techTags[techIndex].textContent = tech;
                        }
                    });
                }
            });
        }
    }
    
    updateLanguageButton(language) {
        if (this.languageToggleBtn) {
            this.languageToggleBtn.innerHTML = language === 'fr' ? '🇬🇧' : '🇫🇷';
            this.languageToggleBtn.setAttribute('aria-label', 
                language === 'fr' ? 'Switch to English' : 'Basculer vers le français'
            );
        }
    }
    
    toggleLanguage() {
        const newLanguage = this.currentLanguage === 'fr' ? 'en' : 'fr';
        this.applyLanguage(newLanguage);
        
        // Add a subtle animation effect
        this.languageToggleBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.languageToggleBtn.style.transform = '';
        }, 100);
    }
}

// ===== Theme Management =====
class ThemeManager {
    constructor() {
        this.themeToggleBtn = document.getElementById('theme-btn');
        this.currentTheme = this.getStoredTheme() || this.getSystemTheme();
        
        this.init();
    }
    
    init() {
        // Apply stored theme
        this.applyTheme(this.currentTheme);
        
        // Add event listener for theme toggle
        if (this.themeToggleBtn) {
            this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
        }
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('resume-theme')) {
                this.currentTheme = e.matches ? 'dark' : 'light';
                this.applyTheme(this.currentTheme);
            }
        });
    }
    
    getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    
    getStoredTheme() {
        return localStorage.getItem('resume-theme');
    }
    
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeButton(theme);
        this.currentTheme = theme;
        localStorage.setItem('resume-theme', theme);
    }
    
    updateThemeButton(theme) {
        if (this.themeToggleBtn) {
            this.themeToggleBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
            this.themeToggleBtn.setAttribute('aria-label', 
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            );
        }
    }
    
    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);
        
        // Add a subtle animation effect
        this.themeToggleBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.themeToggleBtn.style.transform = '';
        }, 100);
    }
}

// ===== Smooth Scrolling for Anchor Links =====
class SmoothScroller {
    constructor() {
        this.init();
    }
    
    init() {
        // Add smooth scrolling to all internal anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// ===== Interactive Animations =====
class AnimationManager {
    constructor() {
        this.observedElements = new Set();
        this.init();
    }
    
    init() {
        // Create intersection observer for fade-in animations
        this.createIntersectionObserver();
        
        // Add hover effects to interactive elements
        this.addHoverEffects();
        
        // Add typing effect to name (optional enhancement)
        this.addTypingEffect();
    }
    
    createIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.observedElements.has(entry.target)) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    this.observedElements.add(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe all sections for fade-in animation
        document.querySelectorAll('.section').forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(section);
        });
    }
    
    addHoverEffects() {
        // Add ripple effect to buttons
        document.querySelectorAll('button, .project-links a').forEach(element => {
            element.addEventListener('click', (e) => {
                this.createRippleEffect(e);
            });
        });
        
        // Add subtle parallax effect to header
        const header = document.querySelector('.header');
        if (header) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const parallax = scrolled * 0.3;
                header.style.transform = `translateY(${parallax}px)`;
            });
        }
    }
    
    createRippleEffect(e) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        // Add ripple styles dynamically
        if (!document.querySelector('.ripple-styles')) {
            const style = document.createElement('style');
            style.className = 'ripple-styles';
            style.textContent = `
                .ripple {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.6);
                    transform: scale(0);
                    animation: ripple-animation 0.6s linear;
                    pointer-events: none;
                }
                
                @keyframes ripple-animation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                
                button, .project-links a {
                    position: relative;
                    overflow: hidden;
                }
            `;
            document.head.appendChild(style);
        }
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    addTypingEffect() {
        const nameElement = document.querySelector('.name');
        if (nameElement && nameElement.textContent.trim()) {
            const originalText = nameElement.textContent;
            nameElement.textContent = '';
            
            let index = 0;
            const typeWriter = () => {
                if (index < originalText.length) {
                    nameElement.textContent += originalText.charAt(index);
                    index++;
                    setTimeout(typeWriter, 100);
                } else {
                    // Add blinking cursor effect
                    nameElement.style.borderRight = '2px solid rgba(255, 255, 255, 0.8)';
                    nameElement.style.animation = 'blink-cursor 1s infinite';
                    
                    // Remove cursor after 3 seconds
                    setTimeout(() => {
                        nameElement.style.borderRight = 'none';
                        nameElement.style.animation = 'none';
                    }, 3000);
                }
            };
            
            // Add cursor blinking animation
            if (!document.querySelector('.cursor-styles')) {
                const style = document.createElement('style');
                style.className = 'cursor-styles';
                style.textContent = `
                    @keyframes blink-cursor {
                        0%, 50% { border-color: rgba(255, 255, 255, 0.8); }
                        51%, 100% { border-color: transparent; }
                    }
                `;
                document.head.appendChild(style);
            }
            
            // Start typing effect after a short delay
            setTimeout(typeWriter, 500);
        }
    }
}

// ===== Accessibility Enhancements =====
class AccessibilityManager {
    constructor() {
        this.init();
    }
    
    init() {
        // Add keyboard navigation support
        this.addKeyboardSupport();
        
        // Add skip link for keyboard users
        this.addSkipLink();
        
        // Enhance focus indicators
        this.enhanceFocusIndicators();
        
        // Add reduced motion support
        this.addReducedMotionSupport();
    }
    
    addKeyboardSupport() {
        // Add keyboard support for theme toggle
        const themeBtn = document.getElementById('theme-btn');
        if (themeBtn) {
            themeBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    themeBtn.click();
                }
            });
        }
        
        // Add keyboard support for language toggle
        const languageBtn = document.getElementById('language-btn');
        if (languageBtn) {
            languageBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    languageBtn.click();
                }
            });
        }
        
        // Add keyboard navigation for project links
        document.querySelectorAll('.project-links a').forEach(link => {
            link.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    link.click();
                }
            });
        });
    }
    
    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        
        // Add skip link styles
        const style = document.createElement('style');
        style.textContent = `
            .skip-link {
                position: absolute;
                top: -40px;
                left: 6px;
                background: var(--text-accent);
                color: white;
                padding: 8px;
                text-decoration: none;
                border-radius: 4px;
                z-index: 1001;
                transition: top 0.3s ease;
            }
            
            .skip-link:focus {
                top: 6px;
            }
        `;
        document.head.appendChild(style);
        
        // Add skip link to page
        document.body.insertBefore(skipLink, document.body.firstChild);
        
        // Add main content ID
        const container = document.querySelector('.container');
        if (container) {
            container.id = 'main-content';
            container.setAttribute('tabindex', '-1');
        }
    }
    
    enhanceFocusIndicators() {
        const style = document.createElement('style');
        style.textContent = `
            *:focus {
                outline: 2px solid var(--text-accent);
                outline-offset: 2px;
            }
            
            .theme-toggle button:focus,
            .language-toggle button:focus {
                outline: 3px solid rgba(59, 130, 246, 0.5);
                outline-offset: 2px;
            }
        `;
        document.head.appendChild(style);
    }
    
    addReducedMotionSupport() {
        // Check if user prefers reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            const style = document.createElement('style');
            style.textContent = `
                *,
                *::before,
                *::after {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                    scroll-behavior: auto !important;
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// ===== Performance Optimizer =====
class PerformanceOptimizer {
    constructor() {
        this.init();
    }
    
    init() {
        // Lazy load images
        this.lazyLoadImages();
        
        // Optimize scroll listeners
        this.optimizeScrollListeners();
        
        // Preload critical resources
        this.preloadCriticalResources();
    }
    
    lazyLoadImages() {
        const images = document.querySelectorAll('img');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            observer.unobserve(img);
                        }
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        }
    }
    
    optimizeScrollListeners() {
        let ticking = false;
        
        const updateScrollEffects = () => {
            // Update any scroll-based effects here
            ticking = false;
        };
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        });
    }
    
    preloadCriticalResources() {
        // Preload Inter font if not already loaded
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap';
        link.as = 'style';
        document.head.appendChild(link);
    }
}

// ===== Print Optimization =====
class PrintManager {
    constructor() {
        this.init();
    }
    
    init() {
        window.addEventListener('beforeprint', () => this.optimizeForPrint());
        window.addEventListener('afterprint', () => this.restoreFromPrint());
    }
    
    optimizeForPrint() {
        // Ensure light theme for printing
        document.documentElement.setAttribute('data-theme', 'light');
        
        // Hide interactive elements
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.style.display = 'none';
        }
    }
    
    restoreFromPrint() {
        // Restore original theme
        const themeManager = window.themeManager;
        if (themeManager) {
            document.documentElement.setAttribute('data-theme', themeManager.currentTheme);
        }
        
        // Show interactive elements
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.style.display = '';
        }
    }
}

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all managers
    window.languageManager = new LanguageManager();
    window.themeManager = new ThemeManager();
    window.smoothScroller = new SmoothScroller();
    window.animationManager = new AnimationManager();
    window.accessibilityManager = new AccessibilityManager();
    window.performanceOptimizer = new PerformanceOptimizer();
    window.printManager = new PrintManager();
    
    // Add error handling for any initialization failures
    window.addEventListener('error', (e) => {
        console.warn('Resume script error:', e.message);
    });
    
    // Log successful initialization
    console.log('Resume template initialized successfully! 🎉');
    console.log('Features loaded: Language toggle, theme toggle, animations, accessibility enhancements');
});

// ===== Service Worker Registration (optional PWA support) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Only register if a service worker file exists
        fetch('/sw.js')
            .then(response => {
                if (response.status === 200) {
                    return navigator.serviceWorker.register('/sw.js');
                }
            })
            .then(registration => {
                if (registration) {
                    console.log('ServiceWorker registered successfully');
                }
            })
            .catch(error => {
                // Service worker not available, continue without it
            });
    });
}