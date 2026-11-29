/**
 * Portfolio JavaScript
 * Funcionalidad: menú móvil, scroll suave, formulario de contacto,
 * carga de proyectos, animaciones al scroll, habilidades con logos
 */

// ========================================
// DATA: Proyectos - Estructura lista para añadir
// Formato esperado:
// {
//     id: number,
//     title: string,           // Título del proyecto
//     description: string,     // Pequeña descripción (qué hace)
//     tools: string[],         // Herramientas/stack tecnológico
//     year: string,            // Año de creación (ej: "2025")
//     demoUrl: string,         // URL del demo en Vercel
//     githubUrl?: string       // Opcional: URL del repo GitHub
// }
// ========================================
const projects = [
    // Ejemplo de estructura (comenta o elimina cuando agregues proyectos reales):
    // {
    //     id: 1,
    //     title: 'Nombre del Proyecto',
    //     description: 'Breve descripción de qué hace el proyecto.',
    //     tools: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    //     year: '2025',
    //     demoUrl: 'https://mi-proyecto.vercel.app',
    //     githubUrl: 'https://github.com/acamilox/mi-proyecto'
    // },
];

// ========================================
// DATA: Tech Stack - EXACTO como GitHub README (skillicons.dev + custom inline)
// ========================================
const techStack = [
    {
        category: 'Lenguajes y Backend',
        // skillicons.dev para los estándar
        skillIcons: 'python,fastapi,mysql,mongodb,sqlite',
        perline: 5,
        // Custom icons inline (EXACTO del README)
        customIcons: [
            { name: 'PostgreSQL', url: 'https://www.postgresql.org/media/img/about/press/elephant.png', bg: '#336791', padding: 6 },
            { name: 'SQL Server', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg', bg: 'transparent', padding: 6 },
            { name: 'MariaDB',    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mariadb/mariadb-original.svg', bg: 'transparent', padding: 6 },
            { name: 'phpMyAdmin', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/phpmyadmin/phpmyadmin-original.svg', bg: 'transparent', padding: 6 },
        ]
    },
    {
        category: 'Cloud, DevOps, Herramientas de Automatización e Inteligencia Artificial',
        skillIcons: 'docker,azure,github,githubactions,git,postman,linux,bash,vscode',
        perline: 10,
        customIcons: [
            { name: 'OpenClaw', url: 'https://raw.githubusercontent.com/openclaw/openclaw/main/ui/public/favicon.svg', bg: '#242938', padding: 10 },
            { name: 'OpenCode', url: 'https://opencode.ai/brand/files/opencode-logo-dark.svg', bg: '#242938', padding: 10 },
            { name: 'Claude',   url: 'https://cdn.simpleicons.org/claude/D97757', bg: '#242938', padding: 10 },
            { name: 'Codex',    url: 'https://unpkg.com/@lobehub/icons-static-svg/icons/codex-color.svg', bg: '#242938', padding: 10 },
        ]
    }
];

// ========================================
// UTILIDADES
// ========================================
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

const createElement = (tag, attrs = {}, children = []) => {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
        if (key === 'class') el.className = value;
        else if (key === 'data') Object.entries(value).forEach(([k, v]) => el.dataset[k] = v);
        else if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2).toLowerCase(), value);
        else el.setAttribute(key, value);
    });
    children.forEach(child => {
        if (typeof child === 'string') el.appendChild(document.createTextNode(child));
        else if (child instanceof Node) el.appendChild(child);
    });
    return el;
};

