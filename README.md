# StudyFlow 
**StudyFlow** es una aplicación web ligera diseñada para ayudar a estudiantes (escolares, universitarios e independientes) a centralizar y organizar sus responsabilidades académicas en un solo lugar.

## Propósito y problema que resuelve
Muchos estudiantes gestionan sus pendientes, horarios y anotaciones de clase en herramientas dispersas, lo que provoca olvidos en las fechas de entrega y desorden en el material de estudio. **StudyFlow** resuelve este problema ofreciendo una plataforma unificada donde el usuario puede:

- Registrar y administrar sus **cursos** activos.
- Crear y marcar como completadas sus **tareas pendientes**, ordenadas automáticamente por fecha de entrega.
- Visualizar sus entregas en un **calendario mensual** interactivo.
- Redactar y clasificar **apuntes** por cada curso.

##  Arquitectura y tecnologías
El proyecto está construido con código puro y limpio (**~90% HTML5/CSS3 y ~10% JavaScript Vanilla**), sin dependencias externas ni frameworks:

- **HTML5 semántico:** Uso de etiquetas estructurales (`<header>`, `<nav>`, `<main>`, `<aside>`, `<section>`, `<footer>`), formularios accesibles con validación nativa (`input`, `select`, `radio`, `checkbox`) y plantillas reutilizables (`<template>`).
- **CSS3 modular (2 hojas de estilo):**
  - `css/estilos_ir.css`: Estilos para la página principal (`index.html`) y la sección de recursos (`recursos.html`), incluyendo diseño responsivo con CSS Grid/Flexbox, tipografías de Google Fonts (*Akaya Kanadaka* e *Inspiration*) y menú hamburguesa adaptable.
  - `css/estilos_p.css`: Estilos exclusivos para el panel de usuario (`panel.html`), con tipografía *Quicksand* de Google Fonts en la barra lateral, posicionamiento dinámico del calendario mediante variables CSS (`grid-column-start`) y ocultamiento automático de estados vacíos con `:has()`.
- **JavaScript Vanilla (`js/app.js`):** Script unificado que gestiona la accesibilidad del menú móvil, el inicio de sesión mediante `sessionStorage` y la persistencia de cursos, tareas y apuntes por usuario en `localStorage`.

## Estructura del proyecto
```text
├── index.html               # Página de inicio, presentación, galería y formulario de acceso
├── recursos.html            # Guía de uso y video motivacional incrustado
├── panel.html               # Panel interactivo de gestión académica (cursos, tareas, calendario, apuntes)
├── css/
│   ├── estilos_ir.css       # Hoja de estilos para index.html y recursos.html
│   └── estilos_p.css        # Hoja de estilos para panel.html
├── js/
│   └── app.js               # Lógica del menú responsivo, sesión y renderizado del panel
├── iconos/                  # Logotipos, banner e ilustraciones de la galería
└── documentos/
    └── Ley29733.pdf         # Documento legal de Protección de Datos Personales
```

## Despliegue en GitHub Pages
1. Sube todos los archivos del proyecto a la rama principal (`main`) de tu repositorio en GitHub, respetando la estructura de carpetas (`css/`, `js/`, `iconos/`, `documentos/`).
2. En tu repositorio de GitHub, dirígete a **Settings** (Configuración) > **Pages** (en el menú lateral izquierdo).
3. En la sección **Build and deployment**, selecciona **Deploy from a branch** como fuente (*Source*).
4. Elige la rama **`main`** y la carpeta **`/ (root)`**, luego haz clic en **Save**.
5. Espera unos segundos y recarga la página; GitHub mostrará la URL pública de tu sitio (por ejemplo: `https://tu-usuario.github.io/studyflow/`).

## Aspectos legales
El pie de página incluye acceso directo a los Términos y Condiciones y al documento oficial de la **Ley N.° 29733 (Ley de Protección de Datos Personales)** en formato PDF.