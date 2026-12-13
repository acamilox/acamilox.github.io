/* ==========================================================================
   Andrés Camacho — JS Vanilla
   Nav toggle, scroll reveal, active section, form, canvas, mermaid fallback
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------
   * Nav móvil
   * ------------------------------------------------------------------ */
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Cierra al hacer clic en un enlace
    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  /* ------------------------------------------------------------------
   * Scroll reveal
   * ------------------------------------------------------------------ */
  const revealTargets = document.querySelectorAll(
    '.section-header, .content-main, .stack-grid, .projects-grid, .practices-grid, .diagramas-grid, .formacion-grid, .cert-grid, .contact-grid'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealTargets.forEach((el) => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------------
   * Nav activo según sección visible
   * ------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  /* ------------------------------------------------------------------
   * Formulario de contacto — validación y feedback
   * ------------------------------------------------------------------ */
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (form && formStatus) {
    const CONTACT_EMAIL = 'acamicamacho@gmail.com';
    let statusTimer;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const subject = form.querySelector('#subject');
      const message = form.querySelector('#message');

      if (!name.value.trim()) {
        showStatus('Por favor escribe tu nombre.', 'error');
        name.focus();
        return;
      }
      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showStatus('Por favor escribe un email válido.', 'error');
        email.focus();
        return;
      }
      if (!subject.value.trim()) {
        showStatus('Por favor escribe un asunto.', 'error');
        subject.focus();
        return;
      }
      if (!message.value.trim()) {
        showStatus('Por favor escribe un mensaje.', 'error');
        message.focus();
        return;
      }

      const body = [
        `Nombre: ${name.value.trim()}`,
        `Email: ${email.value.trim()}`,
        '',
        message.value.trim(),
      ].join('\n');

      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject.value.trim())}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;

      showStatus(`Se abrió tu cliente de correo con el mensaje listo. Si no ocurre, escribe a ${CONTACT_EMAIL}.`, 'success');
    });

    function showStatus(text, type) {
      clearTimeout(statusTimer);
      formStatus.textContent = text;
      formStatus.className = `form-status ${type}`;
      statusTimer = setTimeout(() => {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }, 10000);
    }
  }

  /* ------------------------------------------------------------------
   * Background canvas — partículas sutiles
   * ------------------------------------------------------------------ */
  const canvas = document.getElementById('bg-canvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let width, height;
    const particles = [];
    const PARTICLE_COUNT = 50;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.3;
        this.vx = (Math.random() - 0.5) * 0.15;
        this.vy = (Math.random() - 0.5) * 0.15;
        this.opacity = Math.random() * 0.3 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) this.reset();
      }
      draw() {
        ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    resize();
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    function animate() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener('resize', resize);
  }

  /* ------------------------------------------------------------------
   * Mermaid — fallback si el CDN no responde: muestra el texto fuente
   * ------------------------------------------------------------------ */
  window.addEventListener('error', (e) => {
    const src = e.target && e.target.src;
    if (src && src.includes('mermaid')) {
      document.querySelectorAll('.mermaid-diagram .mermaid').forEach((el) => {
        el.style.whiteSpace = 'pre';
        el.style.fontFamily = 'var(--font-mono)';
        el.style.textAlign = 'left';
      });
    }
  }, true);
})();