// Cargar Tech Stack al DOM - EXACTO como GitHub README (skillicons.dev + custom inline)
const loadTechStack = () => {
    const container = $('#tech-stack');
    if (!container) return;

    container.innerHTML = '';

    techStack.forEach((group) => {
        // Categoría header
        if (group.category) {
            const catHeader = createElement('div', { class: 'tech-stack__category' }, [
                createElement('h3', { class: 'tech-stack__title' }, [group.category])
            ]);
            container.appendChild(catHeader);
        }

        // Contenedor de iconos (skillicons + custom inline, como en README)
        const iconsWrapper = createElement('div', { class: 'tech-stack__icons' });

        // 1. skillicons.dev image (primero, como en README)
        if (group.skillIcons) {
            const skillIconsUrl = `https://skillicons.dev/icons?i=${group.skillIcons}&perline=${group.perline}&theme=dark`;
            const img = createElement('img', {
                src: skillIconsUrl,
                alt: `${group.category} stack`,
                loading: 'lazy',
                class: 'tech-stack__skill-icons'
            });
            iconsWrapper.appendChild(img);
        }

        // 2. Custom icons INLINE (después de skillicons, con &nbsp; equivalentes)
        if (group.customIcons && group.customIcons.length > 0) {
            group.customIcons.forEach((icon) => {
                const img = createElement('img', {
                    src: icon.url,
                    alt: icon.name,
                    width: '56',
                    height: '56',
                    loading: 'lazy',
                    class: 'tech-stack__custom-icon-inline',
                    style: `background:${icon.bg};border-radius:16px;padding:${icon.padding}px`,
                    onerror: (e) => { e.target.style.display = 'none'; }
                });
                iconsWrapper.appendChild(img);
            });
        }

        container.appendChild(iconsWrapper);

        // Espacio entre categorías (como <br><br> en README)
        if (group.category) {
            const spacer = createElement('div', { class: 'tech-stack__spacer' });
            container.appendChild(spacer);
        }
    });
};

// ========================================
// NAVEGACIÓN MÓVIL
// ========================================
const initMobileNav = () => {
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');
    const links = $$('.nav__link', menu);

    if (!toggle || !menu) return;

    const closeMenu = () => {
        menu.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
        document.body.style.overflow = '';
    };

    const openMenu = () => {
        menu.classList.add('active');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Cerrar menú');
        document.body.style.overflow = 'hidden';
    };

    toggle.addEventListener('click', () => {
        if (menu.classList.contains('active')) closeMenu();
        else openMenu();
    });

    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Cerrar al hacer click fuera
    document.addEventListener('click', (e) => {
        if (menu.classList.contains('active') && !menu.contains(e.target) && !toggle.contains(e.target)) {
            closeMenu();
        }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('active')) {
            closeMenu();
            toggle.focus();
        }
    });
};

// ========================================
// HEADER SCROLL EFFECT
// ========================================
const initHeaderScroll = () => {
    const header = $('#header');
    if (!header) return;

    let lastScroll = 0;
    const threshold = 50;

    const handleScroll = () => {
        const currentScroll = window.scrollY;

        if (currentScroll > threshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
};

// ========================================
// SCROLL SUAVE PARA ENLACES INTERNOS
// ========================================
const initSmoothScroll = () => {
    $$('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = $(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = $('#header')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Actualizar URL sin recargar
                history.pushState(null, '', targetId);
            }
        });
    });
};

// ========================================
// ANIMACIONES AL SCROLL (Intersection Observer)
// ========================================
const initScrollAnimations = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        $$('.reveal').forEach(el => el.classList.add('visible'));
        return;
    }

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    $$('.reveal').forEach(el => observer.observe(el));
};

// Enhanced reveal with direction variants
const initRevealAnimations = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        $$('[class*="reveal-"]').forEach(el => el.classList.add('visible'));
        return;
    }

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    $$('[class*="reveal-"]').forEach(el => observer.observe(el));
};

