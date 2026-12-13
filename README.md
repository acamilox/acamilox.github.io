# Portfolio personal — Andrés Camilo Camacho Labrador

Sitio estático (HTML/CSS/JS) alojado en GitHub Pages. Sin frameworks, sin build: abre `index.html` y funciona.

## Qué hay dentro

**Hero** — Nombre, rol (Backend / Python / IA), enlaces a GitHub, LinkedIn y correo.

**Stack técnico** — Iconos con tooltip: Python, FastAPI, PostgreSQL, Docker, Git, Linux, Bash, VS Code, OpenCode, Claude, Codex, OpenClaw. Cada uno enlaza a su web oficial.

**Experiencia** — Dos tarjetas:
- Social Medical Data (2024–actualidad): APIs REST, migración a PostgreSQL, Docker, JWT, testing.
- Banco Agrario (2022–2024): Soporte, automatización, SQL Server, reporting.

**Formación** — Ingeniería de Sistemas, Universidad Piloto de Colombia (2018–2024). Materias relevantes y proyecto de grado.

**Proyectos** — Tres tarjetas plantilla (vacías, lista para rellenar) con estructura: etiqueta, título, descripción, stack, features y botón deshabilitado.

**Diagramas de arquitectura** — Tres diagramas ER (Mermaid) renderizados en tarjetas: Task Manager, Auth JWT, URL Shortener.

**Mis Configuraciones** — Accesos directos a mis dotfiles y configs públicas: Neovim, Tmux, Ghostty, OpenCode, Codex, Zsh, Git, P10K, Aerospac.

**Contacto** — Formulario simple (Formspree) + enlaces directos a GitHub, LinkedIn, Email.

## Detalles técnicos

- **Tema oscuro** técnico, tipografía JetBrains Mono + Geist.
- **Responsive**: mobile-first, breakpoints en 640/1024px.
- **Favicon** SVG animado (terminal `$` con cursor parpadeante).
- **Accesibilidad**: landmarks, aria-labels, foco visible, contraste AA.
- **JS mínimo**: toggle tema (persistido en localStorage), año dinámico en footer, scroll suave, intersección para animaciones.

## Estructura

```
.
├── index.html      # Todo el contenido
├── styles.css      # Estilos completos
├── script.js       # Interacciones mínimas
├── favicon.svg     # Favicon animado
├── icons/          # Logos SVG (stack)
├── perfil.jpg      # Foto (añadir manualmente)
└── CV-Andres-Camacho-Labrador.pdf
```

## Despliegue

Push a `main` → GitHub Pages publica automáticamente en `https://acamilox.github.io`.

---

Hecho a mano. Sin generadores, sin dependencias innecesarias.