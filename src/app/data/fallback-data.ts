import { Educacion, Experiencia, Persona, Proyecto, Skill } from '../models/portfolio.models';

export const FALLBACK_PERSONA: Persona = {
  id: 1,
  nombre: 'Luciano',
  apellido: 'Vidal',
  titulo_es: 'Desarrollador Web Full Stack',
  titulo_en: 'Full Stack Web Developer',
  bio_es:
    'Desarrollo aplicaciones web modernas, rápidas y responsivas con foco en Angular, TypeScript, Supabase y Python. Combino experiencia técnica con más de 10 años liderando equipos operativos, priorizando claridad, calidad de código y soluciones prácticas.',
  bio_en:
    'I build modern, fast, and responsive web applications focused on Angular, TypeScript, Supabase, and Python. I combine software engineering with over 10 years of team leadership experience, prioritizing clarity, code quality, and practical solutions.',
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
    puesto: 'Supervisor de Personal',
    empresa: 'Trenes Argentinos',
    fecha_inicio: '2015-05-13',
    fecha_fin: null,
    actual: true,
    descripcion_es:
      'Supervisor de personal en el control operativo de Trenes Argentinos, liderando equipos de aproximadamente 200 personas. Gestión de incidencias en tiempo real, coordinación operativa, toma de decisiones bajo presión y trabajo en equipo.',
    descripcion_en:
      'Operations supervisor at Trenes Argentinos leading teams of approximately 200 people. Real-time incident management, operational coordination, decision-making under pressure, and cross-team collaboration.',
    tecnologias: ['Liderazgo', 'Gestión de Equipos', 'Resolución de Problemas'],
    orden: 1,
  },
  {
    id: 2,
    puesto: 'Técnico de Mantenimiento de Computadoras',
    empresa: 'Independiente',
    fecha_inicio: '2009-12-01',
    fecha_fin: null,
    actual: true,
    descripcion_es:
      'Armado, diagnóstico, mantenimiento preventivo y correctivo de hardware, e instalación y configuración de sistemas operativos Windows y Ubuntu Linux.',
    descripcion_en:
      'PC assembly, hardware diagnostics, preventive and corrective maintenance, and Windows / Ubuntu Linux operating system administration.',
    tecnologias: ['Hardware', 'Windows', 'Ubuntu Linux', 'Redes'],
    orden: 2,
  },
];

export const FALLBACK_EDUCACION: Educacion[] = [
  {
    id: 1,
    titulo: 'Bootcamp Frontend Web Development',
    instituto: 'MindHub',
    fecha_inicio: '2023-01-18',
    fecha_fin: '2023-03-30',
    actual: false,
    descripcion_es:
      'Curso intensivo de programación web frontend. Profundización en HTML5, CSS3, Bootstrap, JavaScript Vanilla (DOM, eventos, asincronismo) e introducción a Vue.js para aplicaciones dinámicas.',
    descripcion_en:
      'Intensive frontend web development bootcamp covering HTML5, CSS3, Bootstrap, Vanilla JavaScript (DOM, events, async), and Vue.js for dynamic web applications.',
    orden: 1,
  },
  {
    id: 2,
    titulo: 'Desarrollador Web Full Stack',
    instituto: 'Argentina Programa',
    fecha_inicio: '2021-10-30',
    fecha_fin: '2022-10-31',
    actual: false,
    descripcion_es:
      'Formación Full Stack orientada al desarrollo de aplicaciones web completas con Angular, TypeScript, APIs REST y bases de datos relacionales.',
    descripcion_en:
      'Full Stack web development program focused on building complete web applications with Angular, TypeScript, REST APIs, and relational databases.',
    orden: 2,
  },
  {
    id: 3,
    titulo: 'Python sin Fronteras',
    instituto: 'Udemy (Hola Mundo)',
    fecha_inicio: '2020-05-20',
    fecha_fin: '2021-04-01',
    actual: false,
    descripcion_es:
      'Curso completo de Python abarcando programación orientada a objetos, bases de datos, interfaces gráficas con Tkinter y desarrollo web con Flask.',
    descripcion_en:
      'Comprehensive Python course covering OOP, databases, desktop UIs with Tkinter, and web development with Flask.',
    orden: 3,
  },
  {
    id: 4,
    titulo: 'Licenciatura en Sistemas',
    instituto: 'Universidad',
    fecha_inicio: '2019-03-20',
    fecha_fin: null,
    actual: true,
    descripcion_es:
      'Formación universitaria en ciencias de la computación: programación de bajo nivel (Assembler), fundamentos en C, programación orientada a objetos y desarrollo con Python.',
    descripcion_en:
      'Computer science degree coursework covering low-level programming (Assembler), C fundamentals, object-oriented programming, and Python development.',
    orden: 4,
  },
];

export const FALLBACK_SKILLS: Skill[] = [
  { id: 1, nombre: 'Angular', categoria: 'frontend', orden: 1 },
  { id: 2, nombre: 'TypeScript', categoria: 'frontend', orden: 2 },
  { id: 3, nombre: 'JavaScript', categoria: 'frontend', orden: 3 },
  { id: 4, nombre: 'HTML5 & CSS3', categoria: 'frontend', orden: 4 },
  { id: 5, nombre: 'Tailwind CSS', categoria: 'frontend', orden: 5 },
  { id: 6, nombre: 'Vue.js', categoria: 'frontend', orden: 6 },
  { id: 7, nombre: 'Python', categoria: 'backend', orden: 1 },
  { id: 8, nombre: 'Flask', categoria: 'backend', orden: 2 },
  { id: 9, nombre: 'Node.js', categoria: 'backend', orden: 3 },
  { id: 10, nombre: 'REST APIs', categoria: 'backend', orden: 4 },
  { id: 11, nombre: 'Supabase', categoria: 'db_cloud', orden: 1 },
  { id: 12, nombre: 'PostgreSQL', categoria: 'db_cloud', orden: 2 },
  { id: 13, nombre: 'Firebase Hosting', categoria: 'db_cloud', orden: 3 },
  { id: 14, nombre: 'MySQL / SQLite', categoria: 'db_cloud', orden: 4 },
  { id: 15, nombre: 'Git & GitHub', categoria: 'tools', orden: 1 },
  { id: 16, nombre: 'Linux / Ubuntu', categoria: 'tools', orden: 2 },
  { id: 17, nombre: 'GitHub Actions', categoria: 'tools', orden: 3 },
  { id: 18, nombre: 'Liderazgo de Equipos', categoria: 'soft', orden: 1 },
  { id: 19, nombre: 'Trabajo en Equipo', categoria: 'soft', orden: 2 },
  { id: 20, nombre: 'Toma de Decisiones', categoria: 'soft', orden: 3 },
];

export const FALLBACK_PROYECTOS: Proyecto[] = [
  {
    id: 1,
    nombre: 'LV.dev Portfolio v2',
    fecha: '2026',
    descripcion_es:
      'Portfolio personal modernizado con Angular 19 Standalone, Tailwind CSS, Dark/Light mode, soporte bilingüe ES/EN, integración en vivo con GitHub y backend serverless en Supabase con Keep-Alive automático.',
    descripcion_en:
      'Modernized personal portfolio built with Angular 19 Standalone, Tailwind CSS, Dark/Light mode, ES/EN i18n, live GitHub integration, and a serverless Supabase backend with automated Keep-Alive.',
    demo_url: 'https://luciano-vidal.web.app/',
    repo_url: 'https://github.com/Lucho-Vidal/Porfolio-FrontEnd',
    tecnologias: ['Angular 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Firebase Hosting'],
    destacado: true,
    orden: 1,
  },
];
