export interface Persona {
  id?: number;
  nombre: string;
  apellido: string;
  titulo_es: string;
  titulo_en: string;
  bio_es: string;
  bio_en: string;
  locacion: string;
  disponible: boolean;
  avatar_url?: string | null;
  cv_url?: string | null;
  github_url?: string | null;
  linkedin_url?: string | null;
  twitter_url?: string | null;
  email?: string | null;
}

export interface Experiencia {
  id?: number;
  puesto: string;
  empresa: string;
  logo_url?: string | null;
  fecha_inicio: string;
  fecha_fin?: string | null;
  actual: boolean;
  descripcion_es: string;
  descripcion_en?: string | null;
  tecnologias: string[];
  orden: number;
}

export interface Educacion {
  id?: number;
  titulo: string;
  instituto: string;
  logo_url?: string | null;
  fecha_inicio: string;
  fecha_fin?: string | null;
  actual: boolean;
  descripcion_es: string;
  descripcion_en?: string | null;
  orden: number;
}

export type SkillCategory = 'frontend' | 'backend' | 'db_cloud' | 'tools' | 'soft';

export interface Skill {
  id?: number;
  nombre: string;
  categoria: SkillCategory;
  nivel?: string | null;
  orden: number;
}

export interface Proyecto {
  id?: number;
  nombre: string;
  fecha: string;
  descripcion_es: string;
  descripcion_en?: string | null;
  img_url?: string | null;
  demo_url?: string | null;
  repo_url?: string | null;
  tecnologias: string[];
  destacado: boolean;
  orden: number;
}

export interface MensajeContacto {
  id?: number;
  nombre: string;
  email: string;
  asunto?: string | null;
  mensaje: string;
  leido?: boolean;
  created_at?: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  topics?: string[];
}
