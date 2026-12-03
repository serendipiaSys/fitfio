/**
 * Animaciones de scroll del sitio. Se reinician en cada navegación (View Transitions).
 *
 *  data-reveal                → aparece desde abajo (por defecto)
 *  data-reveal="fade|blur|scale|left|right|image"
 *  data-stagger="80"          → en un contenedor: escalona a sus hijos [data-reveal] (ms entre cada uno)
 *  data-parallax="0.15"       → la imagen interna se desplaza más lento que el scroll (solo compu)
 *  data-count                 → número que cuenta desde 0 al entrar en pantalla (ej. "3–5" anima el 3 y el 5)
 */
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let io: IntersectionObserver | undefined;
let parallaxOff: (() => void) | undefined;

function stagger() {
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((parent) => {
    const step = Number(parent.dataset.stagger || 80);
    const base = Number(parent.dataset.staggerBase || 0);
    parent.querySelectorAll<HTMLElement>(':scope > [data-reveal], :scope > * > [data-reveal]').forEach((el, i) => {
      el.style.setProperty('--delay', `${base + i * step}ms`);
    });
  });
}

function countUp(el: HTMLElement) {
  const original = el.dataset.countText ?? el.textContent ?? '';
  el.dataset.countText = original;
  const nums = [...original.matchAll(/\d+/g)];
  if (!nums.length || reduce()) return;
  const dur = 1200;
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    let i = 0;
    el.textContent = original.replace(/\d+/g, () => String(Math.round(Number(nums[i++][0]) * e)));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function observe() {
  io?.disconnect();
  io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('is-visible');
      if (el.hasAttribute('data-count')) countUp(el);
      io!.unobserve(el);
    }),
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('[data-reveal],[data-count]').forEach((el) => io!.observe(el));
}

function parallax() {
  parallaxOff?.();
  const els = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
  if (!els.length || reduce() || !matchMedia('(min-width: 768px)').matches) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const speed = Number(el.dataset.parallax || 0.15);
      // tope = margen extra que da el scale(1.18), para que nunca se vea el borde
      const max = (r.height * 0.18) / 2 - 2;
      const offset = Math.max(-max, Math.min(max, (r.top + r.height / 2 - vh / 2) * -speed));
      const inner = el.firstElementChild as HTMLElement | null;
      if (inner) inner.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.18)`;
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  update();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  parallaxOff = () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
}

document.addEventListener('astro:page-load', () => { stagger(); observe(); parallax(); });
document.addEventListener('astro:before-swap', () => { io?.disconnect(); parallaxOff?.(); });
