# Capstone · Sitio web (`capstoneside.com`)

Sitio institucional de **Capstone** (*Data on your side™*) construido con **Astro** en modo estático (`output: 'static'`), optimizado para rendimiento (zero-JS por defecto en el cliente), SEO técnico e indexación por buscadores y asistentes de IA. Incluye formulario de contacto con función serverless en Vercel vía SMTP.

---

## Comandos

```sh
npm install
npm run dev       # http://localhost:4321 (sitio estático en desarrollo)
npm run build     # compilación Astro → dist/ (HTML estático + sitemap.xml + robots.txt + llms*.txt)
npm run preview   # previsualiza dist/ localmente
```

> Nota: Para probar `/api/contact` localmente con funciones serverless de Vercel podés usar `vercel dev`.

---

## Estructura del proyecto

```text
astro.config.mjs           Configuración de Astro (output: 'static', build.format: 'file')
vercel.json                Build, outputDirectory: dist, cleanUrls, cabeceras de caché y seguridad
api/
  contact.js               Función serverless (POST /api/contact): validación, antispam y envío SMTP
public/
  assets/
    img/                   Imágenes, logos de clientes, casos y productos (incl. SVG y PNG)
    video/                 Video de fondo (hero-bg.mp4)
src/
  layouts/
    BaseLayout.astro       <head> SEO completo, meta OG/Twitter, hreflang, JSON-LD, Footer y Lightbox
  components/
    Header.astro           Navegación sticky, mega-menú de productos y selector ES/EN
    HomePage.astro         Composición de secciones de la home
    Hero.astro             Hero con spotlight interactivo y collage de dispositivos
    Clients.astro          Marquesina de logos de clientes
    Services.astro         Contadores animados y acordeón de servicios
    Products.astro         Showcase de Enerflux y FidelyFlux + casos destacados
    Videos.astro           Sección de testimonios en video
    Cases.astro            Portfolio filtrable por categoría con grid adaptativo
    Quote.astro            Cita de marca
    HowWeWork.astro        Metodología en 4 pasos sobre video de fondo
    Team.astro             Equipo fundador
    Contact.astro          Datos de contacto y formulario conectado a /api/contact
    CaseStudy.astro        Plantilla completa para cada ruta de caso de éxito
    Lightbox.astro         Modal global para reproducción de videos (YouTube nocookie)
    Footer.astro           Pie de página
  pages/
    index.astro            Home en español (/)
    en.astro               Home en inglés (/en)
    404.astro              Página 404 con noindex
    casos/[slug].astro     Rutas estáticas de casos en español (/casos/<slug>)
    en/cases/[slug].astro  Rutas estáticas de casos en inglés (/en/cases/<slug>)
    sitemap.xml.js         Endpoint estático para sitemap.xml con hreflang
    robots.txt.js          Endpoint estático para robots.txt (buscadores + bots de IA)
    llms.txt.js            Resumen Markdown para IA en español (/llms.txt)
    llms-full.txt.js       Detalle completo Markdown para IA en español (/llms-full.txt)
    en/llms.txt.js         Resumen Markdown para IA en inglés (/en/llms.txt)
    en/llms-full.txt.js    Detalle completo Markdown para IA en inglés (/en/llms-full.txt)
  lib/
    llms.js                Generador de contenido Markdown para llms.txt / llms-full.txt
  data.js                  Contenido en español (servicios, casos, videos)
  data.en.js               Contenido en inglés (servicios, casos, videos)
  i18n.js                  Helpers de idioma (content, t, homePath, anchor, OG_LOCALE)
  seo.js                   Dominio canónico, rutas, metas por página y grafos JSON-LD
  styles.css               Estilos globales, animaciones y responsive
```

---

## Idiomas (español e inglés)

| Página | Español | Inglés |
|---|---|---|
| Inicio | `/` | `/en` |
| Casos de éxito | `/casos/<slug>` | `/en/cases/<slug>` |
| Resumen IA | `/llms.txt` | `/en/llms.txt` |
| Detalle IA | `/llms-full.txt` | `/en/llms-full.txt` |

