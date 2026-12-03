/**
 * ════════════════════════════════════════════════════════════════
 *  CONTENIDO DEL SITIO FIVÉ — todo lo editable está en este archivo.
 * ════════════════════════════════════════════════════════════════
 *
 *  • Textos, precios y links: cambialos acá.
 *  • Fotos: poné el archivo en /public/img con el nombre indicado en `img`.
 *    Si el archivo no existe, la web muestra un recuadro marcador con el
 *    nombre esperado, así sabés qué falta.
 *  • Todo lo marcado con  TODO  o  `placeholder: true`  falta completar.
 *    Corré `npm run check:contenido` para ver la lista antes de publicar.
 */

export const marca = {
  nombre: 'FIVÉ',
  bajada: 'Wellness & Movement',
  firma: 'by Fiorella',
  entrenadora: 'Fiorella',
  descripcionSEO:
    'Planes de entrenamiento con guía nutricional y de hábitos para mujeres. Entrená en casa o en el gimnasio con el acompañamiento de Fiorella.',
};

export const contacto = {
  whatsapp: '598XXXXXXXX', // TODO: número con código de país, sin + ni espacios
  whatsappMensaje: 'Hola Fiorella! Quiero info sobre los planes de FIVÉ',
  instagram: 'https://instagram.com/TODO',
  email: 'hola@TODO.com',
  gimnasios: ['ONE', 'PHI'],
};

export const waLink = (msg = contacto.whatsappMensaje) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { label: 'Conocé a Fiorella', href: '/sobre-fiorella' },
  { label: 'Programa', href: '/programa' },
  { label: 'Planes', href: '/#planes' },
  { label: 'Preguntas frecuentes', href: '/preguntas-frecuentes' },
  { label: 'Contacto', href: '/contacto' },
];

/* ───────────── INICIO ───────────── */

export const hero = {
  eyebrow: 'Wellness & Movement',
  titulo: 'Tu cuerpo.\nTu ritmo.\nTu mejor versión.',
  texto: 'Planes de entrenamiento con guía nutricional y de hábitos, pensados para mujeres reales.',
  cta: { label: 'Ver planes', href: '/#planes' },
  img: '/img/hero.jpg',
  imgMobile: '/img/hero-mobile.jpg',
  alt: 'Fiorella entrenando',
};

export const intro = {
  eyebrow: 'Tu nuevo plan de entrenamiento y bienestar',
  titulo: 'Entrená con un plan. Avanzá con acompañamiento.',
  texto: [
    'Tres programas de entrenamiento —fuerza, hipertrofia e híbrido— para hacer en casa o en el gimnasio, con una guía nutricional y una guía de hábitos que te sostienen en el proceso.',
    'No importa si recién empezás o si ya entrenás hace años: siempre vas a saber qué hacer y por qué.',
  ],
  img: '/img/intro.jpg',
  alt: 'Fiorella explicando un ejercicio',
};

export const enfoques = [
  {
    titulo: 'Fuerza',
    dias: '3 días',
    texto: 'Full body para ganar fuerza y aprender la técnica de base.',
    img: '/img/enfoque-fuerza.jpg',
  },
  {
    titulo: 'Hipertrofia',
    dias: '4 a 5 días',
    texto: '3 días de tren inferior + 2 de tren superior para construir músculo.',
    img: '/img/enfoque-hipertrofia.jpg',
  },
  {
    titulo: 'Híbrido',
    dias: '4 a 5 días',
    texto: '3 días de fuerza + 2 de cardio para rendimiento y resistencia.',
    img: '/img/enfoque-hibrido.jpg',
  },
];

export const beneficios = {
  eyebrow: 'Empezá hoy',
  titulo: 'Todo lo que necesitás, en un solo lugar',
  items: [
    { icono: 'dumbbell', titulo: 'Plan de entrenamiento', texto: 'Rutinas claras para casa o gimnasio, con progresiones semana a semana.' },
    { icono: 'leaf', titulo: 'Guía nutricional', texto: 'Ideas simples y proteicas para cada comida del día.' },
    { icono: 'sparkle', titulo: 'Guía de hábitos', texto: 'Herramientas para sostener la constancia y la motivación.' },
    { icono: 'video', titulo: 'Asesoría online', texto: 'Videollamada cada 15 días para ajustar tu plan (semestral y anual).' },
    { icono: 'community', titulo: 'Comunidad', texto: 'Un grupo de mujeres que entrenan y se motivan juntas.' },
    { icono: 'chat', titulo: 'Chat con Fiorella', texto: 'Tus dudas de entrenamiento y nutrición, respondidas por mí (plan anual).' },
  ],
};

/**
 * PLANES — `precio` en pesos uruguayos. `null` = se muestra "Próximamente".
 * `link` = link de pago (ej. Mercado Pago). Si está vacío, el botón abre WhatsApp.
 */
export const planes = [
  {
    id: 'anual',
    nombre: 'Plan anual',
    destacado: true,
    etiqueta: 'Mejor precio',
    precio: null as number | null, // TODO
    periodo: '/mes',
    detallePago: 'Pago único anual', // TODO: ej. "Único pago de $X"
    incluye: [
      'Plan de entrenamiento',
      'Guía nutricional',
      'Guía de hábitos saludables',
      'Asesoría online cada 15 días',
      'Chat de comunidad',
      'Chat privado con Fiorella',
    ],
    link: '', // TODO: link de pago
  },
  {
    id: 'semestral',
    nombre: 'Plan semestral',
    destacado: false,
    etiqueta: '',
    precio: null as number | null, // TODO
    periodo: '/mes',
    detallePago: 'Pago único semestral', // TODO
    incluye: [
      'Plan de entrenamiento',
      'Guía nutricional',
      'Guía de hábitos saludables',
      'Asesoría online cada 15 días',
      'Chat de comunidad',
    ],
    link: '', // TODO
  },
  {
    id: 'mensual',
    nombre: 'Plan mensual',
    destacado: false,
    etiqueta: '',
    precio: null as number | null, // TODO
    periodo: '/mes',
    detallePago: 'Se paga mes a mes',
    incluye: ['Plan de entrenamiento', 'Guía nutricional', 'Guía de hábitos saludables'],
    link: '', // TODO
  },
];