// ========================================
// CARGA DE PROYECTOS
// ========================================
const renderProjects = () => {
    const grid = $('#projects-grid');
    if (!grid) return;

    grid.innerHTML = '';

    if (projects.length === 0) {
        // Mostrar 3 placeholders vacíos con estructura lista para usar
        const emptyCard = `
            <article class="project-card project-card--empty">
                <div class="project-card__content">
                    <h3 class="project-card__title">Título del proyecto</h3>
                    <p class="project-card__description">Pequeña descripción de qué hace el proyecto.</p>
                    <div class="project-card__meta">
                        <p class="project-card__tools">Herramientas: Python, FastAPI, PostgreSQL, Docker</p>
                        <span class="project-card__year">Año: 2025</span>
                    </div>
                    <div class="project-card__links">
                        <a class="project-card__link project-card__link--demo" href="#" target="_blank" rel="noopener">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                <polyline points="15 3 21 3 21 9"></polyline>
                                <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                            Ver Demo
                        </a>
                    </div>
                </div>
            </article>
        `;
        grid.innerHTML = emptyCard.repeat(3);
        return;
    }

    projects.forEach((project, index) => {
        const card = createElement('article', {
            class: 'project-card',
        }, [
            createElement('div', { class: 'project-card__content' }, [
                createElement('h3', { class: 'project-card__title' }, [project.title]),
                createElement('p', { class: 'project-card__description' }, [project.description]),
                createElement('div', { class: 'project-card__meta' }, [
                    createElement('p', { class: 'project-card__tools' }, ['Herramientas: ', project.tools.join(', ')]),
                    createElement('span', { class: 'project-card__year' }, [`Año: ${project.year}`])
                ]),
                createElement('div', { class: 'project-card__links' }, [
                    project.demoUrl && createElement('a', {
                        class: 'project-card__link project-card__link--demo',
                        href: project.demoUrl,
                        target: '_blank',
                        rel: 'noopener'
                    }, [
                        createElement('svg', {
                            xmlns: 'http://www.w3.org/2000/svg',
                            width: '16',
                            height: '16',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            stroke: 'currentColor',
                            'stroke-width': '2',
                            'stroke-linecap': 'round',
                            'stroke-linejoin': 'round'
                        }, [
                            createElement('path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }),
                            createElement('polyline', { points: '15 3 21 3 21 9' }),
                            createElement('line', { x1: '10', y1: '14', x2: '21', y2: '3' })
                        ]),
                        'Ver Demo'
                    ]),
                    project.githubUrl && createElement('a', {
                        class: 'project-card__link project-card__link--github',
                        href: project.githubUrl,
                        target: '_blank',
                        rel: 'noopener'
                    }, [
                        createElement('svg', {
                            xmlns: 'http://www.w3.org/2000/svg',
                            width: '16',
                            height: '16',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            stroke: 'currentColor',
                            'stroke-width': '2',
                            'stroke-linecap': 'round',
                            'stroke-linejoin': 'round'
                        }, [
                            createElement('path', { d: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22' })
                        ]),
                        'Código'
                    ])
                ])
            ])
        ]);

        grid.appendChild(card);
    });

    // Re-inicializar animaciones después de renderizar
    initScrollAnimations();
    initRevealAnimations();
};

// ========================================
// FORMULARIO DE CONTACTO (Formspree)
// ========================================
const initContactForm = () => {
    const form = $('#contact-form');
    const note = $('#form-note');
    if (!form || !note) return;

    const showMessage = (message, type = 'info') => {
        note.textContent = message;
        note.className = 'form__note';
        if (type !== 'info') note.classList.add(type);
    };

    const clearMessage = () => {
        note.textContent = '';
        note.className = 'form__note';
    };

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearMessage();

        const formData = new FormData(form);
        const data = {
            name: formData.get('name')?.trim(),
            email: formData.get('email')?.trim(),
            subject: formData.get('subject')?.trim(),
            message: formData.get('message')?.trim()
        };

        // Validación
        if (!data.name || !data.email || !data.subject || !data.message) {
            showMessage('Por favor completa todos los campos.', 'error');
            return;
        }

        if (!validateEmail(data.email)) {
            showMessage('Por favor ingresa un email válido.', 'error');
            return;
        }

        // Enviar a Formspree (configura tu endpoint en action del form)
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                showMessage('¡Mensaje enviado correctamente! Te responderé pronto.', 'success');
                form.reset();
            } else {
                throw new Error('Error en el envío');
            }
        } catch (error) {
            showMessage('Error al enviar. Intenta de nuevo o contáctame por email: acamicamacho@gmail.com', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });

    // Limpiar mensaje al empezar a escribir
    $$('input, textarea', form).forEach(input => {
        input.addEventListener('input', clearMessage, { once: true });
    });
};

// ========================================
// ACTIVE NAV LINK ON SCROLL
// ========================================
const initActiveNavLink = () => {
    const sections = $$('section[id]');
    const navLinks = $$('.nav__link');
    if (!sections.length || !navLinks.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -60% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
};

// ========================================
// CERTIFICATION INLINE PDF TOGGLE
// ========================================
const initCertificationToggle = () => {
    const toggles = $$('.certification__toggle');

    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const targetId = toggle.getAttribute('aria-controls');
            const details = document.getElementById(targetId);
            if (!details) return;

            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !isExpanded);
            details.hidden = isExpanded;
        });
    });
};

