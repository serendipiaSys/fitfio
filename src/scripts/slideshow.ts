/**
 * Carrusel genérico con fundido. Marcado esperado:
 *  [data-slideshow data-autoplay="4000"]
 *    [data-slide] ... (el primero visible)
 *    [data-prev] [data-next] [data-dot]
 * Pausa al pasar el mouse, desliza con el dedo y respeta "reducir movimiento".
 */
const ACTIVE = 'is-active';

function init(root: HTMLElement) {
  if (root.dataset.ready) return;
  root.dataset.ready = '1';
  const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
  const dots = [...root.querySelectorAll<HTMLElement>('[data-dot]')];
  if (slides.length < 2) { slides[0]?.classList.add(ACTIVE); return; }
  const delay = Number(root.dataset.autoplay || 0);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;
  let timer: number | undefined;

  const go = (n: number) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      const on = k === i;
      s.classList.toggle(ACTIVE, on);
      s.setAttribute('aria-hidden', String(!on));
      s.querySelectorAll<HTMLElement>('a,button').forEach((el) => (el.tabIndex = on ? 0 : -1));
    });
    dots.forEach((d, k) => { d.classList.toggle(ACTIVE, k === i); d.setAttribute('aria-current', String(k === i)); });
  };
  const stop = () => timer && clearInterval(timer);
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
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  go(0);
  start();
}

document.querySelectorAll<HTMLElement>('[data-slideshow]').forEach(init);
