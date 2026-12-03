/**
 * Carrusel con fundido. Marcado: [data-slideshow data-autoplay="4000"] > [data-slide], [data-prev], [data-next], [data-dot]
 * Pausa con el mouse, se desliza con el dedo, respeta "reducir movimiento" y se limpia al cambiar de página.
 */
const cleanups: (() => void)[] = [];

function init(root: HTMLElement) {
  const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
  const dots = [...root.querySelectorAll<HTMLElement>('[data-dot]')];
  if (slides.length < 2) { slides[0]?.classList.add('is-active'); return; }
  const delay = Number(root.dataset.autoplay || 0);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;
  let timer: number | undefined;

  const go = (n: number) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      const on = k === i;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', String(!on));
      s.querySelectorAll<HTMLElement>('a,button').forEach((el) => (el.tabIndex = on ? 0 : -1));
    });
    dots.forEach((d, k) => { d.classList.toggle('is-active', k === i); d.setAttribute('aria-current', String(k === i)); });
  };
  const stop = () => { if (timer) clearInterval(timer); timer = undefined; };
  const start = () => { stop(); if (delay && !reduce) timer = window.setInterval(() => go(i + 1), delay); };

  root.querySelector('[data-prev]')?.addEventListener('click', () => { go(i - 1); start(); });
  root.querySelector('[data-next]')?.addEventListener('click', () => { go(i + 1); start(); });
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); start(); }));
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  let x0: number | null = null;
  root.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { go(dx < 0 ? i + 1 : i - 1); start(); }
    x0 = null;
  });
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVis);
  cleanups.push(() => { stop(); document.removeEventListener('visibilitychange', onVis); });

  go(0);
  start();
}

document.addEventListener('astro:page-load', () => {
  document.querySelectorAll<HTMLElement>('[data-slideshow]').forEach(init);
});
document.addEventListener('astro:before-swap', () => { cleanups.splice(0).forEach((f) => f()); });
