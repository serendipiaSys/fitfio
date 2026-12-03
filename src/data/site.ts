/**
 * ════════════════════════════════════════════════════════════════
 *  CONTENIDO DEL SITIO FIVÉ — todo lo editable está en este archivo.
 * ════════════════════════════════════════════════════════════════
 *
 *  • Textos, precios y links: cambialos acá.
 *  • Fotos: poné el archivo en /public/img con el nombre indicado en `img`.
 *    Si el archivo no existe, la web muestra un recuadro marcador con el
 *    nombre esperado, así sabés qué falta.
 *  • Lo marcado como pendiente o como testimonio de ejemplo falta completar.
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
  tiktok: '', // opcional: link de TikTok
  email: 'hola@TODO.com',
  gimnasios: ['ONE', 'PHI'],
};

export const waLink = (msg = contacto.whatsappMensaje) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(msg)}`;

/** Menú principal. `hijos` = submenú desplegable. */
export const nav = [
  { label: 'Conocé a Fiorella', href: '/sobre-fiorella' },
  { label: 'Programas', href: '/programas' },
  { label: 'Planes', href: '/#planes' },
  {
    label: 'Ayuda',
    href: '/ayuda',
    hijos: [
      { label: 'Preguntas frecuentes', href: '/ayuda' },
      { label: 'Contacto', href: '/contacto' },
    ],
  },
];

/** Barra de anuncio arriba de todo. Texto vacío = no se muestra. */
export const anuncio = { texto: '', link: '' };

/* ───────────── INICIO ───────────── */

/**
 * PORTADA — carrusel de banners. Foto de compu 1440×600 y de celular 1080×1080.
 * Los textos son opcionales: si `titulo` está vacío, el banner es solo imagen
 * (útil si diseñás el banner completo en Canva, con el texto incluido).
 */
export const hero = {
  autoplay: 4000,
  slides: [
    {
      img: '/img/hero-1.jpg',
      imgMobile: '/img/hero-1-mobile.jpg',
      alt: 'Fiorella entrenando',
      titulo: 'Tu nueva coach',
      texto: 'Fiorella te acompaña a entrenar, comer mejor y crear hábitos que duran.',
      cta: { label: 'Conocé a Fiorella', href: '/sobre-fiorella' },
    },
    {
      img: '/img/hero-2.jpg',
      imgMobile: '/img/hero-2-mobile.jpg',
      alt: 'Programa FIVÉ',
      titulo: 'Programa FIVÉ',
      texto: 'Fuerza, hipertrofia o híbrido. En casa o en el gimnasio.',
      cta: { label: 'Conocé el programa', href: '/programa' },
    },
    {
      img: '/img/hero-3.jpg',
      imgMobile: '/img/hero-3-mobile.jpg',
      alt: 'Bienvenida a FIVÉ',
      titulo: 'Bienvenida a FIVÉ',
      texto: 'Tu nuevo espacio de entrenamiento y bienestar.',
      cta: { label: 'Conocé nuestros programas', href: '/programas' },
    },
  ],
};

export const intro = {
  titulo: 'Tu nuevo plan de entrenamiento y bienestar',
  // **texto** = negrita
  texto:
    'Tenemos **3 enfoques de entrenamiento** y **una guía nutricional** pensada para vos. No importa si recién empezás o si ya entrenás hace tiempo, **siempre te vas a sentir acompañada**. Entrenamiento, alimentación, hábitos, comunidad y mucho más.',
  img: '/img/intro.png',
  alt: 'Material del plan FIVÉ',
};

/** Franja de imagen a lo ancho (collage de la app). */
export const franja = {
  img: '/img/franja.jpg',
  imgMobile: '/img/franja-mobile.jpg',
  alt: 'Lo que vas a encontrar en FIVÉ',
};

export const beneficios = {
  titulo: 'Sumate ahora',
  items: [
    { icono: 'dumbbell', titulo: 'Plan de entrenamiento', texto: 'Rutinas claras para casa o gimnasio, con progresiones semana a semana.' },
    { icono: 'leaf', titulo: 'Guía nutricional', texto: 'Ideas simples y proteicas para cada comida del día.' },
    { icono: 'sparkle', titulo: 'Guía de hábitos', texto: 'Herramientas para sostener la constancia y la motivación.' },
    { icono: 'video', titulo: 'Asesoría online', texto: 'Videollamada cada 15 días para ajustar tu plan (semestral y anual).' },
    { icono: 'community', titulo: 'Comunidad', texto: 'Siempre conectada con mujeres que entrenan y se motivan juntas.' },
    { icono: 'whatsapp', titulo: 'Chat con Fiorella', texto: 'Tus dudas respondidas por mí, no por un bot (plan anual).' },
  ],
};

/**
 * PLANES — `precio` y `pagoUnico` en pesos uruguayos. `null` = "Próximamente".
 * `ahorro` = texto tipo "Ahorrás 38%" (vacío para no mostrarlo).
 * `link` = link de pago (ej. Mercado Pago). Si está vacío, el botón abre WhatsApp.
 */
