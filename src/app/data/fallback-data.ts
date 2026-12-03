import { Educacion, Experiencia, Persona, Proyecto, Skill } from '../models/portfolio.models';

export const FALLBACK_PERSONA: Persona = {
  id: 1,
  nombre: 'Luciano Daniel',
  apellido: 'Vidal',
  titulo_es: 'Desarrollador Full Stack · Digitalización de Procesos & ISO 9001',
  titulo_en: 'Full Stack Developer · Process Digitalization & ISO 9001',
  bio_es:
    'Más de 11 años de trayectoria en Trenes Argentinos (Puesto de Control Trenes — Línea Roca), combinando operación ferroviaria en tiempo real con el desarrollo de software a medida. Especializado en digitalizar procesos críticos, arquitecturas multipuesto local/nube, automatización administrativa (SAP) y gestión de calidad bajo norma ISO 9001.',
  bio_en:
    'Over 11 years of experience at Trenes Argentinos (Train Control Center — Roca Line), combining real-time rail operations with custom software development. Specialized in digitalizing critical workflows, resilient local/cloud multi-station architectures, administrative automation (SAP), and ISO 9001 quality management.',
  locacion: 'Buenos Aires, Argentina',
  disponible: true,
  avatar_url: '',
  cv_url: '',
  github_url: 'https://github.com/Lucho-Vidal',
  linkedin_url: 'https://www.linkedin.com/in/luciano-vidal-6b50b295/',
  twitter_url: 'https://twitter.com/Vidal277',
  email: '',
};

export const FALLBACK_EXPERIENCIA: Experiencia[] = [
  {
    id: 1,
    puesto: 'Auditor Interno ISO 9001 & Gestión de Personal (PCT — Línea Roca)',
    empresa: 'Trenes Argentinos',
    fecha_inicio: '2025-01-01',
    fecha_fin: null,
    actual: true,
    descripcion_es:
      'Preparación activa y defensa de auditorías internas ISO 9001 en el Puesto de Control Trenes; diseño y dictado de capacitaciones en gestión por procesos y cultura de calidad. Gestión y carga de suplencias en SAP, liquidación operativa de horas extraordinarias y mayor función, y enlace directo del PCT con Administración de Personal, Selección y Capacitación de RRHH.',
    descripcion_en:
      'Active preparation and defense of ISO 9001 internal audits at the Train Control Center; design and delivery of process management and quality training. SAP shift/coverage administration, overtime and acting-role operational payroll consolidation, and direct liaison with HR.',
    tecnologias: ['ISO 9001', 'SAP', 'Gestión por Procesos', 'Digitalización', 'Capacitación'],
    orden: 1,
  },
  {
    id: 2,
    puesto: 'Supervisor de Relevo — Mesa de Elementos Eléctrico (PCT)',
    empresa: 'Trenes Argentinos',
    fecha_inicio: '2019-01-01',
    fecha_fin: '2024-12-31',
    actual: false,
    descripcion_es:
      'Coordinación y asignación de personal de conducción (~200 personas) bajo presión operativa en tiempo real para resguardar la regularidad y puntualidad del servicio ferroviario.',
    descripcion_en:
      'Real-time coordination and scheduling of train operating personnel (~200 staff) under high operational pressure to safeguard service regularity and punctuality.',
    tecnologias: ['Liderazgo', 'Gestión de Equipos', 'Toma de Decisiones', 'Operación en Tiempo Real'],
    orden: 2,
  },
  {
    id: 3,
    puesto: 'Operador — Mesa de Demoras (PCT)',
    empresa: 'Trenes Argentinos',
    fecha_inicio: '2018-01-01',
    fecha_fin: '2019-01-01',
    actual: false,
    descripcion_es:
      'Registro y seguimiento analítico de novedades e incidencias de tráfico en vía, generando trazabilidad operativa para la toma de decisiones.',
    descripcion_en:
      'Analytical logging and tracking of rail traffic incidents and service disruptions, providing operational traceability for decision-making.',
    tecnologias: ['Análisis Operativo', 'Trazabilidad', 'Gestión de Incidencias'],
    orden: 3,
  },
  {
    id: 4,
    puesto: 'Tecnología Operativa — Gerencia de Sistemas',
    empresa: 'Trenes Argentinos',
    fecha_inicio: '2016-01-01',
    fecha_fin: '2018-01-01',
    actual: false,
    descripcion_es:
      'Replicación y parametrización de la operativa del Puesto de Control Trenes en los sistemas corporativos Crossway y SIGOF.',
    descripcion_en:
      'Replication and configuration of Train Control Center operations across corporate systems (Crossway and SIGOF).',
    tecnologias: ['Crossway', 'SIGOF', 'Parametrización de Sistemas'],
    orden: 4,
  },
  {
    id: 5,
    puesto: 'Control de Pasaje',
    empresa: 'Trenes Argentinos',
    fecha_inicio: '2015-05-13',
    fecha_fin: '2016-01-01',
    actual: false,
    descripcion_es:
      'Atención al usuario, control operativo en estaciones y conocimiento directo del servicio en campo.',
    descripcion_en:
      'Passenger assistance, station operational control, and hands-on field knowledge of rail operations.',
    tecnologias: ['Operación en Campo', 'Atención al Usuario'],
    orden: 5,
  },
];

