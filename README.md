# StackHub

Directorio curado de recursos para diseño y desarrollo web: iconos, ilustraciones, fuentes, colores, componentes, librerías, hosting, APIs y herramientas de IA.

**Web:** https://stackhub-app.vercel.app

## Funciones

- Búsqueda global con `Ctrl K` / `⌘K` (o `/`) y página `/search?q=`.
- Filtros por precio (Gratis · Freemium · De pago), etiqueta y orden en cada categoría.
- Página propia para cada recurso (`/<categoría>/<id>`) con relacionados y datos estructurados.
- Favoritos guardados en el navegador (`/favoritos`).
- Etiqueta «Nuevo» para recursos añadidos en los últimos 45 días.

## Desarrollo

```bash
npm install
npm run dev
```

El formulario de `/contacto` envía con [Web3Forms](https://web3forms.com). Define la clave en `.env.local` y en las variables de entorno de Vercel:

```bash
NEXT_PUBLIC_WEB3FORMS_KEY=tu-access-key
```

## Añadir un recurso

1. Añade una entrada en la categoría correspondiente de [`data/resources.js`](data/resources.js):

   ```js
   {
     "id": "heroicons",              // único, en kebab-case
     "title": "Heroicons",
     "description": "Una o dos frases en español.",
     "url": "https://heroicons.com/",
     "tags": ["Icons", "SVG", "Tailwind"],
     "pricing": "free",              // free | freemium | paid
     "addedAt": "2026-11-29"         // activa la etiqueta «Nuevo»
   }
   ```

2. Genera su imagen: `npm run capture-images` captura con Chrome/Edge headless las webs que aún no tienen `public/images/resources/<id>.webp` (1200×900, WebP). Para rehacer una: `npm run capture-images -- <id>`.

Las categorías se definen en [`data/categories.js`](data/categories.js).

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run capture-images` | Captura las imágenes que faltan |
| `npm run check-links` | Comprueba que todos los enlaces responden (también corre cada lunes en GitHub Actions) |
| `npm run build` | Build de producción + sitemap |

## Contribuir

Sugiere recursos desde [este formulario](https://github.com/davidvillard/StackHub/issues/new?template=nuevo-recurso.yml) o envía un pull request.
