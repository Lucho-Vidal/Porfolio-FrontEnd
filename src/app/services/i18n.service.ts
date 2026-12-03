import { Injectable, signal } from '@angular/core';

export type Lang = 'es' | 'en';

const DICTIONARY: Record<Lang, Record<string, string>> = {
  es: {
    'nav.about': 'Sobre mí',
    'nav.experience': 'Trayectoria',
    'nav.skills': 'Skills',
    'nav.projects': 'Proyectos',
    'nav.contact': 'Contacto',
    'hero.available': 'Disponible para proyectos',
    'hero.viewProjects': 'Ver proyectos',
    'hero.downloadCv': 'Descargar CV',
    'hero.contactMe': 'Contactarme',
    'hero.location': 'Ubicación',
    'exp.eyebrow': 'Trayectoria',
    'exp.title': 'Experiencia y Educación',
    'exp.tabExperience': 'Experiencia',
    'exp.tabEducation': 'Educación',
    'exp.present': 'Actualidad',
    'exp.years': 'años',
    'exp.year': 'año',
    'exp.months': 'meses',
    'exp.month': 'mes',
    'skills.eyebrow': 'Stack Técnico',
    'skills.title': 'Habilidades y Herramientas',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend & APIs',
    'skills.db_cloud': 'Datos & Cloud',
    'skills.tools': 'Herramientas',
    'skills.soft': 'Soft Skills',
    'projects.eyebrow': 'Trabajo Destacado',
    'projects.title': 'Proyectos',
    'projects.all': 'Todos',
    'projects.demo': 'Demo en vivo',
    'projects.code': 'Código',
    'projects.featured': 'Destacado',
    'github.eyebrow': 'Código Abierto',
    'github.title': 'Actividad reciente en GitHub',
    'github.viewProfile': 'Ver perfil en GitHub',
    'github.noDesc': 'Sin descripción disponible.',
    'github.updated': 'Actualizado',
    'github.error': 'No se pudieron cargar los repositorios de GitHub en este momento.',
    'contact.eyebrow': 'Contacto',
    'contact.title': 'Hablemos de tu próximo proyecto',
    'contact.subtitle':
      'Si tenés una propuesta laboral, un proyecto freelance o simplemente querés conectar, escribime y te respondo a la brevedad.',
    'contact.name': 'Nombre',
    'contact.namePlaceholder': 'Tu nombre',
    'contact.email': 'Email',
    'contact.emailPlaceholder': 'tu@email.com',
    'contact.subject': 'Asunto',
    'contact.subjectPlaceholder': 'Propuesta / Consulta',
    'contact.message': 'Mensaje',
    'contact.messagePlaceholder': 'Contame brevemente en qué te puedo ayudar...',
    'contact.send': 'Enviar mensaje',
    'contact.sending': 'Enviando...',
    'contact.success': '¡Mensaje enviado! Gracias por escribir, te responderé pronto.',
    'contact.captchaRequired': 'Completá la verificación de seguridad antes de enviar.',
    'contact.cooldown': 'Esperá unos segundos antes de enviar otro mensaje.',
    'footer.rights': 'Todos los derechos reservados.',
  },
  en: {
    'nav.about': 'About',
    'nav.experience': 'Journey',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.available': 'Available for opportunities',
    'hero.viewProjects': 'View projects',
    'hero.downloadCv': 'Download Resume',
    'hero.contactMe': 'Get in touch',
    'hero.location': 'Location',
    'exp.eyebrow': 'Background',
    'exp.title': 'Experience & Education',
    'exp.tabExperience': 'Experience',
    'exp.tabEducation': 'Education',
    'exp.present': 'Present',
    'exp.years': 'yrs',
    'exp.year': 'yr',
    'exp.months': 'mos',
    'exp.month': 'mo',
    'skills.eyebrow': 'Tech Stack',
    'skills.title': 'Skills & Tools',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend & APIs',
    'skills.db_cloud': 'Data & Cloud',
    'skills.tools': 'Tools',
    'skills.soft': 'Soft Skills',
    'projects.eyebrow': 'Selected Work',
    'projects.title': 'Projects',
    'projects.all': 'All',
    'projects.demo': 'Live Demo',
    'projects.code': 'Source',
    'projects.featured': 'Featured',
    'github.eyebrow': 'Open Source',
    'github.title': 'Recent GitHub Activity',
    'github.viewProfile': 'View GitHub profile',
    'github.noDesc': 'No description provided.',
    'github.updated': 'Updated',
    'github.error': 'Could not load GitHub repositories right now.',
    'contact.eyebrow': 'Contact',
    'contact.title': "Let's build something together",
    'contact.subtitle':
      'Whether you have a job opportunity, a freelance project, or just want to connect, feel free to send a message.',
    'contact.name': 'Name',
    'contact.namePlaceholder': 'Your name',
    'contact.email': 'Email',
    'contact.emailPlaceholder': 'you@email.com',
    'contact.subject': 'Subject',
    'contact.subjectPlaceholder': 'Opportunity / Inquiry',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'Tell me a bit about what you have in mind...',
    'contact.send': 'Send message',
    'contact.sending': 'Sending...',
    'contact.success': 'Message sent! Thanks for reaching out, I will get back to you soon.',
    'contact.captchaRequired': 'Please complete the security verification before sending.',
    'contact.cooldown': 'Please wait a moment before sending another message.',
    'footer.rights': 'All rights reserved.',
  },
};

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  readonly lang = signal<Lang>('es');

  constructor() {
    try {
      const saved = localStorage.getItem('lv-lang') as Lang | null;
      if (saved === 'es' || saved === 'en') {
        this.lang.set(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore
    }
  }

  toggle(): void {
    const next: Lang = this.lang() === 'es' ? 'en' : 'es';
    this.lang.set(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('lv-lang', next);
    } catch {
      // ignore
    }
  }

  t(key: string): string {
    return DICTIONARY[this.lang()][key] ?? key;
  }
}