export const FALLBACK_EDUCACION: Educacion[] = [
  {
    id: 1,
    titulo: 'Auditor Interno ISO 9001',
    instituto: 'Certificación en Gestión de Calidad',
    fecha_inicio: '2026-01-01',
    fecha_fin: '2026-03-01',
    actual: false,
    descripcion_es:
      'Formación y certificación como Auditor Interno bajo norma ISO 9001, enfocada en gestión por procesos, trazabilidad, auditorías internas y mejora continua.',
    descripcion_en:
      'Certified ISO 9001 Internal Auditor training focused on process management, traceability, internal audits, and continuous improvement.',
    orden: 1,
  },
  {
    id: 2,
    titulo: 'Capacitador Interno Certificado',
    instituto: 'Formación y RRHH — Trenes Argentinos',
    fecha_inicio: '2024-06-01',
    fecha_fin: '2024-06-30',
    actual: false,
    descripcion_es:
      'Certificación como Capacitador Interno. Diseño y dictado de cursos operativos y técnicos: Sistema CAF, Excel Intermedio y Calidad Operativa.',
    descripcion_en:
      'Certified Internal Trainer. Design and delivery of technical and operational courses: CAF System, Intermediate Excel, and Operational Quality.',
    orden: 2,
  },
  {
    id: 3,
    titulo: 'Bootcamp Frontend Web Development',
    instituto: 'MindHub',
    fecha_inicio: '2023-01-18',
    fecha_fin: '2023-03-30',
    actual: false,
    descripcion_es:
      'Curso intensivo de programación web frontend: HTML5, CSS3, Bootstrap, JavaScript Vanilla (DOM, eventos, asincronismo) y Vue.js.',
    descripcion_en:
      'Intensive frontend web development bootcamp covering HTML5, CSS3, Bootstrap, Vanilla JavaScript (DOM, events, async), and Vue.js.',
    orden: 3,
  },
  {
    id: 4,
    titulo: 'Desarrollador Web Full Stack',
    instituto: 'Argentina Programa',
    fecha_inicio: '2021-10-30',
    fecha_fin: '2022-10-31',
    actual: false,
    descripcion_es:
      'Formación Full Stack orientada al desarrollo de aplicaciones web completas con Angular, TypeScript, APIs REST y bases de datos relacionales.',
    descripcion_en:
      'Full Stack web development program focused on building complete web applications with Angular, TypeScript, REST APIs, and relational databases.',
    orden: 4,
  },
  {
    id: 5,
    titulo: 'Python sin Fronteras',
    instituto: 'Udemy (Hola Mundo)',
    fecha_inicio: '2020-05-20',
    fecha_fin: '2021-04-01',
    actual: false,
    descripcion_es:
      'Curso completo de Python abarcando programación orientada a objetos, bases de datos, interfaces gráficas con Tkinter y desarrollo web con Flask.',
    descripcion_en:
      'Comprehensive Python course covering OOP, databases, desktop UIs with Tkinter, and web development with Flask.',
    orden: 5,
  },
  {
    id: 6,
    titulo: 'Licenciatura en Sistemas (hasta 2º año)',
    instituto: 'Universidad Nacional de Lanús (UNLa)',
    fecha_inicio: '2019-03-20',
    fecha_fin: '2021-12-01',
    actual: false,
    descripcion_es:
      'Estudios universitarios cursados hasta 2º año (programación de bajo nivel, fundamentos en C, POO y Python), complementados con formación continua autodidacta en bases de datos y desarrollo de software.',
    descripcion_en:
      'Computer science coursework completed through 2nd year (low-level programming, C fundamentals, OOP, Python), complemented by ongoing self-taught training in databases and software engineering.',
    orden: 6,
  },
];