export const planes = [
  {
    id: 'anual',
    nombre: 'Plan anual',
    destacado: true,
    etiqueta: 'Mejor precio',
    ahorro: '', // TODO: ej. 'Ahorrás 38%'
    precio: null as number | null, // TODO: precio por mes
    detallePago: 'Pago único anual', // TODO: ej. 'Único pago de $X el primer año'
    incluye: ['Plan de entrenamiento', 'Guía nutricional', 'Guía de hábitos', 'Asesoría cada 15 días', 'Comunidad', 'Chat privado con Fiorella'],
    link: '', // TODO: link de pago
  },
  {
    id: 'semestral',
    nombre: 'Plan semestral',
    destacado: false,
    etiqueta: '',
    ahorro: '', // TODO
    precio: null as number | null, // TODO
    detallePago: 'Pago único semestral', // TODO
    incluye: ['Plan de entrenamiento', 'Guía nutricional', 'Guía de hábitos', 'Asesoría cada 15 días', 'Comunidad'],
    link: '', // TODO
  },
  {
    id: 'mensual',
    nombre: 'Plan mensual',
    destacado: false,
    etiqueta: '',
    ahorro: '',
    precio: null as number | null, // TODO
    detallePago: 'Se paga mes a mes',
    incluye: ['Plan de entrenamiento', 'Guía nutricional', 'Guía de hábitos'],
    link: '', // TODO
  },
];
/** Mostrar la lista "incluye" dentro de cada tarjeta de plan. */
export const mostrarIncluyeEnPlanes = true;

/**
 * TESTIMONIOS — reemplazar por testimonios REALES de clientas (con su permiso).
 * Mientras tengan `placeholder: true` el chequeo de contenido no da el OK.
 */
export const testimonios = {
  autoplay: 6000,
  items: [
    { titulo: 'Me encanta FIVÉ', texto: 'Testimonio de clienta: qué cambió desde que entrena con FIVÉ.', fecha: 'Mes día', autora: 'Nombre', img: '/img/testimonio-1.jpg', placeholder: true },
    { titulo: 'Lo recomiendo totalmente', texto: 'Testimonio de clienta: cómo se siente con el acompañamiento de Fiorella.', fecha: 'Mes día', autora: 'Nombre', img: '/img/testimonio-2.jpg', placeholder: true },
    { titulo: 'El mejor acompañamiento', texto: 'Testimonio de clienta: resultados y hábitos nuevos.', fecha: 'Mes día', autora: 'Nombre', img: '/img/testimonio-3.jpg', placeholder: true },
  ],
};

/** Recuadro de color al final del inicio ("Descarga la App"). */
export const banner = {
  titulo: 'Hablemos\nhoy mismo',
  texto: 'Escribime por WhatsApp y te ayudo a elegir el plan ideal para vos.',
  img: '/img/banner.png',
};

export const newsletter = {
  mostrar: false, // ponelo en true para activarla
  titulo: 'Sumate a la comunidad',
  texto: 'Recibí tips de entrenamiento, recetas y novedades de FIVÉ en tu correo.',
  action: '', // URL de Formspree / Tally / Mailchimp. Vacío = manda a WhatsApp.
};

/**
 * VIDEO EMERGENTE — se abre una vez por visita en el inicio.
 * `youtube`: id del video. `mp4`: ruta en /public. Los dos vacíos = no aparece.
 */
export const videoPromo = { youtube: '', mp4: '', demoraMs: 2500 };

/* ───────────── SOBRE FIORELLA ───────────── */

export const sobre = {
  bannerImg: '/img/fiorella-banner.jpg',
  bannerImgMobile: '/img/fiorella-banner-mobile.jpg',
  bannerEyebrow: 'Conocé más de',
  nombre: 'Fiorella', // TODO: nombre y apellido
  frase: '"Frase que te representa"', // TODO
  img: '/img/fiorella.jpg',
  bloques: [
    { titulo: 'TODO: título (ej. Lo que buscás está dentro tuyo)', parrafos: ['TODO: quién sos, tu formación y experiencia como entrenadora.', 'TODO: qué te mueve a acompañar a otras mujeres.'] },
    { titulo: 'TODO: título (ej. Por qué nace FIVÉ)', parrafos: ['TODO: por qué creaste FIVÉ y qué querés lograr con cada mujer que entrena con vos.'] },
  ],
  firma: '/img/firma.png', // opcional: firma escaneada en PNG transparente
  cta: { titulo: 'Llegó el momento de lograr tus metas', boton: 'Ver planes', href: '/#planes', img: '/img/fiorella-cta.jpg' },
};

/* ───────────── PROGRAMAS (listado) ───────────── */

export const programas = {
  titulo: 'Programas',
  boton: 'Descubrilo',
  items: [
    { titulo: 'Programa FIVÉ', img: '/img/programa-card.jpg', href: '/programa' },
    { titulo: 'Rutina personalizada', img: '/img/rutina-card.jpg', href: '/programa#rutina' },
    { titulo: 'Recetario proteico', img: '/img/recetario-card.jpg', href: '/programa#recetario' },
  ],
  cta: { titulo: 'Empezá ahora el camino hacia tus metas', boton: 'Ver planes', href: '/#planes', img: '/img/programas-cta.jpg' },
};

