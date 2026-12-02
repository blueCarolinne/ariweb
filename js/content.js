/* =========================================================================
   AURORA RESEARCH INITIATIVE — CONTENIDO DEL SITIO
   -------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar textos,
   proyectos, personas o entradas de Lab Notes. El diseño no se toca.

   Cada texto tiene dos idiomas:  { en: "English", es: "Español" }
   Para agregar un proyecto, persona o nota: copia un bloque existente,
   pégalo debajo y cambia sus datos.  "draft: true" lo oculta del sitio.
   ========================================================================= */

window.AURORA = {

  /* ---------------- Datos generales ---------------- */
  site: {
    name: "Aurora Research Initiative",
    short: "Aurora",
    domain: "auroraresearch.cl",
    founded: 2026,
    city: "Santiago, Chile",
    email: "aurora.research.i@gmail.com",
    slogan: { en: "Where science meets imagination.", es: "Donde la ciencia se encuentra con la imaginación." },
    // Solo enlaces externos reales. Deja vacío ("") lo que aún no exista.
    social: { github: "", instagram: "", linkedin: "" }
  },

  /* ---------------- Áreas de investigación ----------------
     active: true  → línea activa      active: false → interés futuro      */
  areas: [
    { id: "soft-robotics", active: true,
      name: { en: "Soft Robotics", es: "Robótica blanda" },
      desc: { en: "Pneumatic actuators and grippers made of silicone: how geometry and material shape motion and force.",
              es: "Actuadores y grippers neumáticos de silicona: cómo la geometría y el material definen el movimiento y la fuerza." } },
    { id: "hri", active: true,
      name: { en: "Human-Robot Interaction", es: "Interacción humano-robot" },
      desc: { en: "Touch, contact and how people perceive soft machines.",
              es: "Tacto, contacto y cómo las personas perciben las máquinas blandas." } },
    { id: "art-technology", active: true,
      name: { en: "Art & Technology", es: "Arte y tecnología" },
      desc: { en: "Soft forms and behaviours explored through pieces and installations.",
              es: "Formas y comportamientos blandos explorados en piezas e instalaciones." } },
    { id: "scientific-education", active: true,
      name: { en: "Scientific Education", es: "Educación científica" },
      desc: { en: "Soft robotics as a hands-on entry point to engineering and research.",
              es: "La robótica blanda como puerta de entrada práctica a la ingeniería y la investigación." } },
    { id: "tactile-interfaces", active: false, name: { en: "Tactile Interfaces", es: "Interfaces táctiles" } },
    { id: "smart-materials", active: false, name: { en: "Smart Materials", es: "Materiales inteligentes" } },
    { id: "digital-fabrication", active: false, name: { en: "Digital Fabrication", es: "Fabricación digital" } },
    { id: "bioinspired-design", active: false, name: { en: "Bioinspired Design", es: "Diseño bioinspirado" } },
    { id: "computational-mechanics", active: false, name: { en: "Computational Mechanics", es: "Mecánica computacional" } }
  ],

  /* ---------------- Estados posibles de un proyecto ---------------- */
  statuses: {
    "exploring":      { en: "Exploring",      es: "Explorando" },
    "in-development": { en: "In Development", es: "En desarrollo" },
    "experimenting":  { en: "Experimenting",  es: "Experimentando" },
    "validating":     { en: "Validating",     es: "Validando" },
    "published":      { en: "Published",      es: "Publicado" },
    "completed":      { en: "Completed",      es: "Completado" }
  },

  /* ---------------- Proyectos ----------------
     Cada proyecto tiene su página en  projects/<id>.html
     Las secciones vacías ("") NO se muestran en la página.            */
  projects: [
    {
      id: "soft-grippers",
      year: 2026,
      status: "exploring",
      areas: ["soft-robotics"],
      members: ["loreto-garcia", "manuela-maruri", "constanza-azocar", "carolina-silva"],
      image: "img/web/softgripper-1.jpg",
      // Galería que se muestra al entrar al proyecto
      gallery: ["img/web/moldes-3.jpg", "img/web/moldes-4.jpg", "img/web/fabricando-1.jpg", "img/web/fabricando-3.jpg", "img/web/softgripper-7.jpg", "img/web/softgripper-6.jpg"],
      title: { en: "Soft grippers — a first approach", es: "Soft grippers — primer acercamiento" },
      // Secciones opcionales (se muestran solo si tienen texto):
      // summary, question, motivation, objectives, hypothesis, methodology, design,
      // fabrication, prototypes, experiments, results, limitations, future
      summary: { en: "", es: "" },
      publications: [],
      references: [],
      files: []
    }
  ],

  /* ---------------- Personas ----------------
     group: "current" | "alumni" | "collaborator" | "visiting"
     Cada persona tiene su página en  people/<id>.html                   */
  people: [
    {
      id: "carolina-silva",
      group: "current",
      name: "Carolina Silva",
      role: { en: "Founder · Research Lead", es: "Fundadora · Líder de investigación" },
      founder: true,
      study: { en: "PhD Candidate in Mechanical Engineering, Universidad de Chile", es: "PhD (c) en Ingeniería Mecánica, Universidad de Chile" },
      photo: "img/web/caro-f.jpg",
      cutout: "img/web/caro-f-nbg.webp",   // foto sin fondo (portada)
      // bio: cada elemento de la lista es un párrafo
      bio: {
        es: [
          "Soy ingeniera mecatrónica, magíster en Informática, máster en Ilustración y Animación, y candidata a doctora en Ingeniería Mecánica en la Universidad de Chile.",
          "Mi investigación se centra en la robótica blanda, el desarrollo de interfaces táctiles y el diseño de sistemas capaces de modificar sus propiedades mecánicas, explorando sus potenciales aplicaciones en el entrenamiento médico, la industria y el arte.",
          "Me interesa especialmente conectar distintas disciplinas para desarrollar nuevas tecnologías y formas de interacción física entre las personas y su entorno.",
          "Además de la investigación, me apasionan la enseñanza, la divulgación científica y la creación de espacios que permitan a estudiantes explorar sus intereses y desarrollar habilidades de investigación.",
          "Aurora nace de la convergencia de estos intereses y de mi deseo de acompañar a nuevas generaciones de investigadores en sus primeros descubrimientos.",
          "En mi tiempo libre me encanta dibujar y diseñar piezas gráficas, además de maravillarme con los animatrónicos, explorando otras formas de conectar la ingeniería con la creatividad."
        ],
        en: [
          "I am a mechatronics engineer with a master's degree in Computer Science and a master's in Illustration and Animation, and a PhD candidate in Mechanical Engineering at Universidad de Chile.",
          "My research focuses on soft robotics, the development of tactile interfaces and the design of systems that can change their mechanical properties, exploring their potential applications in medical training, industry and art.",
          "I am especially interested in connecting different disciplines to develop new technologies and new forms of physical interaction between people and their environment.",
          "Beyond research, I am passionate about teaching, science communication and creating spaces where students can explore their interests and develop research skills.",
          "Aurora was born from the convergence of these interests and from my wish to accompany new generations of researchers in their first discoveries.",
          "In my free time I love drawing and designing graphic pieces, and marvelling at animatronics, exploring other ways of connecting engineering and creativity."
        ]
      },
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/carolinasilvaplata/" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?user=N0a5EDUAAAAJ&hl=es" },
        { label: "carolinnesilva.com", url: "https://www.carolinnesilva.com" }
      ]
    },
    {
      id: "loreto-garcia",
      group: "current",
      name: "Loreto García",
      role: { en: "Research Team Member", es: "Integrante del equipo de investigación" },
      photo: "img/web/loreto-a.jpg",
      cutout: "img/web/loreto-nbg.webp",
      study: { en: "Bioinformatics student, Universidad de Chile", es: "Estudiante de Bioinformática, Universidad de Chile" },
      bio: { en: "", es: "" },     // EDITA
      linkedin: "",   // EDITA: enlace a su perfil de LinkedIn
    },
    {
      id: "manuela-maruri",
      group: "current",
      name: "Manuela Maruri",
      role: { en: "Research Team Member", es: "Integrante del equipo de investigación" },
      photo: "img/web/manu.jpg",
      cutout: "img/web/manu-nbg.webp",
      study: { en: "Mechanical Engineering student, Universidad de Chile", es: "Estudiante de Ingeniería Mecánica, Universidad de Chile" },
      bio: { en: "", es: "" },     // EDITA
      linkedin: "https://www.linkedin.com/in/manuela-maruri-behrens-3a5014380",   // EDITA: enlace a su perfil de LinkedIn
    },
    {
      id: "constanza-azocar",
      group: "current",
      name: "Constanza Azócar",
      role: { en: "Research Team Member", es: "Integrante del equipo de investigación" },
      photo: "img/web/coni.jpg",
      cutout: "img/web/coni-nbg.webp",
      study: { en: "Mechanical Engineering student, Universidad de Chile", es: "Estudiante de Ingeniería Mecánica, Universidad de Chile" },
      bio: { en: "", es: "" },     // EDITA
      linkedin: "",   // EDITA: enlace a su perfil de LinkedIn
    }
  ],

  /* ---------------- Publicaciones ----------------
     section: "articles" | "doctoral" | "conferences"
     En "conferences", las entradas con el mismo "event" se agrupan.
     No inventar datos: deja vacío ("") lo que no tengas.               */
  publications: [
    {
      id: "silva2026literary",
      image: "img/web/literary.jpg",
      section: "articles",
      type: "journal",
      year: 2026,
      tag: "Robotics & Art",
      title: "Literary Emotions in Motion: A Soft Robotics Installation for Tactile Storytelling",
      column: "Arts and Robotics",
      authors: ["Carolina Silva-Plata", "Abraham Villavicencio-Carmona", "Miguel Silva Plata", "Stefan Escaida", "Ruben Fernandez"],
      venue: "IEEE Robotics & Automation Magazine",
      volume: "33",
      issue: "3",
      doi: "10.1109/MRA.2026.3693101"
    },
    {
      id: "dynamic-anatomical-phantoms",
      section: "doctoral",
      type: "doctoral",
      tag: "Medical Robotics",
      title: "Dynamic Anatomical Phantoms",
      desc: { en: "Development of soft anatomical phantoms with variable stiffness and tactile sensing for medical training.",
              es: "Desarrollo de fantomas anatómicos blandos con rigidez variable y sensado táctil para entrenamiento médico." }
    },
    {
      id: "robosoft2026-poster",
      eventImage: "img/web/conf-robosoft.jpg",   // foto del evento (en la primera entrada del evento)
      section: "conferences",
      event: "IEEE-RAS International Conference on Soft Robotics (RoboSoft 2026)",
      place: { en: "Kanazawa, Japan · April 2026", es: "Kanazawa, Japón · abril 2026" },
      type: "poster",
      year: 2026,
      title: "Exploring Narrative Emotion Through Variable-Stiffness Soft Robotic Modules",
      desc: { en: "Results on variable-stiffness soft robotic modules and their application in tactile and narrative experiences.",
              es: "Resultados sobre módulos robóticos blandos de rigidez variable y su aplicación en experiencias táctiles y narrativas." }
    },
    {
      id: "robosoft2026-to-touch-a-story",
      section: "conferences",
      event: "IEEE-RAS International Conference on Soft Robotics (RoboSoft 2026)",
      type: "artwork",
      year: 2026,
      kind: { en: "Art Gallery · three-dimensional work", es: "Art Gallery · obra tridimensional" },
      title: "To Touch a Story",
      desc: { en: "An interactive art installation that brings together soft robotics, tactile perception and storytelling.",
              es: "Instalación artística interactiva que integra robótica blanda, percepción táctil y narrativa." },
      highlight: { en: "Selected among the ten featured works in its category for the Audience Choice.",
                   es: "Seleccionada entre las diez obras destacadas de su categoría en el Audience Choice." }
    },
    {
      id: "robosoft2026-urban-siren",
      section: "conferences",
      event: "IEEE-RAS International Conference on Soft Robotics (RoboSoft 2026)",
      type: "artwork",
      year: 2026,
      kind: { en: "Art Gallery · photography", es: "Art Gallery · fotografía" },
      title: "Urban Siren",
      highlight: { en: "Selected among the five featured photographs for the Audience Choice.",
                   es: "Seleccionada entre las cinco fotografías destacadas en el Audience Choice." }
    },
    {
      id: "simposio2026-poster",
      eventImage: "img/web/conf-simposio.jpg",
      section: "conferences",
      event: "IV Simposio de Postgrado de Ingeniería, Ciencia e Innovación — Universidad de Chile",
      place: { en: "August 2026", es: "Agosto 2026" },
      type: "poster",
      year: 2026,
      title: "Diseños híbridos de modulación de rigidez en robótica blanda para aplicaciones táctiles, médicas y artísticas",
      desc: { en: "Hybrid stiffness-modulation designs in soft robotics for tactile, medical and artistic applications.", es: "" }
    }
  ],

  pubTypes: {
    journal:      { en: "Journal article",  es: "Artículo de revista" },
    conference:   { en: "Conference paper", es: "Artículo de conferencia" },
    poster:       { en: "Poster",           es: "Póster" },
    preprint:     { en: "Preprint",         es: "Preprint" },
    report:       { en: "Technical report", es: "Informe técnico" },
    dataset:      { en: "Dataset",          es: "Dataset" },
    exhibition:   { en: "Exhibition",       es: "Exhibición" },
    presentation: { en: "Presentation",     es: "Presentación" },
    artwork:      { en: "Artwork",          es: "Obra" },
    doctoral:     { en: "Doctoral research", es: "Investigación doctoral" }
  },

  /* Fotos de la portada (sección Bitácora) */
  homePhotos: { big: "img/web/equipo-todas.jpg", small1: "img/web/fabricando-3.jpg", small2: "img/web/moldes-3.jpg" },

  /* ---------------- Lab Notes (bitácora) ----------------
     date: "AAAA-MM" o "AAAA-MM-DD"                                       */
  notes: [
    {
      id: "soft-grippers-coming",
      image: "img/web/equipo-2.jpg",
      date: "2026-11",
      author: "carolina-silva",
      category: "team",
      tags: ["soft grippers", "tutorial"],
      title: { en: "Soft grippers are coming", es: "Se vienen soft grippers" },
      body: {
        en: "One of the best projects for understanding what soft robotics is all about. We will soon share a tutorial for this classic design, along with notes and recommendations so you can replicate it.",
        es: "Uno de los proyectos favoritos para comprender de qué trata la robótica blanda. Pronto compartiremos un tutorial de este diseño clásico, acompañado de notas y recomendaciones para que puedas replicarlo."
      }
    },
    {
      id: "we-officially-begin",
      image: "img/web/equipo-3.jpg",
      date: "2026-09",
      author: "carolina-silva",
      category: "team",
      tags: ["aurora", "papers"],
      title: { en: "Aurora's activities officially begin!", es: "¡Comenzamos oficialmente las actividades de Aurora!" },
      body: {
        en: "We dedicated our first sessions to learning the foundations of soft robotics, exploring its applications and discussing scientific articles that will serve as the starting point for our future experiments.",
        es: "Dedicamos nuestras primeras sesiones a conocer las bases de la robótica blanda, explorar sus aplicaciones y discutir artículos científicos que nos servirán como punto de partida para nuestros futuros experimentos."
      }
    },
    {
      id: "aurora-is-born",
      date: "2026-08",
      author: "carolina-silva",
      category: "reflection",
      tags: ["aurora", "beginnings"],
      title: { en: "Aurora is born", es: "Nace Aurora" },
      body: {
        en: "Aurora had been resonating in my head for a while. An idea that finally takes shape with the launch of the first open call to join the research team. And so this small scientific adventure begins.",
        es: "Aurora llevaba un tiempo resonando en mi cabeza. Una idea que finalmente comienza a tomar forma con el lanzamiento de la primera convocatoria para integrar el equipo de investigación. Así comienza esta pequeña aventura científica."
      }
    }
  ],

  noteCategories: {
    experiment: { en: "Experiment", es: "Experimento" },
    reflection: { en: "Reflection", es: "Reflexión" },
    prototype:  { en: "Prototype",  es: "Prototipo" },
    materials:  { en: "Materials",  es: "Materiales" },
    team:       { en: "Team",       es: "Equipo" }
  },

  /* ---------------- Historia (línea de tiempo) ---------------- */
  timeline: [
    { when: "2026", planned: false,
      text: { en: "Aurora Research Initiative is founded in Santiago, Chile.", es: "Se funda Aurora Research Initiative en Santiago de Chile." } },
    { when: "2026", planned: false,
      text: { en: "The first team begins learning soft robotics through pneumatic grippers.", es: "El primer equipo comienza a aprender robótica blanda a través de grippers neumáticos." } },
    { when: "2027", planned: true,
      text: { en: "Next: first tutorials and open resources (Aurora Academy).", es: "Próximo: primeros tutoriales y recursos abiertos (Aurora Academy)." } }
  ],

  values: {
    en: ["Scientific curiosity", "Creativity", "Experimentation", "Open knowledge", "Collaboration", "Mentoring", "Interdisciplinarity", "Hands-on learning"] ,
    es: ["Curiosidad científica", "Creatividad", "Experimentación", "Conocimiento abierto", "Colaboración", "Mentoría", "Interdisciplinariedad", "Aprendizaje práctico"]
  },

  /* Colaboraciones: se muestran aparte y claramente identificadas.
     EDITA o borra según corresponda.                                    */
  // Espacios donde Aurora experimenta (portada)
  spaces: [
    { name: "DIMEC", full: "Departamento de Ingeniería Mecánica, Universidad de Chile", url: "https://dimec.uchile.cl/" },
    { name: "LEMUR", full: "Laboratorio de robótica, DIMEC", url: "https://laboratoriolemur.cl/" },
    { name: "FabLab U. de Chile", full: "Laboratorio de fabricación digital", url: "https://www.instagram.com/fablabudechile/" }
  ],

  collaborators: [
    { name: "Laboratorio LEMUR", url: "https://laboratoriolemur.cl/" },
    { name: "DIMEC, Universidad de Chile", url: "https://dimec.uchile.cl/" },
    { name: "FCFM, Universidad de Chile", url: "https://ingenieria.uchile.cl/" },
    { name: "FabLab Universidad de Chile", url: "https://www.instagram.com/fablabudechile/" }
  ],

  /* ---------------- Convocatorias (Join Us) ----------------
     open: true/false.  Si no hay convocatorias abiertas, se muestra un aviso. */
  opportunities: [],

  faq: [
    { q: { en: "Who can join Aurora?", es: "¿Quién puede sumarse a Aurora?" },
      a: { en: "Curious students from any discipline: engineering, design, art, education or science.", es: "Estudiantes con curiosidad de cualquier disciplina: ingeniería, diseño, arte, educación o ciencias." } },
    { q: { en: "Do I need experience in soft robotics?", es: "¿Necesito experiencia en robótica blanda?" },
      a: { en: "No. Aurora is built around learning by doing, guided through real research.", es: "No. Aurora se basa en aprender haciendo, con guía, a través de investigación real." } },
    { q: { en: "Can researchers or institutions collaborate?", es: "¿Pueden colaborar investigadores o instituciones?" },
      a: { en: "Yes. Write to us with a short description of your idea or project.", es: "Sí. Escríbenos con una breve descripción de tu idea o proyecto." } }
  ]
};
