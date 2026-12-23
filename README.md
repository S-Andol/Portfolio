# Portfolio — Sergio Andolcetti

Sitio personal publicado en **[andol.dev](https://andol.dev)**.
Desarrollo de software, datos y automatización, con seis años de experiencia en Supply Chain.

Sitio estático, sin build ni dependencias: HTML + CSS + JavaScript vanilla, en español, inglés e italiano.

## Estructura

```text
.
├── index.html          # Única página; el texto por defecto está en español
├── css/styles.css      # Estilos (tokens de color y tipografía en :root)
├── js/
│   ├── i18n.js         # Traducciones ES / EN / IT: fuente de verdad de los textos
│   └── main.js         # Menú móvil, sección activa, Gantt, filtros, copiar email, galería
├── img/                # Capturas (WebP), foto, favicon, imagen para redes (og-image.png)
├── Certificados/       # Certificados enlazados desde Formación
├── cv-es.pdf, cv-en.pdf, cv-it.pdf   # "Descargar CV" sigue el idioma activo
├── tests/check.mjs     # Pruebas estáticas (sin dependencias)
├── robots.txt, sitemap.xml
└── README.md
```

## Correrlo en local

No hay nada que instalar. Cualquier servidor estático sirve:

```bash
python -m http.server 8000
```

Y abrir <http://localhost:8000>. Para compartir un idioma concreto: `?lang=en` o `?lang=it`.

## Pruebas

```bash
node tests/check.mjs
```

Comprueba que:

- las claves de traducción coinciden en ES, EN e IT, sin textos vacíos;
- cada clave usada en el HTML existe en `js/i18n.js`, incluidas las de las galerías;
- cada archivo local referenciado (imágenes, certificados, CV de cada idioma) existe;
- los enlaces con `target="_blank"` llevan `rel="noopener"`;
- las imágenes tienen `alt`, `width` y `height`;
- no hay ids repetidos ni anclas internas rotas;
- los botones tienen nombre accesible;
- hay un único `h1` y la página declara su idioma.

## Cómo editar contenido

**Textos.** Todo texto visible lleva `data-i18n="clave"` (o `data-i18n-aria` / `data-i18n-alt` para `aria-label` y `alt`). Al cargar, `js/i18n.js` reemplaza el contenido según el idioma, así que un cambio de texto se hace en **dos lugares**:

1. `js/i18n.js`: la clave en los tres bloques (`es`, `en`, `it`). Es lo que se ve en pantalla.
2. `index.html`: el texto por defecto en español (lo que ven buscadores y navegadores sin JS).

`i18n.js` también actualiza el título del documento, la meta descripción, `og:title`, el enlace del CV y recuerda el idioma elegido.

**Agregar un proyecto destacado.** Copiar un `<article class="case" data-cat="…">` en `index.html`.

- `data-cat` define los filtros y admite varias categorías separadas por espacio: `web`, `data`, `auto`, `iot`, `desktop`.
- Cada caso tiene Problema, Solución y Estado (o "Mi participación"), tecnologías y enlaces. El estado debe ser el real.
- Para una galería, usar `data-gallery='[{"src":"./img/x.webp","t":"clave_titulo","s":"clave_subtitulo"}]'`.
- Las imágenes van en `img/` en WebP (~1440 px de ancho), con `width`, `height` y `loading="lazy"`.

Un proyecto secundario va como `<li class="other" data-cat="…">` en "Otros proyectos". Los contadores de los filtros se calculan solos.

**Trayectoria.** Cada barra del Gantt usa `--from` y `--to` en años decimales (2019.75 = octubre 2019). La escala va de 2013 a 2027.

**Caché.** Los `<link>` y `<script>` llevan `?v=N`. Al cambiar CSS o JS, subir ese número en `index.html`.

## Publicación

El remoto es `github.com/S-Andol/Portfolio` (rama `main`). El sitio público se sirve desde el servidor propio en `andol.dev`.

## Créditos

- Tipografía: [IBM Plex Sans, Sans Condensed y Mono](https://www.ibm.com/plex/) (SIL Open Font License), vía Google Fonts.
- Íconos de contacto: trazos basados en [Feather](https://feathericons.com/) (MIT).