- **Contenido**: `src/data.js` (`es`) y `src/data.en.js` (`en`) comparten exactamente la misma estructura. Al modificar uno, actualizar el otro.
- **Textos de interfaz**: cada componente `.astro` define su diccionario local `TEXT = { es: {…}, en: {…} }` resuelto con `t(TEXT, lang)` desde `src/i18n.js`.
- **Conmutación de idioma**: `pathIn(path, lang)` en `src/seo.js` enlaza cada ruta a su equivalente exacto en el otro idioma.

---

## SEO e indexación (Buscadores + IA)

- **HTML estático puro**: todas las rutas se precompilan a HTML en `dist/` sin depender de JavaScript para renderizar el contenido.
- **Rutas dedicadas por caso**: `/casos/provincia-de-san-luis`, `/casos/mia-world`, `/casos/alohar`, `/casos/centro-de-estudios-digestivos`, `/casos/acf-fiorentina`, `/casos/fabiani-gioiellerie`, `/casos/gazeta-celesi` (y sus equivalentes en `/en/cases/...`).
- **Metadatos completos por página**: `<title>`, `description`, `canonical`, `hreflang` (`es`, `en`, `x-default`), `robots`, Open Graph (`og:locale`, `og:locale:alternate`, `og:image`, etc.) y Twitter Card.
- **Datos estructurados JSON-LD (`schema.org`)**: `Organization` (oficinas en Mar del Plata y Madrid, contacto, fundadores), `WebSite`, `WebPage`, `ItemList`, `Service`, `SoftwareApplication` (Enerflux y FidelyFlux), `VideoObject`, `Article` y `BreadcrumbList`.
- **Crawlers de IA**: `robots.txt` habilita explícitamente `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-User`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, entre otros, además de exponer `/llms.txt` y `/llms-full.txt`.

### Cómo agregar un nuevo caso de éxito

1. Agregar el caso en `CASES` y `CASE_PAGES` dentro de `src/data.js` y `src/data.en.js`.
2. Registrar su slug y títulos SEO en `CASE_SLUGS` y `CASE_TITLES` dentro de `src/seo.js`.
3. Ejecutar `npm run build`: Astro generará automáticamente las páginas `/casos/<slug>`, `/en/cases/<slug>`, el `sitemap.xml` y los `llms*.txt`.

---

## Formulario de contacto (`/api/contact`)

La función serverless [api/contact.js](api/contact.js) recibe `POST /api/contact`, valida campos y longitud, filtra bots mediante campo trampa (*honeypot*), aplica rate limiting por IP (5 envíos cada 10 minutos) y envía el correo por SMTP con `replyTo` al remitente. Los envíos desde `/en` incluyen `[EN]` en el asunto.

Variables de entorno (ver [.env.example](.env.example)):

| Variable | Uso |
|---|---|
| `SMTP_PASS` | Contraseña de la casilla SMTP. Obligatoria en producción. |
| `SMTP_USER` | Usuario SMTP (por defecto `hi@capstoneside.com`). |
| `SMTP_HOST` / `SMTP_PORT` | Servidor y puerto SMTP (por defecto `smtp.domain.com` y `465` SSL; con `587` usa STARTTLS). |
| `CONTACT_TO` | Destinatarios separados por coma (por defecto `hi@capstoneside.com`). |
| `CONTACT_FROM` | Remitente visible (por defecto `Capstone Web <SMTP_USER>`). |
| `SITE_URL` | Dominio canónico usado en build (por defecto `https://www.capstoneside.com`). |

---

## Deploy en Vercel

1. Importar el repositorio en Vercel (`vercel.json` configura `framework: "astro"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, `cleanUrls: true` y cabeceras de seguridad/caché).
2. Configurar las variables de entorno en **Vercel → Settings → Environment Variables** (al menos `SMTP_PASS`).
3. Tras el primer deploy, registrar `https://<dominio>/sitemap.xml` en Google Search Console y Bing Webmaster Tools.
