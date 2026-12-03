# FIVÉ · Wellness & Movement by Fiorella

Sitio estático hecho con **Astro 5 + Tailwind CSS 4**, para alojar en **Vercel**.

## Uso
```bash
npm install
npm run dev               # http://localhost:4321
npm run build             # genera dist/
npm run check:contenido   # lista lo que falta antes de publicar
```

## Dónde se edita
| Qué | Archivo |
|---|---|
| Textos, precios, links de pago, WhatsApp, Instagram, preguntas frecuentes | `src/data/site.ts` |
| Colores y tipografías | bloque `@theme` en `src/styles/global.css` |
| Fotos | `public/img/` (los nombres van abajo) |

Mientras una foto no existe, la web muestra un recuadro con el nombre del archivo que falta.

## Fotos que hay que subir a `public/img/`
- `banner.png` — PNG con fondo transparente
- `extra-recetario.jpg`
- `extra-rutina.jpg`
- `fiorella-banner-mobile.jpg`
- `fiorella-banner.jpg`
- `fiorella-cta.jpg`
- `fiorella.jpg`
- `firma.png` — PNG transparente (opcional)
- `franja-mobile.jpg`
- `franja.jpg` — 1440×600 (celular: 780×1000)
- `hero-1-mobile.jpg`
- `hero-1.jpg` — 1440×600 (celular: 1080×1080)
- `hero-2-mobile.jpg`
- `hero-2.jpg` — 1440×600 (celular: 1080×1080)
- `hero-3-mobile.jpg`
- `hero-3.jpg` — 1440×600 (celular: 1080×1080)
- `intro.png` — PNG cuadrado, puede tener fondo transparente
- `programa-banner-mobile.jpg`
- `programa-banner.jpg`
- `programa-card.jpg`
- `programa-fiorella.jpg`
- `programa-split.png`
- `programas-cta.jpg`
- `recetario-card.jpg`
- `rutina-card.jpg`
- `testimonio-1.jpg` — 1440×600
- `testimonio-2.jpg` — 1440×600
- `testimonio-3.jpg` — 1440×600

Recomendado: JPG de 2000 px de ancho como máximo y menos de 400 KB cada una.

## Publicar en Vercel
1. Correr `npm run check:contenido` y no publicar hasta que diga ✓.
2. Subir esta carpeta a un repo de GitHub.
3. En vercel.com: **Add New → Project**, importar el repo. Vercel detecta Astro solo y no hay que configurar nada.
4. Agregar el dominio propio en **Settings → Domains**.
