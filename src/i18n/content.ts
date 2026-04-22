export type Locale = "es" | "en";

export const locales: Locale[] = ["es", "en"];
export const defaultLocale: Locale = "es";

type ContactRow = { k: string; v: string; href?: string; accent?: boolean };
type ProjectTag = { label: string; variant: "vermillion" | "default" };
type Project = {
  idx: string;
  kanji: string;
  client: string;
  role: string;
  stack: readonly string[];
  titleA: string;
  titleEm: string;
  titleJp: string;
  desc: string;
  phVariant: string;
  phLabel: string;
  captionA: string;
  captionB: string;
  parallax: number;
  side: readonly { k: string; v: string }[];
  tags: readonly ProjectTag[];
};

export type ContentShape = {
  meta: { title: string; description: string };
  nav: { work: string; about: string; thoughts: string; contact: string; lang: string; theme: { washi: string; konel: string } };
  topbar: { locale: string; city: string; zone: string };
  hero: {
    jpMark: string; firstName: string; lastName: string;
    tag: string; tagEm: string; tagRest: string; blurb: string;
    ctaProjects: string; ctaContact: string;
    title1: string; titleKanji: string; title2: string; title3: string; title4: string; title5: string;
    sub: string; subSep: string; scroll: string; kanjiStack: string;
    meta: readonly { k: string; v: string }[];
  };
  marquee: readonly string[];
  about: {
    tag: string; titleA: string; titleEm: string; titleJp: string; idx: string;
    origin: string; originCity: string; originCoord: string;
    focus: string; focusKanji: string;
    body: readonly string[];
    stats: readonly { n: string; l: string }[];
  };
  work: { tag: string; titleA: string; titleEm: string; titleJp: string; idx: string; kanjiBridge: string; projects: readonly Project[] };
  exp: {
    tag: string; titleA: string; titleEm: string; titleJp: string; idx: string;
    leftA: string; leftB: string; leftKanji: string;
    items: readonly { role: string; roleEm: string; co: string; desc: string; y: string; d: string }[];
    cards: readonly { h: string; t: string; sub: string }[];
  };
  pubs: {
    tag: string; titleA: string; titleEm: string; titleJp: string; idx: string;
    leftA: string; leftB: string; leftKanji: string;
    items: readonly { n: string; t: string; sub: string; venue: string; yr: string }[];
  };
  skills: {
    tag: string; titleA: string; titleEm: string; titleJp: string; idx: string; big: string; note: string;
    cols: readonly { h: string; items: readonly { n: string; lv: string }[] }[];
  };
  thoughts: {
    tag: string; titleA: string; titleEm: string; titleJp: string; idx: string;
    items: readonly { d: string; t: string; tEm: string; tRest: string; cat: string }[];
  };
  contact: {
    tag: string; kanji: string;
    headlineA: string; headlineB: string; headlineEm: string; headlineC: string; cta: string;
    rows: readonly ContactRow[];
  };
  footer: { copy: string; built: string };
};

