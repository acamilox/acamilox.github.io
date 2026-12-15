const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
const links = document.querySelectorAll('#links a');
const sections = [...links].map(link => document.querySelector(link.hash));

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

menu.hidden = false;
nav.classList.add('interactive');
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

function highlightSection() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  // Varios destinos pueden compartir la última posición de desplazamiento.
  const target = bottom && sections.find(section =>
    '#' + section.id === location.hash && section.getBoundingClientRect().top >= 74
  );
  const current = bottom ? (target ? sections.indexOf(target) : links.length - 1) :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= 140);
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
highlightSection();

const theme = document.querySelector('#theme');
const root = document.documentElement;

function updateThemeButton() {
  const dark = root.dataset.theme === 'dark';
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--panel').trim();
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';
}

updateThemeButton();
theme.hidden = false;
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateThemeButton();
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {
    // El tema sigue funcionando si el navegador bloquea el almacenamiento.
  }
});

// El contenido siempre está visible si el navegador no admite las animaciones.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const entrances = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entrances.unobserve(entry.target);
      entry.target.classList.add('entered');
    }
  });
  document.querySelectorAll('.projects article, .job').forEach(item => entrances.observe(item));
}

// Las imágenes seleccionadas solo se muestran en este navegador.
document.querySelectorAll('.diagram input').forEach(input => {
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;
    const frame = input.closest('.diagram');
    const note = document.querySelector('.preview-note');
    const image = new Image();
    image.alt = file.name;
    const url = URL.createObjectURL(file);
    image.onload = () => {
      URL.revokeObjectURL(url);
      frame.querySelector('img')?.remove();
      frame.prepend(image);
      note.textContent = 'Vista previa local. Las imágenes se borran al recargar la página.';
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      note.textContent = 'No se pudo mostrar la imagen. Exporta el diagrama como PNG o SVG.';
    };
    image.src = url;
    input.value = '';
  });
});