export const FALLBACK_SKILLS: Skill[] = [
  { id: 1, nombre: 'Angular 19', categoria: 'frontend', orden: 1 },
  { id: 2, nombre: 'TypeScript', categoria: 'frontend', orden: 2 },
  { id: 3, nombre: 'JavaScript', categoria: 'frontend', orden: 3 },
  { id: 4, nombre: 'HTML5 & CSS3', categoria: 'frontend', orden: 4 },
  { id: 5, nombre: 'Tailwind CSS', categoria: 'frontend', orden: 5 },
  { id: 6, nombre: 'Vue.js', categoria: 'frontend', orden: 6 },
  { id: 7, nombre: 'Python', categoria: 'backend', orden: 1 },
  { id: 8, nombre: 'Flask', categoria: 'backend', orden: 2 },
  { id: 9, nombre: 'Node.js', categoria: 'backend', orden: 3 },
  { id: 10, nombre: 'REST APIs', categoria: 'backend', orden: 4 },
  { id: 11, nombre: 'Arquitectura Local/Nube', categoria: 'backend', orden: 5 },
  { id: 12, nombre: 'Supabase', categoria: 'db_cloud', orden: 1 },
  { id: 13, nombre: 'PostgreSQL', categoria: 'db_cloud', orden: 2 },
  { id: 14, nombre: 'SQLite / MySQL', categoria: 'db_cloud', orden: 3 },
  { id: 15, nombre: 'Firebase Hosting', categoria: 'db_cloud', orden: 4 },
  { id: 16, nombre: 'Git & GitHub Actions', categoria: 'tools', orden: 1 },
  { id: 17, nombre: 'SAP (Gestión de Personal)', categoria: 'tools', orden: 2 },
  { id: 18, nombre: 'Excel Intermedio / Avanzado', categoria: 'tools', orden: 3 },
  { id: 19, nombre: 'Linux / Ubuntu', categoria: 'tools', orden: 4 },
  { id: 20, nombre: 'Auditoría Interna ISO 9001', categoria: 'soft', orden: 1 },
  { id: 21, nombre: 'Digitalización de Procesos', categoria: 'soft', orden: 2 },
  { id: 22, nombre: 'Liderazgo de Equipos', categoria: 'soft', orden: 3 },
  { id: 23, nombre: 'Capacitación Interna', categoria: 'soft', orden: 4 },
];

export const FALLBACK_PROYECTOS: Proyecto[] = [
  {
    id: 1,
    nombre: 'CRONO — Suite Integral de Gestión de Personal PCT',
    fecha: '2025 – 2026',
    descripcion_es:
      'Aplicación integral orientada a centralizar legajos digitales, turnos SAP, licencias anuales, horas extraordinarias, roles y auditoría interna. Diseñada con base de datos local y replicación en nube para operación multipuesto a prueba de contingencias de red.',
    descripcion_en:
      'Comprehensive workforce management suite centralizing digital employee records, SAP shifts, annual leave, overtime, roles, and internal audit trails. Built with a resilient local database plus cloud replication for network-fault-tolerant multi-station operation.',
    tecnologias: ['Arquitectura Local/Nube', 'Bases de Datos', 'SAP', 'Multipuesto', 'Auditoría'],
    destacado: true,
    orden: 1,
  },
  {
    id: 2,
    nombre: 'RENO v2.0.0 — Registro de Novedades del Personal',
    fecha: '2024 – 2026',
    descripcion_es:
      'Ideación, diseño e implementación de un sistema centralizado para el seguimiento y asignación del personal de abordo. La versión 2.0.0 incorpora servicio de ciclo, motor de búsqueda de trenes/turnos y registro automatizado de ordenamiento.',
    descripcion_en:
      'End-to-end design and implementation of a centralized system for tracking and assigning onboard rail staff. Version 2.0.0 introduces cycle scheduling, a train/shift search engine, and automated dispatch logging.',
    tecnologias: ['Digitalización', 'Búsqueda en Tiempo Real', 'Automatización', 'Bases de Datos'],
    destacado: true,
    orden: 2,
  },
  {
    id: 3,
    nombre: 'HOROS — Gestión de Ocupaciones de Vía',
    fecha: '2025 – 2026',
    descripcion_es:
      'Sistema en desarrollo para digitalizar y agilizar el circuito de ocupación de vías en 3 niveles de interacción (Solicitante, Autorizador y Operador PCT), reduciendo fricciones operativas y tiempos muertos.',
    descripcion_en:
      'In-progress workflow platform digitalizing track-occupancy approvals across 3 interaction tiers (Requester, Authorizer, and Control Center Operator), reducing operational friction and downtime.',
    tecnologias: ['Workflow 3 Niveles', 'Control Operativo', 'Full Stack'],
    destacado: false,
    orden: 3,
  },
  {
    id: 4,
    nombre: 'Refactorización SIRENO',
    fecha: '2025 – 2026',
    descripcion_es:
      'Modernización integral del aplicativo histórico de novedades, informes y partes diarios del Puesto de Control Trenes para asegurar compatibilidad, estabilidad y agilidad operativa.',
    descripcion_en:
      'End-to-end modernization of the legacy Train Control Center daily incident reporting and logbook application to guarantee compatibility and operational agility.',
    tecnologias: ['Refactorización', 'Modernización Legacy', 'Reportes Operativos'],
    destacado: false,
    orden: 4,
  },
  {
    id: 5,
    nombre: 'LV.dev Portfolio v2',
    fecha: '2026',
    descripcion_es:
      'Portfolio personal modernizado con Angular 19 Standalone, Tailwind CSS, modo Claro/Oscuro, soporte bilingüe ES/EN, repos de GitHub en vivo y backend serverless en Supabase con Keep-Alive automático.',
    descripcion_en:
      'Modernized personal portfolio built with Angular 19 Standalone, Tailwind CSS, Dark/Light mode, ES/EN i18n, live GitHub integration, and a serverless Supabase backend with automated Keep-Alive.',
    demo_url: 'https://luciano-vidal.web.app/',
    repo_url: 'https://github.com/Lucho-Vidal/Porfolio-FrontEnd',
    tecnologias: ['Angular 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Firebase Hosting'],
    destacado: false,
    orden: 5,
  },
];
