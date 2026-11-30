// All user-facing copy lives here, one object per language.
// Bio paragraphs are arrays of parts: a string, or { text, href } for a link.
// To add a project, add its meta below and its copy in both languages with the same id.

export const contact = {
  email: 'hectorperalta722@gmail.com',
  phone: '+420 721 667 388',
  linkedin: 'https://www.linkedin.com/in/hectorperram/',
  github: 'https://github.com/HectorPeralta12',
};

const links = {
  google: 'https://www.coursera.org/professional-certificates/google-cybersecurity',
  letsdefend: 'https://letsdefend.io',
  tcm: 'https://tcm-sec.com',
};

// Projects render in this order, grouped by `group`.
const projectMeta = {
  splunk: { group: 'security', stack: 'Splunk · SPL' },
  limacharlie: { group: 'security', stack: 'LimaCharlie' },
  misp: { group: 'security', stack: 'MISP · OSINT' },
  network: { group: 'security', stack: 'Packet Tracer' },
  construction: { group: 'ai', stack: 'XGBoost · SHAP', url: 'https://github.com/HectorPeralta12/Dynamic-Cash-Flow-and-Material-Allocation' },
  markov: { group: 'ai', stack: 'Python', url: 'https://github.com/HectorPeralta12/MarkovChain_Axolot_Human', award: true },
  officedb: { group: 'software', stack: 'SQL' },
  chatviewer: { group: 'software', stack: 'JavaFX' },
  delivery: { group: 'software', stack: 'Java', url: 'https://github.com/HectorPeralta12/JavaDelivery' },
};

const withMeta = (copy) => Object.entries(projectMeta).map(([id, meta]) => ({ id, ...meta, ...copy[id] }));