export const content: Record<Locale, ContentShape> = {
  // ==========================================
  // CONFIGURACIÓN EN ESPAÑOL (Modifica aquí tus datos reales)
  // ==========================================
  es: {
    // METADATOS: Título de la pestaña y descripción para SEO
    meta: {
      title: "Jamviz · Portfolio",
      description:
        "Portfolio de Jamir Balcona. Ingeniero de sistemas — Data, IA y desarrollo. Basado en Ilo, Perú.",
    },
    nav: {
      work: "Proyectos",
      about: "Sobre mí",
      thoughts: "Notas",
      contact: "Contacto",
      lang: "EN",
      theme: { washi: "WASHI", konel: "BLANCO" },
    },
    topbar: {
      locale: "和紙",
      city: "Ilo, Moquegua",
      zone: "JST",
    },
    // ==========================================
    // HERO: Sección Principal (Modifica tu nombre, lema y descripciones cortas aquí)
    // ==========================================
    hero: {
      jpMark: "和 紙片", // Marca en japonés o cualquier texto pequeño arriba
      firstName: "Jamir",
      lastName: "Balcona",
      tag: "Bachiller en Ingeniería de Sistemas e Informática.",
        tagEm: "Cloud Engineering, ML y Data",
        tagRest: "",
        // BLURB: Tu descripción breve (párrafo principal del Hero)
        blurb:
          "Integro el desarrollo de modelos de aprendizaje automático (NLP) con arquitecturas de datos diseñadas para entornos de alta exigencia. Mi objetivo es trasladar la precisión de la investigación académica a soluciones analíticas de uso diario.",
        ctaProjects: "Ver proyectos",
        ctaContact: "Contacto",
        title1: "Modelos",
        titleKanji: "精度",
        title2: "que predicen",
        title3: ", sistemas que",
        title4: "deciden",
        title5: ".",
        sub: "Abril 2026",
        subSep: "Relocación abierta",
        scroll: "Scroll",
        kanjiStack: "和紙の静けさ",
      meta: [
        { k: "Basado en", v: "Ilo, Moquegua · Perú" },
        { k: "Rol", v: "Data · IA · Dev" },
        { k: "Stack", v: "Python · SQL · Power BI · FastAPI" },
        { k: "Educación", v: "UNAM " },
        { k: "Idiomas", v: "ES · EN · 日本語 básico" },
      ],
    },
    marquee: [
      "Data Analysis",
      "IA Aplicada",
      "Machine Learning",
      "Power BI",
      "FastAPI",
      "RAG Systems",
      "NASA Space Apps 2024",
      "Scientific Publications",
    ],
    // ==========================================
    // ABOUT: Sobre mí (Modifica tu biografía y estadísticas)
    // ==========================================
    about: {
      tag: "01 — Sobre mí",
      titleA: "Perfil",
      titleEm: "profesional",
      titleJp: "プロフィール",
      idx: "§1 / 7",
      origin: "Origen",
      originCity: "Ilo, Moquegua",
      originCoord: "17°39'S",
      focus: "Enfoque",
      focusKanji: "実用的",
      body: [
        "Bachiller en Ingeniería de Sistemas e Informática con base sólida en análisis de datos, soporte TI y desarrollo de software. Disfruto encontrando soluciones prácticas a problemas operativos — ya sea automatizando un reporte en Excel/Power BI o implementando modelos de IA.",
        "Me caracterizo por aprender rápido y tener iniciativa para proponer mejoras sin perder de vista el trabajo en equipo. Tres publicaciones indexadas en Springer, IEEE e IAF respaldan mi capacidad de investigación profunda y redacción técnica.",
        "Busco un entorno donde pueda aportar mis habilidades técnicas en Python y SQL para sumar valor real a la organización. Abierto a <em>relocación</em> — Solo necesito mi mayonesa de palta.",
      ],
      stats: [
        { n: "3", l: "Publicaciones<br/>científicas" },
        { n: "2", l: "Prácticas<br/>profesionales" },
        { n: "01", l: "1er lugar<br/>NASA Space Apps" },
        { n: "∞", l: "Ideas<br/>por ejecutar" },
      ],
    },
    // ==========================================
    // WORK: Proyectos (Modifica tus proyectos del portafolio)
    // El primer proyecto de la lista (índice 0) será el "Destacado"
    // ==========================================
    work: {
      tag: "02 — Proyectos",
      titleA: "Proyectos",
      titleEm: "seleccionados",
      titleJp: "作品",
      idx: "04 items",
      kanjiBridge: "作品",
      projects: [
        {
          idx: "01 / 04",
          kanji: "宇宙",
          client: "NASA Space Apps Challenge",
          role: "App educativa sobre exoplanetas — 1er lugar local, nominada global.",
          stack: ["React", "Python", "NASA API", "Three.js"],
          titleA: "Atlas de",
          titleEm: "exoplanetas",
          titleJp: "系外惑星",
          desc: "Plataforma educativa que visualiza datos abiertos de la NASA para explorar exoplanetas descubiertos. Desarrollada en 48 horas con un equipo multidisciplinario bajo presión de tiempo; ganó el primer lugar local y fue nominada a nivel global.",
          phVariant: "ph-sumi",
          phLabel: "exoplanet viz / starmap",
          captionA: "NASA Space Apps · 2024",
          captionB: "Team of 5 · 48h",
          parallax: 0.1,
          side: [
            { k: "Año", v: "2024" },
            { k: "Rol", v: "Full-stack / Data" },
            { k: "Equipo", v: "5 personas" },
            { k: "Resultado", v: "1er local, nominado global" },
          ],
          tags: [
            { label: "Live demo →", variant: "vermillion" },
            { label: "Repo →", variant: "default" },
          ],
        },
        {
          idx: "02 / 04",
          kanji: "医療",
          client: "Red de Salud Ilo",
          role: "Sistema web + Power BI para centralizar reportes y decisiones clínicas.",
          stack: ["Python", "FastAPI", "SQL", "Power BI"],
          titleA: "Centralizar",
          titleEm: "2k+ filas diarias",
          titleJp: "",
          desc: "Sistema web y reportes en Power BI para procesar registros diarios (+2,000 filas) del equipo médico. La información antes dispersa en hojas sueltas quedó integrada en un único flujo, lo que facilitó la toma de decisiones médicas y administrativas.",
          phVariant: "ph-vermillion",
          phLabel: "BI dashboard / flow",
          captionA: "Red de Salud Ilo · 2023",
          captionB: "3 meses",
          parallax: 0.12,
          side: [
            { k: "Año", v: "2023" },
            { k: "Rol", v: "Analista de datos" },
            { k: "Usuarios", v: "Equipo médico" },
            { k: "Escala", v: "2k+ filas/día" },
          ],
          tags: [{ label: "Case study →", variant: "vermillion" }],
        },
        {
          idx: "03 / 04",
          kanji: "対話",
          client: "UNAM — Universidad Nacional de Moquegua",
          role: "Chatbot sobre el reglamento de grados y títulos.",
          stack: ["Python", "LangChain", "OpenAI", "FastAPI"],
          titleA: "Reglamento",
          titleEm: "hablado",
          titleJp: "",
          desc: "Un asistente conversacional entrenado sobre el reglamento de grados y títulos de la UNAM. Estudiantes obtienen respuestas instantáneas sobre plazos, requisitos y procedimientos que antes implicaban horas leyendo PDFs o largas colas en Trámite Documentario.",
          phVariant: "ph-dark",
          phLabel: "chatbot ui / conversation",
          captionA: "UNAM · 2024",
          captionB: "Solo",
          parallax: 0.08,
          side: [
            { k: "Año", v: "2024" },
            { k: "Rol", v: "Solo dev" },
            { k: "Stack", v: "LLM + RAG" },
            { k: "Estado", v: "Producción" },
          ],
          tags: [{ label: "Probar →", variant: "vermillion" }],
        },
        {
          idx: "04 / 04",
          kanji: "法",
          client: "Sector Legal / Normativo",
          role: "RAG-GRAPH para verificar vigencia de normativas peruanas.",
          stack: ["Python", "Neo4j", "RAG", "LLM"],
          titleA: "Normativa",
          titleEm: "que sabe si sigue viva",
          titleJp: "",
          desc: "Sistema de verificación de vigencia de normativas peruanas usando RAG-GRAPH: combina un grafo de conocimiento con recuperación aumentada para detectar qué leyes han sido modificadas, derogadas o siguen vigentes, citando siempre la fuente oficial.",
          phVariant: "",
          phLabel: "knowledge graph / nodes",
          captionA: "Research · 2025",
          captionB: "Solo",
          parallax: 0.14,
          side: [
            { k: "Año", v: "2025" },
            { k: "Rol", v: "Research / Dev" },
            { k: "Arquitectura", v: "RAG + Graph" },
            { k: "Dominio", v: "LegalTech PE" },
          ],
          tags: [
            { label: "Paper →", variant: "vermillion" },
            { label: "Demo →", variant: "default" },
          ],
        },
      ],
    },
    // ==========================================
    // EXPERIENCE: Experiencia Profesional
    // ==========================================
    exp: {
      tag: "03 — Experiencia",
      titleA: "Experiencia",
      titleEm: "profesional",
      titleJp: "経験",
      idx: "02 roles",
      leftA: "Prácticas",
      leftB: "profesionales",
      leftKanji: "実務",
      items: [
        {
          role: "Practicante de",
          roleEm: "Tecnologías de la Información",
          co: "Southern Perú Copper Corporation · Moquegua",
          desc: "Gestión de servicios TI y tickets en JIRA. Limpieza y análisis de datos de mantenimiento (Excel avanzado + SQL). Por iniciativa propia, diseñé tableros en Power BI y flujos en Power Automate que redujeron el tiempo de lectura de indicadores del área.",
          y: "2025",
          d: "3 meses",
        },
        {
          role: "Practicante de",
          roleEm: "Análisis de Datos",
          co: "Red de Salud Ilo · Moquegua",
          desc: "Implementé un sistema web y reportes en Power BI para procesar registros diarios (+2k filas) que facilitaron la toma de decisiones del equipo médico y administrativo. Trabajé junto a otras áreas para integrar la información en un solo lugar.",
          y: "2023",
          d: "3 meses",
        },
      ],
      cards: [
        {
          h: "Educación",
          t: "Ingeniería de Sistemas e Informática — Universidad Nacional de Moquegua",
          sub: "Egresado · tercio superior · 2020–2025",
        },
        {
          h: "Formación intl.",
          t: "Escuela Internacional de Verano en IA — UNSAM/UNAHUR, Argentina",
          sub: "Becado · Enero 2025",
        },
      ],
    },
    pubs: {
      tag: "04 — Investigación",
      titleA: "Publicaciones",
      titleEm: "científicas",
      titleJp: "論文",
      idx: "03 papers",
      leftA: "Conferencias",
      leftB: "indexadas",
      leftKanji: "査読",
      items: [
        {
          n: "P.01",
          t: "Aplicación de modelos de lenguaje en tareas de NLP para el español andino",
          sub: "NLP · LLM · Lenguas con pocos recursos",
          venue: "Springer",
          yr: "2024",
        },
        {
          n: "P.02",
          t: "Inteligencia artificial aplicada a problemas de análisis de datos operativos",
          sub: "IA aplicada · Datos industriales",
          venue: "IEEE",
          yr: "2024",
        },
        {
          n: "P.03",
          t: "Sistemas inteligentes en contextos aeroespaciales y científicos",
          sub: "IA aplicada · Sistemas espaciales",
          venue: "IAF",
          yr: "2024",
        },
      ],
    },
    skills: {
      tag: "05 — Stack",
      titleA: "Habilidades",
      titleEm: "técnicas",
      titleJp: "技術",
      idx: "3 áreas",
      big: "技術",
      note: "Trabajo con herramientas que conectan lo operativo con lo estratégico: análisis, automatización y modelos de IA.",
      cols: [
        {
          h: "Data & BI",
          items: [
            { n: "Excel (Avanzado / Macros)", lv: "●●●●●" },
            { n: "Power BI", lv: "●●●●○" },
            { n: "SQL Server", lv: "●●●●○" },
            { n: "Limpieza de datos", lv: "●●●●●" },
            { n: "Power Automate", lv: "●●●○○" },
          ],
        },
        {
          h: "Dev & IA",
          items: [
            { n: "Python", lv: "●●●●●" },
            { n: "Pandas / Scikit-learn", lv: "●●●●○" },
            { n: "FastAPI / Flask", lv: "●●●●○" },
            { n: "RAG / LangChain", lv: "●●●○○" },
            { n: "Docker / Git", lv: "●●●○○" },
          ],
        },
        {
          h: "Proceso",
          items: [
            { n: "JIRA", lv: "●●●●○" },
            { n: "Scrum / Kanban", lv: "●●●●○" },
            { n: "Investigación técnica", lv: "●●●●●" },
            { n: "Redacción científica", lv: "●●●●○" },
            { n: "Inglés técnico", lv: "●●●●○" },
          ],
        },
      ],
    },
    thoughts: {
      tag: "06 — Notas",
      titleA: "Notas &",
      titleEm: "escritura",
      titleJp: "随筆",
      idx: "4 entries",
      items: [
        {
          d: "2025 · 11",
          t: "Por qué los grafos salvan a los",
          tEm: "LLMs",
          tRest: "cuando la ley cambia",
          cat: "RAG · Legal",
        },
        {
          d: "2025 · 07",
          t: "48 horas con la NASA: lo que aprendí",
          tEm: "perdiendo el sueño",
          tRest: "",
          cat: "Hackathon",
        },
        {
          d: "2024 · 12",
          t: "Excel como gateway drug hacia",
          tEm: "el pensamiento en datos",
          tRest: "",
          cat: "Data",
        },
        {
          d: "2024 · 09",
          t: "Publicar papers siendo un practicante",
          tEm: "desde Moquegua",
          tRest: "",
          cat: "Research",
        },
      ],
    },
    contact: {
      tag: "07 — Contacto",
      kanji: "連絡",
      headlineA: "¿Tienes un problema",
      headlineB: "que merece una",
      headlineEm: "solución",
      headlineC: "bien pensada?",
      cta: "Escríbeme.",
      rows: [
        { k: "Email", v: "jamir02viza@gmail.com", href: "mailto:jamir02viza@gmail.com" },
        { k: "Teléfono", v: "+51 943 769 323" },
        { k: "Ubicación", v: "Ilo, Moquegua · Perú" },
        { k: "GitHub", v: "@jamviz →", href: "https://github.com/jamviz" },
        { k: "LinkedIn", v: "@jamirbalcona →", href: "https://www.linkedin.com/in/jamirbalcona/" },
        { k: "Disponible", v: "● Abril 2026", accent: true },
      ],
    },
    // ==========================================
    // FOOTER: Pie de página
    // ==========================================
    footer: {
      copy: "© 2026 — Jamir Balcona",
      built: "Built with intent",
    },
  },
  en: {
    meta: {
      title: "Jamir Balcona — Portfolio · Data, AI & Development",
      description:
        "Portfolio of Jamir Balcona. Systems engineer — data, AI and development. Based in Ilo, Peru.",
    },
    nav: {
      work: "Work",
      about: "About",
      thoughts: "Thoughts",
      contact: "Contact",
      lang: "ES",
      theme: { washi: "WASHI", konel: "LIGHT" },
    },
    topbar: {
      locale: "和紙",
      city: "Ilo, Moquegua",
      zone: "JST",
    },
    hero: {
      jpMark: "和 紙片",
      firstName: "Jamir",
      lastName: "Balcona",
      tag: "Systems engineer.",
      tagEm: "Data, AI and development",
      tagRest: "between the Andes and code.",
      blurb:
        "Bachelor with a strong base in data analysis, IT support and software development. I work at the intersection of Python, SQL, applied AI and systems that solve real problems.",
      ctaProjects: "See projects",
      ctaContact: "Contact",
      title1: "I build",
      titleKanji: "系統",
      title2: "that think",
      title3: ", dashboards that",
      title4: "decide",
      title5: ".",
      sub: "Available · April 2026",
      subSep: "Relocation open",
      scroll: "Scroll",
      kanjiStack: "和紙の静けさ",
      meta: [
        { k: "Based in", v: "Ilo, Moquegua · Peru" },
        { k: "Role", v: "Data · AI · Dev" },
        { k: "Stack", v: "Python · SQL · Power BI · FastAPI" },
        { k: "Education", v: "UNAM — Upper third" },
        { k: "Languages", v: "ES · EN · 日本語 basic" },
      ],
    },
    marquee: [
      "Data Analysis",
      "Applied AI",
      "Machine Learning",
      "Power BI",
      "FastAPI",
      "RAG Systems",
      "NASA Space Apps 2024",
      "Scientific Publications",
    ],
    about: {
      tag: "01 — About",
      titleA: "Professional",
      titleEm: "profile",
      titleJp: "プロフィール",
      idx: "§1 / 7",
      origin: "Origin",
      originCity: "Moquegua",
      originCoord: "17°39'S",
      focus: "Focus",
      focusKanji: "実用的",
      body: [
        "Bachelor in Systems and Computing Engineering with a solid base in data analysis, IT support and software development. I enjoy finding practical solutions to operational problems — whether automating a report in Excel/Power BI or implementing AI models.",
        "I learn fast and take initiative to propose improvements without losing sight of teamwork. Three indexed publications in Springer, IEEE and IAF back my capacity for deep research and technical writing.",
        "I'm looking for an environment where I can apply my technical skills in Python and SQL to bring real value. Open to <em>relocation</em> — from the Andes to wherever the problem is.",
      ],
      stats: [
        { n: "3", l: "Scientific<br/>publications" },
        { n: "2", l: "Professional<br/>internships" },
        { n: "01", l: "1st place<br/>NASA Space Apps" },
        { n: "∞", l: "Ideas<br/>to execute" },
      ],
    },
    work: {
      tag: "02 — Work",
      titleA: "Selected",
      titleEm: "projects",
      titleJp: "作品",
      idx: "04 items",
      kanjiBridge: "作品",
      projects: [
        {
          idx: "01 / 04",
          kanji: "宇宙",
          client: "NASA Space Apps Challenge",
          role: "Educational app on exoplanets — 1st place local, global nominee.",
          stack: ["React", "Python", "NASA API", "Three.js"],
          titleA: "Exoplanet",
          titleEm: "atlas",
          titleJp: "系外惑星",
          desc: "Educational platform visualizing NASA open data to explore discovered exoplanets. Built in 48 hours with a multidisciplinary team under time pressure; won 1st place locally and was nominated globally.",
          phVariant: "ph-sumi",
          phLabel: "exoplanet viz / starmap",
          captionA: "NASA Space Apps · 2024",
          captionB: "Team of 5 · 48h",
          parallax: 0.1,
          side: [
            { k: "Year", v: "2024" },
            { k: "Role", v: "Full-stack / Data" },
            { k: "Team", v: "5 people" },
            { k: "Result", v: "1st local, global nominee" },
          ],
          tags: [
            { label: "Live demo →", variant: "vermillion" },
            { label: "Repo →", variant: "default" },
          ],
        },
        {
          idx: "02 / 04",
          kanji: "医療",
          client: "Ilo Health Network",
          role: "Web system + Power BI to centralize clinical reports and decisions.",
          stack: ["Python", "FastAPI", "SQL", "Power BI"],
          titleA: "Centralizing",
          titleEm: "2k+ rows daily",
          titleJp: "",
          desc: "Web system and Power BI reports processing daily records (+2,000 rows) from the medical team. Information previously scattered across loose sheets was integrated into a single flow, enabling medical and administrative decision-making.",
          phVariant: "ph-vermillion",
          phLabel: "BI dashboard / flow",
          captionA: "Ilo Health Network · 2023",
          captionB: "3 months",
          parallax: 0.12,
          side: [
            { k: "Year", v: "2023" },
            { k: "Role", v: "Data analyst" },
            { k: "Users", v: "Medical team" },
            { k: "Scale", v: "2k+ rows/day" },
          ],
          tags: [{ label: "Case study →", variant: "vermillion" }],
        },
        {
          idx: "03 / 04",
          kanji: "対話",
          client: "UNAM — National University of Moquegua",
          role: "Chatbot on degree and title regulations.",
          stack: ["Python", "LangChain", "OpenAI", "FastAPI"],
          titleA: "Regulation,",
          titleEm: "spoken",
          titleJp: "",
          desc: "A conversational assistant trained on UNAM's degree and title regulations. Students get instant answers about deadlines, requirements and procedures that previously required hours reading PDFs or long queues at the registrar.",
          phVariant: "ph-dark",
          phLabel: "chatbot ui / conversation",
          captionA: "UNAM · 2024",
          captionB: "Solo",
          parallax: 0.08,
          side: [
            { k: "Year", v: "2024" },
            { k: "Role", v: "Solo dev" },
            { k: "Stack", v: "LLM + RAG" },
            { k: "Status", v: "Production" },
          ],
          tags: [{ label: "Try it →", variant: "vermillion" }],
        },
        {
          idx: "04 / 04",
          kanji: "法",
          client: "Legal / Regulatory",
          role: "RAG-GRAPH to verify validity of Peruvian regulations.",
          stack: ["Python", "Neo4j", "RAG", "LLM"],
          titleA: "Regulation",
          titleEm: "that knows if it's still alive",
          titleJp: "",
          desc: "System to verify the validity of Peruvian regulations using RAG-GRAPH: combines a knowledge graph with retrieval-augmented generation to detect which laws have been modified, repealed or remain in force, always citing the official source.",
          phVariant: "",
          phLabel: "knowledge graph / nodes",
          captionA: "Research · 2025",
          captionB: "Solo",
          parallax: 0.14,
          side: [
            { k: "Year", v: "2025" },
            { k: "Role", v: "Research / Dev" },
            { k: "Arch", v: "RAG + Graph" },
            { k: "Domain", v: "LegalTech PE" },
          ],
          tags: [
            { label: "Paper →", variant: "vermillion" },
            { label: "Demo →", variant: "default" },
          ],
        },
      ],
    },
    exp: {
      tag: "03 — Experience",
      titleA: "Professional",
      titleEm: "experience",
      titleJp: "経験",
      idx: "02 roles",
      leftA: "Professional",
      leftB: "internships",
      leftKanji: "実務",
      items: [
        {
          role: "Intern in",
          roleEm: "Information Technology",
          co: "Southern Peru Copper Corporation · Moquegua",
          desc: "IT service management and ticket handling in JIRA. Cleaning and analysis of maintenance data (advanced Excel + SQL). On my own initiative, I built Power BI dashboards and Power Automate flows that reduced the time to read indicators for the area.",
          y: "2025",
          d: "3 months",
        },
        {
          role: "Intern in",
          roleEm: "Data Analysis",
          co: "Ilo Health Network · Moquegua",
          desc: "Implemented a web system and Power BI reports to process daily records (+2k rows) enabling medical and administrative decision-making. Coordinated with other areas to integrate information into a single place.",
          y: "2023",
          d: "3 months",
        },
      ],
      cards: [
        {
          h: "Education",
          t: "Systems and Computing Engineering — National University of Moquegua",
          sub: "Graduated · upper third · 2020–2025",
        },
        {
          h: "Intl. training",
          t: "International Summer School on AI — UNSAM/UNAHUR, Argentina",
          sub: "Scholarship · January 2025",
        },
      ],
    },
    pubs: {
      tag: "04 — Research",
      titleA: "Scientific",
      titleEm: "publications",
      titleJp: "論文",
      idx: "03 papers",
      leftA: "Indexed",
      leftB: "conferences",
      leftKanji: "査読",
      items: [
        {
          n: "P.01",
          t: "Applying language models to NLP tasks for Andean Spanish",
          sub: "NLP · LLM · Low-resource languages",
          venue: "Springer",
          yr: "2024",
        },
        {
          n: "P.02",
          t: "Artificial intelligence applied to operational data analysis problems",
          sub: "Applied AI · Industry data",
          venue: "IEEE",
          yr: "2024",
        },
        {
          n: "P.03",
          t: "Intelligent systems in aerospace and scientific contexts",
          sub: "Applied AI · Space systems",
          venue: "IAF",
          yr: "2024",
        },
      ],
    },
    skills: {
      tag: "05 — Stack",
      titleA: "Technical",
      titleEm: "skills",
      titleJp: "技術",
      idx: "3 areas",
      big: "技術",
      note: "I work with tools that connect the operational with the strategic: analysis, automation and AI models.",
      cols: [
        {
          h: "Data & BI",
          items: [
            { n: "Excel (Advanced / Macros)", lv: "●●●●●" },
            { n: "Power BI", lv: "●●●●○" },
            { n: "SQL Server", lv: "●●●●○" },
            { n: "Data cleaning", lv: "●●●●●" },
            { n: "Power Automate", lv: "●●●○○" },
          ],
        },
        {
          h: "Dev & AI",
          items: [
            { n: "Python", lv: "●●●●●" },
            { n: "Pandas / Scikit-learn", lv: "●●●●○" },
            { n: "FastAPI / Flask", lv: "●●●●○" },
            { n: "RAG / LangChain", lv: "●●●○○" },
            { n: "Docker / Git", lv: "●●●○○" },
          ],
        },
        {
          h: "Process",
          items: [
            { n: "JIRA", lv: "●●●●○" },
            { n: "Scrum / Kanban", lv: "●●●●○" },
            { n: "Technical research", lv: "●●●●●" },
            { n: "Scientific writing", lv: "●●●●○" },
            { n: "Technical English", lv: "●●●●○" },
          ],
        },
      ],
    },
    thoughts: {
      tag: "06 — Thoughts",
      titleA: "Notes &",
      titleEm: "writing",
      titleJp: "随筆",
      idx: "4 entries",
      items: [
        {
          d: "2025 · 11",
          t: "Why graphs save",
          tEm: "LLMs",
          tRest: "when the law changes",
          cat: "RAG · Legal",
        },
        {
          d: "2025 · 07",
          t: "48 hours with NASA: what I learned",
          tEm: "losing sleep",
          tRest: "",
          cat: "Hackathon",
        },
        {
          d: "2024 · 12",
          t: "Excel as a gateway drug to",
          tEm: "thinking in data",
          tRest: "",
          cat: "Data",
        },
        {
          d: "2024 · 09",
          t: "Publishing papers as an intern",
          tEm: "from Moquegua",
          tRest: "",
          cat: "Research",
        },
      ],
    },
    contact: {
      tag: "07 — Contact",
      kanji: "連絡",
      headlineA: "Got a problem",
      headlineB: "that deserves a",
      headlineEm: "thoughtful solution",
      headlineC: "?",
      cta: "Write me.",
      rows: [
        { k: "Email", v: "jamir02viza@gmail.com", href: "mailto:jamir02viza@gmail.com" },
        { k: "Phone", v: "+51 943 769 323" },
        { k: "Location", v: "Ilo, Moquegua · Peru" },
        { k: "GitHub", v: "@jamviz →", href: "https://github.com/jamviz" },
        { k: "LinkedIn", v: "@jamirbalcona →", href: "https://www.linkedin.com/in/jamirbalcona/" },
        { k: "Available", v: "● April 2026", accent: true },
      ],
    },
    footer: {
      copy: "© 2026 — Jamir Balcona",
      built: "Built with intent",
    },
  },
};

export function useContent(locale: Locale): ContentShape {
  return content[locale];
}

export function getAltLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es";
}

export function getLocalePath(locale: Locale, path: string = "/"): string {
  if (locale === defaultLocale) return path;
  return `/${locale}${path === "/" ? "" : path}`;
}