export const extras = {
  eyebrow: 'Más de FIVÉ',
  titulo: 'Para complementar tu proceso',
  items: [
    {
      titulo: 'Rutina personalizada',
      precio: 1500,
      texto: 'Después del pago coordinamos una videollamada de 15 minutos para conocerte y armar tu rutina a medida.',
      img: '/img/extra-rutina.jpg',
      link: '', // TODO: link de pago
    },
    {
      titulo: 'Recetario proteico',
      precio: 3000,
      texto: '24 recetas fáciles y proteicas: 6 ideas para desayuno, almuerzo, merienda y cena.',
      img: '/img/extra-recetario.jpg',
      link: '', // TODO
    },
    {
      titulo: 'Entrenamiento presencial',
      precio: null as number | null,
      texto: 'Entrená conmigo en el gimnasio ONE o PHI. Escribime para ver horarios.',
      img: '/img/extra-presencial.jpg',
      link: '',
    },
  ],
};

/**
 * TESTIMONIOS — reemplazar por testimonios REALES de clientas (con su permiso).
 * Mientras tengan `placeholder: true` el chequeo de contenido no da el OK.
 */
export const testimonios = {
  titulo: 'Más que un plan, un acompañamiento',
  img: '/img/testimonios-fondo.jpg',
  items: [
    { texto: 'Testimonio de clienta: qué cambió desde que entrena con FIVÉ.', autora: 'Nombre de la clienta', placeholder: true },
    { texto: 'Testimonio de clienta: cómo se siente con el acompañamiento de Fiorella.', autora: 'Nombre de la clienta', placeholder: true },
    { texto: 'Testimonio de clienta: resultados y hábitos nuevos.', autora: 'Nombre de la clienta', placeholder: true },
  ],
};

export const banner = {
  titulo: 'Hablemos',
  texto: 'Escribime por WhatsApp y te ayudo a elegir el plan ideal para vos.',
  img: '/img/banner.jpg',
};

export const newsletter = {
  titulo: 'Sumate a la comunidad',
  texto: 'Recibí tips de entrenamiento, recetas y novedades de FIVÉ en tu correo.',
  // TODO: URL de Formspree / Tally / Mailchimp. Si queda vacío, el formulario manda a WhatsApp.
  action: '',
};

/* ───────────── SOBRE FIORELLA ───────────── */

export const sobre = {
  eyebrow: 'Conocé a Fiorella',
  titulo: 'Hola, soy Fiorella',
  texto: [
    'TODO: contá quién sos, tu formación y tu experiencia como entrenadora.',
    'TODO: por qué creaste FIVÉ y qué querés lograr con cada mujer que entrena con vos.',
  ],
  img: '/img/fiorella.jpg',
  img2: '/img/fiorella-2.jpg',
  valores: [
    { titulo: 'Constancia', texto: 'Pequeños pasos todos los días.' },
    { titulo: 'Técnica', texto: 'Entrenar bien antes que entrenar más.' },
    { titulo: 'Bienestar', texto: 'Cuerpo y cabeza, siempre juntos.' },
  ],
};

/* ───────────── PROGRAMA (único) ───────────── */

export const programa = {
  nombre: 'Programa FIVÉ',
  marquesina: 'Descubrilo',
  titulo: 'Empezá ahora el camino hacia tus metas',
  texto:
    'Elegí tu enfoque —fuerza, hipertrofia o híbrido—, entrená en casa o en el gimnasio y avanzá con una guía nutricional y una guía de hábitos que te acompañan en cada etapa.',
  img: '/img/programa.jpg',
  publico: 'Para mujeres de 20 a 40 años que quieren mejorar su físico, generar nuevos hábitos y comprometerse con su progreso.',
  pasos: [
    { titulo: 'Elegís tu plan', texto: 'Mensual, semestral o anual.' },
    { titulo: 'Recibís tu material', texto: 'Plan de entrenamiento, guía nutricional y guía de hábitos.' },
    { titulo: 'Entrenás acompañada', texto: 'Con asesorías, comunidad y chat según tu plan.' },
  ],
};

/* ───────────── PREGUNTAS FRECUENTES ───────────── */

export const faqs = [
  { p: '¿Necesito experiencia previa?', r: 'No. Los planes se adaptan a tu nivel, tanto si estás empezando como si ya entrenás.' },
  { p: '¿Puedo entrenar en casa?', r: 'Sí. Cada enfoque tiene versión para casa y para gimnasio.' },
  { p: '¿Cómo recibo el plan?', r: 'Después del pago te llega el material para descargar. En los planes semestral y anual coordinamos además tus asesorías.' },
  { p: '¿Cómo son las asesorías online?', r: 'Son videollamadas cada 15 días para revisar tu progreso y ajustar el plan (planes semestral y anual).' },
  { p: '¿Qué medios de pago aceptan?', r: 'TODO: completar con los medios de pago (ej. Mercado Pago, tarjetas, transferencia).' },
  { p: '¿Puedo cancelar?', r: 'TODO: completar con la política de cancelación y reembolsos.' },
];

/* ───────────── PIE ───────────── */

export const legal = [
  { label: 'Términos y condiciones', href: '/terminos' },
  { label: 'Política de privacidad', href: '/privacidad' },
];