/* ───────────── PROGRAMA (detalle) ───────────── */

export const programa = {
  nombre: 'Programa FIVÉ',
  bannerImg: '/img/programa-banner.jpg',
  bannerImgMobile: '/img/programa-banner-mobile.jpg',
  bannerTexto: 'Entrenamiento + nutrición + hábitos',
  detalles: [
    { valor: '3', label: 'Enfoques' },
    { valor: '3–5', label: 'Días por semana' },
    { valor: '2', label: 'Lugares: casa o gym' },
  ],
  descripcion: [
    'Un programa para mujeres de **20 a 40 años** que quieren mejorar su físico, generar nuevos hábitos y comprometerse con su progreso.',
    '• **Fuerza (3 días):** full body para ganar fuerza y aprender la técnica de base.',
    '• **Hipertrofia (4 a 5 días):** 3 días de tren inferior + 2 de tren superior.',
    '• **Híbrido (4 a 5 días):** 3 días de fuerza + 2 de cardio.',
    'Cada plan incluye **guía nutricional** y **guía de hábitos** para acompañarte en todo el proceso.',
  ],
  splitImg: '/img/programa-split.png',
  splitTitulo: 'Tu nuevo plan de entrenamiento y bienestar',
  sobreImg: '/img/programa-fiorella.jpg',
  extras: [
    {
      id: 'rutina',
      titulo: 'Rutina personalizada',
      precio: 1500,
      texto: 'Después del pago coordinamos una videollamada de 15 minutos para conocerte y armar tu rutina a medida.',
      img: '/img/extra-rutina.jpg',
      link: '', // TODO: link de pago
    },
    {
      id: 'recetario',
      titulo: 'Recetario proteico',
      precio: 3000,
      texto: '24 recetas fáciles y proteicas: 6 ideas para desayuno, almuerzo, merienda y cena.',
      img: '/img/extra-recetario.jpg',
      link: '', // TODO
    },
  ],
  franjaCta: { titulo: 'Comenzá hoy el camino a tus metas', texto: 'Empezá ahora', boton: 'Ver planes', href: '#planes' },
};

/* ───────────── AYUDA ───────────── */

export const ayuda = {
  enlacesTitulo: 'Enlaces importantes',
  enlaces: [
    { icono: 'whatsapp', label: 'Escribime por WhatsApp', href: 'wa' },
    { icono: 'instagram', label: 'Seguime en Instagram', href: 'ig' },
    { icono: 'mail', label: 'Mandame un correo', href: 'mail' },
    { icono: 'dumbbell', label: 'Ver planes', href: '/#planes' },
  ],
  faqTitulo: 'Preguntas frecuentes',
  faqIntro:
    'Hicimos un resumen de las consultas más frecuentes. Si no encontrás tu respuesta, escribime y te ayudo.',
};

export const faqs = [
  { icono: 'sparkle', p: '¿Qué es FIVÉ? ¿Cómo son los planes?', r: 'FIVÉ es un espacio de entrenamiento y bienestar para mujeres. Cada plan incluye entrenamiento, guía nutricional y guía de hábitos.' },
  { icono: 'dumbbell', p: '¿Necesito experiencia previa?', r: 'No. Los planes se adaptan a tu nivel, tanto si estás empezando como si ya entrenás.' },
  { icono: 'leaf', p: '¿Puedo entrenar en casa?', r: 'Sí. Cada enfoque tiene versión para casa y para gimnasio.' },
  { icono: 'mail', p: '¿Cómo recibo el plan?', r: 'Después del pago te llega el material para descargar. En los planes semestral y anual coordinamos además tus asesorías.' },
  { icono: 'video', p: '¿Cómo son las asesorías online?', r: 'Son videollamadas cada 15 días para revisar tu progreso y ajustar el plan (planes semestral y anual).' },
  { icono: 'chat', p: '¿Qué medios de pago aceptan?', r: 'TODO: completar con los medios de pago (ej. Mercado Pago, tarjetas, transferencia).' },
  { icono: 'check', p: '¿Puedo cancelar? ¿Hay reembolsos?', r: 'TODO: completar con la política de cancelación y reembolsos.' },
];

/* ───────────── CONTACTO ───────────── */

export const contactoPagina = {
  titulo: 'Contactanos',
  waLabel: 'WhatsApp · Atención personalizada',
  correoTitulo: 'Correo electrónico',
  dudas: { titulo: '¿Tenés dudas?', texto: 'Recordá que podés encontrar respuesta a la mayoría de tus dudas en la sección de ayuda.', boton: 'Ver sección', href: '/ayuda' },
};

/* ───────────── PIE ───────────── */

export const footer = {
  enlaces: [
    { label: 'Contacto', href: '/contacto' },
    { label: 'Ayuda', href: '/ayuda' },
  ],
  legal: [
    { label: 'Términos y condiciones', href: '/terminos' },
    { label: 'Política de privacidad', href: '/privacidad' },
  ],
};