export const content = {
  en: {
    skip: 'Skip to content',
    name: 'Hector Peralta',
    role: 'Cybersecurity and AI',
    status: 'Open to security and AI roles',
    bio: {
      label: 'Bio',
      short: 'Short',
      technical: 'Technical',
      paragraphs: {
        short: [
          ['I’m studying an MSc in Computer Science, specialising in Artificial Intelligence, at Charles University in Prague. Before that I graduated with First Class Honours in Computing, with a focus on cybersecurity, from TU Prague City.'],
          ['I’m interested in where security and AI meet: using models to find the real signal among thousands of events, and building labs to understand how an attack is detected and investigated.'],
        ],
        technical: [
          [
            'On the security side I’ve built labs with Splunk, MISP and LimaCharlie: SPL queries over PCAPs, alerts for suspicious authentication, indicator enrichment with OSINT, and investigation of process, log and network telemetry. I trained through the ',
            { text: 'LetsDefend', href: links.letsdefend },
            ' and ',
            { text: 'TCM Security', href: links.tcm },
            ' SOC analyst tracks and hold the ',
            { text: 'Google Cybersecurity certificate', href: links.google },
            '.',
          ],
          ['As a freelance developer I’ve shipped production Django and PostgreSQL backends with Stripe payments, end to end tests in Playwright, and monitoring through Checkly with Telegram alerts. For AI I work in Python with XGBoost and SHAP, and my master’s covers neural networks and statistical methods in NLP.'],
        ],
      },
    },
    focus: {
      title: 'Focus',
      items: ['Security monitoring', 'Threat intelligence', 'SIEM and EDR', 'Network security', 'Machine learning', 'Backend and automation'],
    },
    experience: {
      title: 'Experience',
      items: [
        {
          role: 'Freelance developer',
          org: 'Unbox The Love',
          url: 'https://unboxthelove.cz',
          when: 'Dec 2025 to May 2026',
          place: 'Prague',
          body: 'Built and maintained a production Django and PostgreSQL e-commerce platform with Stripe payments and webhooks. Added end to end checkout tests with Playwright, monitoring with Checkly and heartbeats, Telegram alerts, and scheduled jobs for payments and customer reminders.',
        },
        {
          role: 'Freelance developer',
          org: 'CONARQ',
          when: 'Jan 2025 to Dec 2025',
          place: 'Remote, Mexico',
          body: 'Worked with a small team on the backend of a Django REST Framework ERP, designing PostgreSQL data models and REST APIs for inventory, suppliers, customers, finance and banking.',
        },
      ],
    },
    projects: {
      title: 'Projects',
      groups: { security: 'Security labs', ai: 'AI and data', software: 'Software' },
      award: 'award',
      source: 'View source',
      list: withMeta({
        splunk: { title: 'Splunk security monitoring lab', body: 'Analysed PCAPs with SPL queries and built dashboards and alerts for suspicious network and authentication activity.' },
        limacharlie: { title: 'SIEM and EDR lab with LimaCharlie', body: 'Deployed LimaCharlie across two virtual machines, simulated malicious activity, and investigated the resulting process, log and network telemetry.' },
        misp: { title: 'Threat intelligence lab with MISP', body: 'Deployed MISP, managed threat intelligence events, and enriched indicators with OSINT data.' },
        network: { title: 'Network topology design', body: 'Designed and tested a network topology in Cisco Packet Tracer from a set of business requirements.' },
        construction: { title: 'Construction resource allocation system', body: 'A Python tool that predicts financial risk with XGBoost, explains it with SHAP, and optimises resource allocation with PuLP, served through Streamlit.' },
        markov: { title: 'Markov chain regeneration model', body: 'A Python simulation of biological regeneration using Markov chains, with data analysis and visualisation. Recognised as one of the top student projects at Prague City University.' },
        officedb: { title: 'Office management database', body: 'A relational database designed with ER modeling, BCNF normalisation and relational constraints, plus SQL queries for operational reporting.' },
        chatviewer: { title: 'Java chat viewer', body: 'A JavaFX application that parses structured chat files, with unit tests for validation, malformed input and edge cases.' },
        delivery: { title: 'Java delivery', body: 'A food delivery management system with an interactive terminal interface, built around object oriented design patterns.' },
      }),
    },
    education: {
      title: 'Education',
      items: [
        { title: 'MSc Computer Science, Artificial Intelligence', org: 'Charles University', note: 'Statistical Methods in NLP, Neural Networks', when: '2026 to 2028' },
        { title: 'BSc Computing, Cybersecurity', org: 'TU Prague City', note: 'First Class Honours', when: '2023 to 2026' },
        { title: 'International scholarship', org: 'TU Prague City', note: 'Awarded for academic potential on a professor’s recommendation', when: '2023' },
      ],
    },
    certifications: {
      title: 'Certifications',
      items: [
        { title: 'Cybersecurity Professional Certificate', org: 'Google' },
        { title: 'SOC Analyst', org: 'LetsDefend' },
        { title: 'SOC 101', org: 'TCM Security' },
      ],
    },
    contact: {
      title: 'Contact',
      intro: 'The fastest way to reach me is email.',
      email: 'Email',
      phone: 'Phone',
      copy: 'click to copy',
      copied: 'copied',
      failed: 'copy failed',
    },
    languages: 'Spanish (native) · English (C1)',
    footer: { updated: 'last updated', built: 'built in Prague' },
  },

  es: {
    skip: 'Ir al contenido',
    name: 'Hector Peralta',
    role: 'Ciberseguridad e IA',
    status: 'Abierto a roles en seguridad e IA',
    bio: {
      label: 'Bio',
      short: 'Corta',
      technical: 'Técnica',
      paragraphs: {
        short: [
          ['Estudio el máster en Ciencias de la Computación con especialidad en Inteligencia Artificial en Charles University, en Praga. Antes me gradué con First Class Honours en Computación, con enfoque en ciberseguridad, en TU Prague City.'],
          ['Me interesa donde se cruzan la seguridad y la IA: usar modelos para encontrar la señal real entre miles de eventos, y montar laboratorios para entender cómo se detecta e investiga un ataque.'],
        ],
        technical: [
          [
            'En seguridad he montado laboratorios con Splunk, MISP y LimaCharlie: consultas SPL sobre PCAPs, alertas de autenticación sospechosa, enriquecimiento de indicadores con OSINT e investigación de telemetría de procesos, logs y red. Me formé con las rutas de analista SOC de ',
            { text: 'LetsDefend', href: links.letsdefend },
            ' y ',
            { text: 'TCM Security', href: links.tcm },
            ' y tengo el ',
            { text: 'certificado de ciberseguridad de Google', href: links.google },
            '.',
          ],
          ['Como desarrollador freelance he puesto en producción backends en Django y PostgreSQL con pagos en Stripe, pruebas end to end con Playwright y monitoreo con Checkly y alertas por Telegram. En IA trabajo con Python, XGBoost y SHAP, y en el máster estudio redes neuronales y métodos estadísticos de NLP.'],
        ],
      },
    },
    focus: {
      title: 'Enfoque',
      items: ['Monitoreo de seguridad', 'Threat intelligence', 'SIEM y EDR', 'Seguridad de redes', 'Machine learning', 'Backend y automatización'],
    },
    experience: {
      title: 'Experiencia',
      items: [
        {
          role: 'Desarrollador freelance',
          org: 'Unbox The Love',
          url: 'https://unboxthelove.cz',
          when: 'dic 2025 a may 2026',
          place: 'Praga',
          body: 'Desarrollé y mantuve una plataforma de e-commerce en producción con Django y PostgreSQL, con pagos y webhooks de Stripe. Añadí pruebas end to end del checkout con Playwright, monitoreo con Checkly y heartbeats, alertas por Telegram y tareas programadas para pagos y recordatorios a clientes.',
        },
        {
          role: 'Desarrollador freelance',
          org: 'CONARQ',
          when: 'ene 2025 a dic 2025',
          place: 'Remoto, México',
          body: 'Trabajé con un equipo pequeño en el backend de un ERP en Django REST Framework, diseñando modelos de datos en PostgreSQL y APIs REST para inventario, proveedores, clientes, finanzas y bancos.',
        },
      ],
    },
    projects: {
      title: 'Proyectos',
      groups: { security: 'Laboratorios de seguridad', ai: 'IA y datos', software: 'Software' },
      award: 'premiado',
      source: 'Ver código',
      list: withMeta({
        splunk: { title: 'Laboratorio de monitoreo con Splunk', body: 'Analicé PCAPs con consultas SPL y creé dashboards y alertas para actividad sospechosa de red y de autenticación.' },
        limacharlie: { title: 'Laboratorio SIEM y EDR con LimaCharlie', body: 'Desplegué LimaCharlie en dos máquinas virtuales, simulé actividad maliciosa e investigué la telemetría de procesos, logs y red resultante.' },
        misp: { title: 'Laboratorio de threat intelligence con MISP', body: 'Desplegué MISP, gestioné eventos de threat intelligence y enriquecí indicadores con datos OSINT.' },
        network: { title: 'Diseño de topología de red', body: 'Diseñé y probé una topología de red en Cisco Packet Tracer a partir de requisitos de negocio.' },
        construction: { title: 'Sistema de asignación de recursos para construcción', body: 'Herramienta en Python que predice riesgo financiero con XGBoost, lo explica con SHAP y optimiza la asignación de recursos con PuLP, servida con Streamlit.' },
        markov: { title: 'Modelo de regeneración con cadenas de Markov', body: 'Simulación en Python de procesos de regeneración biológica con cadenas de Markov, con análisis y visualización de datos. Reconocido como uno de los mejores proyectos estudiantiles de Prague City University.' },
        officedb: { title: 'Base de datos de gestión de oficina', body: 'Base de datos relacional diseñada con modelado ER, normalización BCNF y restricciones relacionales, con consultas SQL para reportes operativos.' },
        chatviewer: { title: 'Visor de chats en Java', body: 'Aplicación JavaFX que procesa archivos de chat estructurados, con pruebas unitarias para validación, entradas mal formadas y casos límite.' },
        delivery: { title: 'Java Delivery', body: 'Sistema de gestión de entregas de comida con interfaz interactiva en terminal, construido con patrones de diseño orientados a objetos.' },
      }),
    },
    education: {
      title: 'Formación',
      items: [
        { title: 'MSc Ciencias de la Computación, Inteligencia Artificial', org: 'Charles University', note: 'Statistical Methods in NLP, Neural Networks', when: '2026 a 2028' },
        { title: 'BSc Computación, Ciberseguridad', org: 'TU Prague City', note: 'First Class Honours', when: '2023 a 2026' },
        { title: 'Beca internacional', org: 'TU Prague City', note: 'Otorgada por potencial académico y la recomendación de un profesor', when: '2023' },
      ],
    },
    certifications: {
      title: 'Certificaciones',
      items: [
        { title: 'Cybersecurity Professional Certificate', org: 'Google' },
        { title: 'SOC Analyst', org: 'LetsDefend' },
        { title: 'SOC 101', org: 'TCM Security' },
      ],
    },
    contact: {
      title: 'Contacto',
      intro: 'La forma más rápida de contactarme es por correo.',
      email: 'Correo',
      phone: 'Teléfono',
      copy: 'clic para copiar',
      copied: 'copiado',
      failed: 'no se pudo copiar',
    },
    languages: 'Español (nativo) · Inglés (C1)',
    footer: { updated: 'última actualización', built: 'hecho en Praga' },
  },
};
