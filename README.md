# Andrés Camacho · Desarrollador backend junior

[Ver el portfolio en GitHub Pages](https://acamilox.github.io/)

Portfolio personal en español sobre desarrollo de APIs REST con Python y FastAPI, automatización de procesos y trabajo con bases de datos.

## Contenido

- **Inicio** presenta mi perfil y permite descargar el CV.
- **Sobre mí** presenta mi perfil y mis objetivos en arquitectura de software, Cloud Computing y DevOps.
- **Proyectos** reúne una API de autenticación con JWT, un gestor de tareas y un acortador de enlaces. Cada proyecto incluye tecnologías, detalles de implementación y acceso al repositorio.
- **Arquitectura** muestra un diagrama desplegable por proyecto con el flujo de una solicitud.
- **Experiencia y Stack** describen mi trayectoria profesional y las herramientas que utilizo, incluidas las de IA y automatización.
- **Formación, Certificados e Insignias** tienen accesos independientes desde el menú. Cada credencial enlaza a su página de verificación.
- **Contacto** permite redactar un correo en Gmail, iniciar una conversación en WhatsApp o abrir la bandeja de mensajes de Discord.

## Vista previa local

El sitio usa HTML, CSS y JavaScript sin dependencias de compilación. Puedes abrir `index.html` directamente o ejecutar este comando desde la raíz del repositorio con Python 3 instalado.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre [localhost:8000](http://localhost:8000/) en el navegador.

## Mantenimiento

| Archivo | Función |
| --- | --- |
| `index.html` | Contenido, navegación, enlaces y símbolos SVG |
| `styles.css` | Diseño adaptable, temas y animaciones que respetan la preferencia de movimiento reducido |
| `script.js` | Menú móvil, sección activa, preferencia de tema y animaciones al desplazarse |
| `fonts/` e `icons/` | Fuentes locales, ilustraciones y licencias |
| `perfil.jpg` y `CV-Andres-Camacho-Labrador.pdf` | Foto de perfil y hoja de vida descargable |

Al añadir una sección al menú, haz coincidir el destino del enlace con el atributo `id` de la sección. Antes de publicar, comprueba los enlaces de los proyectos y las credenciales, la descarga del CV y la navegación en móvil y escritorio.
