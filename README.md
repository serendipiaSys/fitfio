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
- `banner.jpg`
- `enfoque-fuerza.jpg`
- `enfoque-hibrido.jpg`
- `enfoque-hipertrofia.jpg`
- `extra-presencial.jpg`
- `extra-recetario.jpg`
- `extra-rutina.jpg`
- `fiorella-2.jpg`
- `fiorella.jpg`
- `hero-mobile.jpg`
- `hero.jpg`
- `intro.jpg`
- `programa.jpg`
- `testimonios-fondo.jpg`

Recomendado: JPG de 2000 px de ancho como máximo y menos de 400 KB cada una.

## Publicar en Vercel
1. Correr `npm run check:contenido` y no publicar hasta que diga ✓.
2. Subir esta carpeta a un repo de GitHub.
3. En vercel.com: **Add New → Project**, importar el repo. Vercel detecta Astro solo y no hay que configurar nada.
4. Agregar el dominio propio en **Settings → Domains**.
