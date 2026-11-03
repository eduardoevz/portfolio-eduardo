export type Lang = "es" | "en";

export const WHATSAPP_NUMBER = "50577201026";
export const EMAIL = "eduemaveze@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/eduardo-velasquez-951ab9248/";
export const GITHUB = "https://github.com/eduardoevz";
// Pega aquí tu enlace de Calendly (u otro) cuando lo tengas.
// Mientras esté vacío, el botón "Agendar llamada" abre WhatsApp con el mensaje ya escrito.
export const BOOKING_URL = "";

export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

type L = Record<Lang, string>;

export const t = {
  nav: {
    services: { es: "Servicios", en: "Services" },
    projects: { es: "Proyectos", en: "Projects" },
    proof: { es: "Trayectoria", en: "Track record" },
    process: { es: "Proceso", en: "Process" },
    contact: { es: "Contacto", en: "Contact" },
    cta: { es: "Escríbeme", en: "Message me" },
  },
  hero: {
    title1: { es: "Un solo aliado", en: "One partner" },
    title2: { es: "para todo lo digital.", en: "for everything digital." },
    sub: {
      es: "Soy Eduardo Velásquez. Construyo tu app, tu publicidad, tus videos y los sistemas que trabajan por ti, sin que tengas que coordinar cuatro proveedores.",
      en: "I'm Eduardo Velásquez. I build your app, your advertising, your videos and the systems that work for you, so you don't have to coordinate four vendors.",
    },
    primary: { es: "Cuéntame tu proyecto", en: "Tell me about your project" },
    secondary: { es: "Ver proyectos reales", en: "See real projects" },
    hint: { es: "Mueve el cursor: el núcleo responde.", en: "Move your cursor: the core responds." },
    wa: {
      es: "Hola Eduardo, vi tu portafolio y quiero hablar de un proyecto.",
      en: "Hi Eduardo, I saw your portfolio and want to talk about a project.",
    },
  },
  morph: {
    intro: { es: "Todo empieza con una idea.", en: "Everything starts with an idea." },
    introSub: { es: "Baja y mira en qué se convierte.", en: "Scroll and watch what it becomes." },
    end: { es: "Todo conectado, con un solo responsable.", en: "Everything connected, with one person accountable." },
    endCta: { es: "Hablemos de tu idea", en: "Let's talk about your idea" },
    label: { es: "Animación que recorre los cuatro servicios", en: "Animation that walks through the four services" },
  },
  services: {
    title: { es: "Cuatro frentes. Un solo responsable.", en: "Four fronts. One person accountable." },
    lead: {
      es: "Toca un servicio para ver qué recibes.",
      en: "Tap a service to see what you get.",
    },
    items: [
      {
        id: "apps",
        color: "#3DE3FF",
        name: { es: "Apps web y móviles", en: "Web & mobile apps" },
        short: { es: "Tu producto, en la pantalla de tus clientes.", en: "Your product, on your customers' screens." },
        points: {
          es: ["Sitios y aplicaciones web rápidas con Next.js", "Apps móviles con Flutter y React Native", "Base de datos y cuentas de usuario", "Publicadas y listas para crecer"],
          en: ["Fast websites and web apps with Next.js", "Mobile apps with Flutter and React Native", "Database and user accounts", "Published and ready to grow"],
        },
        proof: { es: "Respaldo: financewise-ai (en vivo), Cora, AgroEco", en: "Backed by: financewise-ai (live), Cora, AgroEco" },
      },
      {
        id: "marketing",
        color: "#FFB547",
        name: { es: "Publicidad y marketing digital", en: "Advertising & digital marketing" },
        short: { es: "Que te encuentren y que te escriban.", en: "Get found, get contacted." },
        points: {
          es: ["Campañas de anuncios en Meta y Google", "Páginas de aterrizaje que convierten visitas en mensajes", "Contenido y calendario para redes sociales", "Reportes claros de qué funciona"],
          en: ["Ad campaigns on Meta and Google", "Landing pages that turn visits into messages", "Content and social media calendar", "Clear reports on what works"],
        },
        proof: { es: "Servicio disponible. Aún sin casos públicos, así que empezamos con una prueba pequeña.", en: "Service available. No public cases yet, so we start with a small pilot." },
      },
      {
        id: "video",
        color: "#FF6BD6",
        name: { es: "Edición de video", en: "Video editing" },
        short: { es: "Videos que se ven profesionales y se entienden rápido.", en: "Videos that look professional and land fast." },
        points: {
          es: ["Cortes para redes: Reels, TikTok y Shorts", "Videos de presentación de producto o negocio", "Subtítulos, música y color", "Animación 3D y visualizaciones con Blender"],
          en: ["Cuts for social: Reels, TikTok and Shorts", "Product or business presentation videos", "Captions, music and color", "3D animation and visuals with Blender"],
        },
        proof: { es: "Muestra: animación 3D ReSense Cuenca (abajo)", en: "Sample: ReSense Cuenca 3D animation (below)" },
      },
      {
        id: "automation",
        color: "#8C7BFF",
        name: { es: "Sistemas automatizados", en: "Automated systems" },
        short: { es: "Lo repetitivo, resuelto sin que lo hagas tú.", en: "The repetitive work, handled without you." },
        points: {
          es: ["Procesos que se ejecutan solos con Python", "Asistentes de IA para atender y analizar", "Reportes y alertas automáticas", "Conexión entre tus herramientas actuales"],
          en: ["Processes that run on their own with Python", "AI assistants to answer and analyze", "Automatic reports and alerts", "Connections between the tools you already use"],
        },
        proof: { es: "Respaldo: modelo de lenguaje propio, CardioPredict AI, descargador con reanudación", en: "Backed by: own language model, CardioPredict AI, resumable downloader" },
      },
    ],
  },
  projects: {
    title: { es: "Trabajo real, con enlaces y código.", en: "Real work, with links and code." },
    lead: { es: "Todo lo que ves aquí existe y lo puedes revisar.", en: "Everything here exists and you can check it." },
    open: { es: "Abrir", en: "Open" },
    code: { es: "Código", en: "Code" },
    items: [
      {
        id: "financewise",
        title: "FinanceWise AI",
        tag: { es: "Web + IA", en: "Web + AI" },
        desc: {
          es: "Sube tu balance general y estado de resultados y recibe razones financieras, análisis DuPont y una interpretación en español. Exporta a PDF y Excel.",
          en: "Upload your balance sheet and income statement and get ratios, DuPont analysis and a plain-language read-out. Exports to PDF and Excel.",
        },
        stack: "Next.js · Firebase · Gemini",
        live: "https://financewise-ai.vercel.app",
        repo: "https://github.com/eduardoevz/financewise-ai",
        media: "/media/financewise.jpg",
        color: "#3DE3FF",
      },
      {
        id: "cora",
        title: "Cora",
        tag: { es: "App móvil", en: "Mobile app" },
        desc: {
          es: "Acompañante de salud femenina por etapa de vida: registro de síntomas, ciclo, embarazo y un asistente con límites claros que nunca diagnostica. Proyecto de hackathon (CTO).",
          en: "Women's health companion by life stage: symptom logging, cycle, pregnancy and an assistant with clear limits that never diagnoses. Hackathon project (CTO).",
        },
        stack: "Expo · React Native · Supabase",
        live: null as string | null,
        repo: "https://github.com/eduardoevz/Volcanic-2026",
        media: "/media/cora.jpg",
        color: "#FF6BD6",
      },
      {
        id: "agroeco",
        title: "AgroEco",
        tag: { es: "IA + Web", en: "AI + Web" },
        desc: {
          es: "Diagnostica enfermedades de cultivos a partir de una foto y mapea brotes en el territorio. Funciona sin conexión para el campo.",
          en: "Diagnoses crop diseases from a photo and maps outbreaks across the territory. Works offline for field use.",
        },
        stack: "Next.js · FastAPI · PyTorch",
        live: null,
        repo: "https://github.com/eduardoevz/AgroEco",
        media: "/media/agroeco.jpg",
        color: "#7CFFB2",
      },
      {
        id: "nexora",
        title: "Nexora · LLM 20M",
        tag: { es: "Automatización + IA", en: "Automation + AI" },
        desc: {
          es: "Modelo de lenguaje de 20 millones de parámetros entrenado desde cero en una laptop sin GPU, con interfaz propia. Los límites de precisión están documentados con honestidad.",
          en: "A 20-million-parameter language model trained from scratch on a laptop with no GPU, with its own interface. Accuracy limits are documented honestly.",
        },
        stack: "Python · PyTorch",
        live: null,
        repo: "https://github.com/eduardoevz/fullstack-27m",
        media: "/media/nexora-demo.webp",
        color: "#8C7BFF",
      },
      {
        id: "resense",
        title: "ReSense Cuenca",
        tag: { es: "Video + 3D", en: "Video + 3D" },
        desc: {
          es: "Diorama urbano animado en Blender (240 cuadros) para una propuesta de monitoreo de cuenca presentada en VolcaNIC.",
          en: "Animated urban diorama built in Blender (240 frames) for a watershed-monitoring proposal presented at VolcaNIC.",
        },
        stack: "Blender · Python (bpy)",
        live: null,
        repo: null,
        media: "/media/sim-cuenca.mp4",
        color: "#FFB547",
      },
      {
        id: "telegram",
        title: "Descargador de Telegram",
        tag: { es: "Automatización", en: "Automation" },
        desc: {
          es: "Aplicación de escritorio que descarga archivos de un canal, reanuda lo interrumpido y ajusta la velocidad sola para evitar bloqueos.",
          en: "Desktop app that downloads files from a channel, resumes interrupted transfers and tunes its own speed to avoid rate limits.",
        },
        stack: "Python · Telethon",
        live: null,
        repo: "https://github.com/eduardoevz/Descargador-de-videos-de-Telegram",
        media: null,
        color: "#3DE3FF",
      },
    ],
  },
  proof: {
    title: { es: "Por qué puedes confiar en mi trabajo.", en: "Why you can trust my work." },
    stats: [
      { n: 1, suffix: "°", label: { es: "lugar en Innovaton UNI 2026", en: "place at Innovaton UNI 2026" } },
      { n: 6, suffix: "", label: { es: "proyectos publicados y revisables", en: "projects published and reviewable" } },
      { n: 91, suffix: "%", label: { es: "de precisión en CardioPredict AI", en: "accuracy in CardioPredict AI" } },
      { n: 15, suffix: "+", label: { es: "certificados técnicos", en: "technical certificates" } },
    ],
    list: {
      es: [
        "CTO del equipo VolcaNIC (Cora) en Hackathon Nicaragua 2026",
        "Primer lugar, Rally Nacional de Innovación 2024 (nivel UNI)",
        "CS50x de Harvard, DataCamp Python y Data Analyst, IBM, Databricks",
        "Estudiante de Ingeniería de Sistemas en la UNI, Managua",
      ],
      en: [
        "CTO of the VolcaNIC team (Cora) at Hackathon Nicaragua 2026",
        "First place, National Innovation Rally 2024 (UNI level)",
        "Harvard CS50x, DataCamp Python and Data Analyst, IBM, Databricks",
        "Systems Engineering student at UNI, Managua",
      ],
    },
  },
  process: {
    title: { es: "Así trabajamos juntos.", en: "How we work together." },
    steps: [
      { name: { es: "Escucho", en: "Listen" }, desc: { es: "Una conversación corta para entender tu negocio y lo que necesitas lograr.", en: "A short conversation to understand your business and what you need to achieve." } },
      { name: { es: "Propongo", en: "Propose" }, desc: { es: "Recibes un plan claro con alcance, tiempos y precio antes de empezar.", en: "You get a clear plan with scope, timeline and price before we start." } },
      { name: { es: "Construyo", en: "Build" }, desc: { es: "Avances visibles cada semana, para que corrijas a tiempo.", en: "Visible progress every week, so you can course-correct early." } },
      { name: { es: "Entrego", en: "Deliver" }, desc: { es: "Todo publicado, explicado y con soporte para que no te quedes solo.", en: "Everything published, explained and supported so you're never left alone." } },
    ],
  },
  contact: {
    title: { es: "Hablemos de lo que necesitas.", en: "Let's talk about what you need." },
    sub: { es: "Respondo por WhatsApp. Cuéntame qué quieres lograr y te digo cómo lo haría.", en: "I reply on WhatsApp. Tell me what you want to achieve and I'll tell you how I'd do it." },
    wa: { es: "Escribir por WhatsApp", en: "Message on WhatsApp" },
    book: { es: "Agendar llamada", en: "Book a call" },
    bookMsg: { es: "Hola Eduardo, quiero agendar una llamada para hablar de mi proyecto.", en: "Hi Eduardo, I'd like to book a call to talk about my project." },
    name: { es: "Tu nombre", en: "Your name" },
    email: { es: "Tu correo", en: "Your email" },
    what: { es: "¿Qué necesitas?", en: "What do you need?" },
    send: { es: "Enviar por correo", en: "Send by email" },
    sendNote: { es: "Se abrirá Gmail en otra pestaña con el mensaje listo; solo pulsa Enviar allí.", en: "Gmail will open in a new tab with the message ready; just press Send there." },
    readyTitle: { es: "Tu mensaje está listo", en: "Your message is ready" },
    readyText: {
      es: "Se abrió Gmail en otra pestaña con todo escrito. Aún no se ha enviado: pulsa Enviar allí. Si no ves la pestaña, usa una de estas opciones.",
      en: "Gmail opened in a new tab with everything filled in. It hasn't been sent yet: press Send there. If you don't see the tab, use one of these options.",
    },
    openGmail: { es: "Abrir Gmail", en: "Open Gmail" },
    openMailApp: { es: "Usar mi app de correo", en: "Use my email app" },
    copy: { es: "Copiar mensaje", en: "Copy message" },
    copied: { es: "Mensaje copiado", en: "Message copied" },
    viaWa: { es: "Enviar por WhatsApp", en: "Send via WhatsApp" },
    edit: { es: "Editar mensaje", en: "Edit message" },
    emailLabel: { es: "Escribir correo", en: "Send email" },
    subject: { es: "Proyecto desde el portafolio", en: "Project from the portfolio" },
    options: {
      es: ["App web o móvil", "Publicidad y marketing", "Edición de video", "Automatización", "Varias cosas"],
      en: ["Web or mobile app", "Advertising and marketing", "Video editing", "Automation", "A few of these"],
    },
    message: { es: "Cuéntame un poco más", en: "Tell me a little more" },
  },
  navAria: { es: "Abrir menú", en: "Open menu" },
  navAriaClose: { es: "Cerrar menú", en: "Close menu" },
  footer: {
    rights: { es: "Hecho en Managua, Nicaragua.", en: "Made in Managua, Nicaragua." },
    top: { es: "Volver arriba", en: "Back to top" },
  },
} satisfies Record<string, unknown>;

export function pick(l: L, lang: Lang) {
  return l[lang];
}
