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
        proof: { es: "Respaldo: CIRYN-1, Nexora, CardioPredict AI y el descargador con reanudación", en: "Backed by: CIRYN-1, Nexora, CardioPredict AI and the resumable downloader" },
      },
    ],
  },
  projects: {
    title: { es: "Trabajo real, con enlaces y código.", en: "Real work, with links and code." },
    lead: {
      es: "Cada proyecto abre con un video corto y sigue con capturas. Puedes recorrerlas con el mouse, el tacto o las flechas del teclado.",
      en: "Each project opens with a short video, then screenshots. Browse them with the mouse, touch or the arrow keys.",
    },
    jump: { es: "Ir a un proyecto", en: "Jump to a project" },
    open: { es: "Abrir", en: "Open" },
    code: { es: "Código", en: "Code" },
    android: { es: "Android", en: "Android" },
    more: { es: "Otros trabajos", en: "Other work" },
    carousel: {
      role: { es: "carrusel", en: "carousel" },
      prev: { es: "Diapositiva anterior", en: "Previous slide" },
      next: { es: "Diapositiva siguiente", en: "Next slide" },
      of: { es: "de", en: "of" },
      slide: { es: "Diapositiva", en: "Slide" },
      video: { es: "Video", en: "Video" },
      shot: { es: "Captura", en: "Screenshot" },
      hint: {
        es: "Usa las flechas izquierda y derecha para cambiar de diapositiva. Inicio y Fin van a la primera y a la última.",
        en: "Use the left and right arrow keys to change slides. Home and End jump to the first and last.",
      },
      dots: { es: "Elegir diapositiva", en: "Choose a slide" },
    },
    items: [
      {
        id: "ciryn",
        title: "CIRYN-1",
        tag: { es: "IA + RAG local", en: "AI + local RAG" },
        desc: {
          es: "Asistente bilingüe español/inglés, entrenado desde cero en un portátil sin GPU. Consulta una base local y cita la fuente cuando hay evidencia. En la evaluación documentada, con Mini-RAG activado, la precisión factual combinada fue 85,0 % (17/20).",
          en: "Bilingual Spanish/English assistant, trained from scratch on a laptop with no GPU. It queries a local knowledge base and cites the source when there is evidence. In the documented evaluation, with Mini-RAG on, combined factual accuracy was 85.0% (17/20).",
        },
        stack: "Python · PyTorch · FastAPI · Next.js · SQLite FTS5",
        live: null as string | null,
        repo: "https://github.com/eduardoevz/CIRYN-1",
        android: null as string | null,
        color: "#5CE1E6",
        video: {
          src: "/media/projects/ciryn/ciryn.mp4",
          poster: "/media/projects/ciryn/poster.webp",
          label: {
            es: "Video stop-motion de CIRYN-1: el modelo bilingüe responde una pregunta y cita la fuente local que consultó.",
            en: "Stop-motion video of CIRYN-1: the bilingual model answers a question and cites the local source it consulted.",
          },
        },
        shots: [
          {
            src: "/media/projects/ciryn/01-conversacion.webp",
            alt: {
              es: "CIRYN-1 Studio responde cuál es la capital de Francia.",
              en: "CIRYN-1 Studio answers what the capital of France is.",
            },
          },
          {
            src: "/media/projects/ciryn/02-fuentes.webp",
            alt: {
              es: "CIRYN-1 Studio muestra la fuente local de la respuesta.",
              en: "CIRYN-1 Studio shows the local source of the answer.",
            },
          },
        ],
      },
      {
        id: "nexora",
        title: "Nexora",
        tag: { es: "IA + código", en: "AI + code" },
        desc: {
          es: "Modelo de código de 20,45 millones de parámetros, con autocompletado y relleno en el cursor, servido en un editor web local. Entrenado desde cero en CPU. En fragmentos de 512 tokens, la sintaxis estricta de la versión 2 llegó a 72 %.",
          en: "A 20.45-million-parameter code model with autocomplete and fill-in-the-middle, served in a local web editor. Trained from scratch on CPU. On 512-token fragments, strict syntax for version 2 reached 72%.",
        },
        stack: "Python · PyTorch · HTML · CSS · JavaScript",
        live: null,
        repo: "https://github.com/eduardoevz/nexora",
        android: null,
        color: "#8C7BFF",
        video: {
          src: "/media/projects/nexora/nexora.mp4",
          poster: "/media/projects/nexora/poster.webp",
          label: {
            es: "Video stop-motion de Nexora: el editor propone código en el cursor y cada propuesta se revisa antes de probarla.",
            en: "Stop-motion video of Nexora: the editor proposes code at the cursor and each suggestion is reviewed before trying it.",
          },
        },
        shots: [
          {
            src: "/media/projects/nexora/01-editor.webp",
            alt: {
              es: "Editor de Nexora con una función TypeScript lista para completar.",
              en: "Nexora editor with a TypeScript function ready to complete.",
            },
          },
          {
            src: "/media/projects/nexora/02-generacion.webp",
            alt: {
              es: "Nexora rellena el cuerpo de una función en el cursor.",
              en: "Nexora fills in a function body at the cursor.",
            },
          },
          {
            src: "/media/projects/nexora/03-modelo.webp",
            alt: {
              es: "Ficha del modelo fullstack-27m v2 con resultados medidos.",
              en: "Model card for fullstack-27m v2 with measured results.",
            },
          },
        ],
      },
      {
        id: "agroeco",
        title: "AgroEco",
        tag: { es: "IA + Web", en: "AI + Web" },
        desc: {
          es: "Reconoce posibles enfermedades del cultivo a partir de una foto y registra el foco con GPS sobre OpenStreetMap. El catálogo documentado cubre 6 cultivos y 20 patologías.",
          en: "Recognizes possible crop diseases from a photo and records the outbreak with GPS on OpenStreetMap. The documented catalog covers 6 crops and 20 pathologies.",
        },
        stack: "Next.js · FastAPI · PyTorch · MobileNetV3 · Gemini · Firebase",
        live: null,
        repo: "https://github.com/eduardoevz/AgroEco",
        android: null,
        color: "#7CFFB2",
        video: {
          src: "/media/projects/agroeco/agroeco.mp4",
          poster: "/media/projects/agroeco/poster.webp",
          label: {
            es: "Video stop-motion de AgroEco: el mapa epidemiológico muestra dónde están los brotes del cultivo.",
            en: "Stop-motion video of AgroEco: the epidemiological map shows where the crop outbreaks are.",
          },
        },
        shots: [
          {
            src: "/media/projects/agroeco/01-panel.webp",
            alt: {
              es: "Panel de AgroEco con datos de demostración.",
              en: "AgroEco dashboard with demonstration data.",
            },
          },
          {
            src: "/media/projects/agroeco/02-mapa.webp",
            alt: {
              es: "Mapa epidemiológico de brotes en AgroEco.",
              en: "Epidemiological outbreak map in AgroEco.",
            },
          },
          {
            src: "/media/projects/agroeco/03-focos.webp",
            alt: {
              es: "Focos georreferenciados en el mapa de AgroEco.",
              en: "Georeferenced outbreaks on the AgroEco map.",
            },
          },
        ],
      },
      {
        id: "financewise",
        title: "FinanceWise AI",
        tag: { es: "Web + IA", en: "Web + AI" },
        desc: {
          es: "Carga estados financieros, valida el balance y desglosa el ROE con DuPont entre margen, rotación y apalancamiento. En el Excel de ejemplo de Comercial Mirador, el ROE pasa de 30,00 % en 2024 a 30,11 % en 2025.",
          en: "Loads financial statements, validates the balance sheet and breaks ROE down with DuPont into margin, turnover and leverage. In the Comercial Mirador sample spreadsheet, ROE goes from 30.00% in 2024 to 30.11% in 2025.",
        },
        stack: "Next.js · TypeScript · Firebase · Genkit · Gemini",
        live: "https://financewise-ai.vercel.app",
        repo: "https://github.com/eduardoevz/financewise-ai",
        android: null,
        color: "#3DE3FF",
        video: {
          src: "/media/projects/financewise/financewise.mp4",
          poster: "/media/projects/financewise/poster.webp",
          label: {
            es: "Video stop-motion de FinanceWise AI: se carga el Excel, se valida el balance y se analiza el cambio de rentabilidad.",
            en: "Stop-motion video of FinanceWise AI: the spreadsheet is loaded, the balance is validated and the change in profitability is analyzed.",
          },
        },
        shots: [
          {
            src: "/media/projects/financewise/01-panel.webp",
            alt: {
              es: "Panel de carga de FinanceWise AI.",
              en: "FinanceWise AI upload dashboard.",
            },
          },
          {
            src: "/media/projects/financewise/02-excel.webp",
            alt: {
              es: "Validación del balance a partir del Excel de ejemplo.",
              en: "Balance-sheet validation from the sample spreadsheet.",
            },
          },
          {
            src: "/media/projects/financewise/03-analisis.webp",
            alt: {
              es: "Gráfico DuPont del análisis de Comercial Mirador.",
              en: "DuPont chart from the Comercial Mirador analysis.",
            },
          },
        ],
      },
      {
        id: "cora",
        title: "Cora",
        tag: { es: "App móvil", en: "Mobile app" },
        desc: {
          es: "App móvil offline-first que adapta ciclo, chequeos y alertas a 7 etapas de vida. La versión publicada es v3.0.0, con APK oficial para Android 8.0 o superior.",
          en: "Offline-first mobile app that adapts cycle tracking, check-ins and alerts to 7 life stages. The published version is v3.0.0, with an official APK for Android 8.0 or later.",
        },
        stack: "Flutter · Dart · FastAPI · PostgreSQL · Gemini",
        live: null,
        repo: "https://github.com/eduardoevz/Cora",
        android: "https://github.com/eduardoevz/Cora/releases/tag/v3.0.0",
        color: "#FF6BD6",
        video: {
          src: "/media/projects/cora/cora.mp4",
          poster: "/media/projects/cora/poster.webp",
          label: {
            es: "Video stop-motion de Cora: se elige la etapa de vida y las prioridades de seguimiento, incluso sin conexión.",
            en: "Stop-motion video of Cora: life stage and tracking priorities are chosen, even offline.",
          },
        },
        shots: [
          {
            src: "/media/projects/cora/01-etapa.webp",
            alt: {
              es: "Cora: elección de etapa de vida con un perfil ficticio.",
              en: "Cora: choosing a life stage with a fictional profile.",
            },
          },
          {
            src: "/media/projects/cora/02-prioridades.webp",
            alt: {
              es: "Cora: selección de prioridades de seguimiento.",
              en: "Cora: selecting tracking priorities.",
            },
          },
        ],
      },
      {
        id: "volcanic",
        title: "Volcanic-2026",
        tag: { es: "Hackathon", en: "Hackathon" },
        desc: {
          es: "Cora para el Hackathon Nicaragua 2026: app Expo/React Native que personaliza ciclo, biblioteca y asistente según la etapa de vida. El repositorio documenta 22 suites Jest / 142 tests y RLS en más de 25 tablas.",
          en: "Cora for Hackathon Nicaragua 2026: an Expo/React Native app that personalizes cycle tracking, the library and the assistant by life stage. The repository documents 22 Jest suites / 142 tests and RLS on more than 25 tables.",
        },
        stack: "React Native · Expo · TypeScript · Supabase · Gemini",
        live: null,
        repo: "https://github.com/eduardoevz/Volcanic-2026",
        android: "https://github.com/eduardoevz/Volcanic-2026/blob/main/releases/Cora-release-2026-08-26.apk",
        color: "#FFB547",
        video: {
          src: "/media/projects/volcanic/volcanic.mp4",
          poster: "/media/projects/volcanic/poster.webp",
          label: {
            es: "Video stop-motion de Volcanic-2026: inicio y calendario para seguir el ciclo según la etapa de vida.",
            en: "Stop-motion video of Volcanic-2026: home and calendar for tracking the cycle by life stage.",
          },
        },
        shots: [
          {
            src: "/media/projects/volcanic/01-etapa.webp",
            alt: {
              es: "Cora del hackathon: elección de etapa de vida.",
              en: "Hackathon Cora: choosing a life stage.",
            },
          },
          {
            src: "/media/projects/volcanic/02-inicio.webp",
            alt: {
              es: "Cora del hackathon: inicio con fase del ciclo y registro de ánimo.",
              en: "Hackathon Cora: home with cycle phase and mood logging.",
            },
          },
          {
            src: "/media/projects/volcanic/03-calendario.webp",
            alt: {
              es: "Cora del hackathon: calendario de septiembre 2026.",
              en: "Hackathon Cora: September 2026 calendar.",
            },
          },
        ],
      },
    ],
    extras: [
      {
        id: "resense",
        title: "ReSense Cuenca",
        tag: { es: "Video + 3D", en: "Video + 3D" },
        desc: {
          es: "Diorama urbano animado en Blender (240 cuadros) para una propuesta de monitoreo de cuenca presentada en VolcaNIC.",
          en: "Animated urban diorama built in Blender (240 frames) for a watershed-monitoring proposal presented at VolcaNIC.",
        },
        stack: "Blender · Python (bpy)",
        live: null as string | null,
        repo: null as string | null,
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