// ========================================
// EDUCATION DOCUMENTS INLINE PDF TOGGLE
// ========================================
const initEducationToggle = () => {
    const toggles = $$('.education__toggle');

    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const targetId = toggle.getAttribute('aria-controls');
            const details = document.getElementById(targetId);
            if (!details) return;

            // Toggle aria-expanded state
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !isExpanded);

            // Hide/show the corresponding details panel
            // When collapsing (isExpanded=true): add hidden attribute
            // When expanding (isExpanded=false): remove hidden attribute
            details.hidden = isExpanded;
        });
    });
};

// ========================================
// INICIALIZACIÓN
// ========================================
const init = () => {
    // Esperar a que el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
        return;
    }

    initMobileNav();
    initHeaderScroll();
    initSmoothScroll();
    initActiveNavLink();
    initContactForm();
    initCertificationToggle();
    initEducationToggle();

    // PRIMERO renderizar contenido dinámico
    renderProjects();
    loadTechStack();

    // LUEGO añadir clases de animación
    const addRevealClasses = () => {
        // Section titles - fade up
        $$('.section__title').forEach((el, i) => {
            el.classList.add('reveal-up');
            el.style.transitionDelay = `${i * 100}ms`;
        });

        // Section subtitle
        $$('.section__subtitle').forEach((el, i) => {
            el.classList.add('reveal-up');
            el.style.transitionDelay = `${i * 150}ms`;
        });

        // About text - fade up
        $$('.about__text p').forEach((el, i) => {
            el.classList.add('reveal-up');
            el.style.transitionDelay = `${i * 150}ms`;
        });

        // Tech Stack categories - fade up
        $$('.tech-stack__category').forEach((el, i) => {
            el.classList.add('reveal-up');
            el.style.transitionDelay = `${i * 150}ms`;
        });

        // Tech Stack icons - zoom in
        $$('.tech-stack__icons').forEach((el, i) => {
            el.classList.add('reveal-zoom');
            el.style.transitionDelay = `${i * 150}ms`;
        });

        // Timeline items - alternate left/right
        $$('.timeline__item').forEach((el, i) => {
            el.classList.add(i % 2 === 0 ? 'reveal-left' : 'reveal-right');
            el.style.transitionDelay = `${i * 150}ms`;
        });

        // Project cards - zoom in with stagger
        $$('.project-card').forEach((el, i) => {
            el.classList.add('reveal-zoom');
            el.style.transitionDelay = `${i * 100}ms`;
        });

        // Contact section
        $$('.contact__info').forEach((el, i) => {
            el.classList.add('reveal-left');
            el.style.transitionDelay = `${i * 150}ms`;
        });
        $$('.contact__form').forEach((el, i) => {
            el.classList.add('reveal-right');
            el.style.transitionDelay = `${i * 150}ms`;
        });

        // Certifications - fade up
        $$('.certification__item').forEach((el, i) => {
            el.classList.add('reveal-up');
            el.style.transitionDelay = `${i * 100}ms`;
        });

        // Hero elements
        $$('.hero__image').forEach((el, i) => {
            el.classList.add('reveal-zoom');
            el.style.transitionDelay = `${i * 200}ms`;
        });
        $$('.hero__name').forEach((el, i) => {
            el.classList.add('reveal-up');
            el.style.transitionDelay = `${i * 150}ms`;
        });
        $$('.hero__headline').forEach((el, i) => {
            el.classList.add('reveal-up');
            el.style.transitionDelay = `${i * 200}ms`;
        });
        $$('.hero__buttons').forEach((el, i) => {
            el.classList.add('reveal-up');
            el.style.transitionDelay = `${i * 200}ms`;
        });
        $$('.hero__social').forEach((el, i) => {
            el.classList.add('reveal-up');
            el.style.transitionDelay = `${i * 250}ms`;
        });
    };

    addRevealClasses();
    initScrollAnimations();
    initRevealAnimations();

    console.log('Portfolio inicializado correctamente 🚀');
};

// Ejecutar
init();