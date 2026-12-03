import { Injectable, inject, signal } from '@angular/core';
import {
  Educacion,
  Experiencia,
  MensajeContacto,
  Persona,
  Proyecto,
  Skill,
} from '../models/portfolio.models';
import {
  FALLBACK_EDUCACION,
  FALLBACK_EXPERIENCIA,
  FALLBACK_PERSONA,
  FALLBACK_PROYECTOS,
  FALLBACK_SKILLS,
} from '../data/fallback-data';
import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  private readonly sb = inject(SupabaseService);

  readonly persona = signal<Persona>(FALLBACK_PERSONA);
  readonly experiencia = signal<Experiencia[]>(FALLBACK_EXPERIENCIA);
  readonly educacion = signal<Educacion[]>(FALLBACK_EDUCACION);
  readonly skills = signal<Skill[]>(FALLBACK_SKILLS);
  readonly proyectos = signal<Proyecto[]>(FALLBACK_PROYECTOS);
  readonly mensajes = signal<MensajeContacto[]>([]);
  readonly loading = signal<boolean>(false);
  readonly usingFallback = signal<boolean>(!this.sb.isConfigured);

  async loadPublicData(): Promise<void> {
    if (!this.sb.client) {
      this.usingFallback.set(true);
      return;
    }

    this.loading.set(true);
    try {
      const [personaRes, expRes, eduRes, skillsRes, proyRes] = await Promise.all([
        this.sb.client.from('persona').select('*').limit(1).maybeSingle(),
        this.sb.client.from('experiencia').select('*').order('orden', { ascending: true }),
        this.sb.client.from('educacion').select('*').order('orden', { ascending: true }),
        this.sb.client.from('skills').select('*').order('orden', { ascending: true }),
        this.sb.client.from('proyectos').select('*').order('orden', { ascending: true }),
      ]);

      if (personaRes.data) this.persona.set(personaRes.data as Persona);
      if (expRes.data && expRes.data.length > 0) this.experiencia.set(expRes.data as Experiencia[]);
      if (eduRes.data && eduRes.data.length > 0) this.educacion.set(eduRes.data as Educacion[]);
      if (skillsRes.data && skillsRes.data.length > 0) this.skills.set(skillsRes.data as Skill[]);
      if (proyRes.data && proyRes.data.length > 0) this.proyectos.set(proyRes.data as Proyecto[]);

      this.usingFallback.set(false);
    } catch (err) {
      console.error('Error loading portfolio data from Supabase:', err);
      this.usingFallback.set(true);
    } finally {
      this.loading.set(false);
    }
  }

  // --- Persona ---
  async savePersona(data: Persona): Promise<{ error: string | null }> {
    if (!this.sb.client) return { error: 'Supabase no está configurado.' };
    const { id, ...payload } = data;
    const query = id
      ? this.sb.client.from('persona').update({ ...payload, updated_at: new Date().toISOString() }).eq('id', id)
      : this.sb.client.from('persona').insert(payload);

    const { error } = await query;
    if (!error) await this.loadPublicData();
    return { error: error?.message ?? null };
  }

  // --- Experiencia ---
  async saveExperiencia(item: Experiencia): Promise<{ error: string | null }> {
    if (!this.sb.client) return { error: 'Supabase no está configurado.' };
    const { id, ...payload } = item;
    const query = id
      ? this.sb.client.from('experiencia').update(payload).eq('id', id)
      : this.sb.client.from('experiencia').insert(payload);
    const { error } = await query;
    if (!error) await this.loadPublicData();
    return { error: error?.message ?? null };
  }

  async deleteExperiencia(id: number): Promise<{ error: string | null }> {
    if (!this.sb.client) return { error: 'Supabase no está configurado.' };
    const { error } = await this.sb.client.from('experiencia').delete().eq('id', id);
    if (!error) this.experiencia.update((list) => list.filter((e) => e.id !== id));
    return { error: error?.message ?? null };
  }

  // --- Educacion ---
  async saveEducacion(item: Educacion): Promise<{ error: string | null }> {
    if (!this.sb.client) return { error: 'Supabase no está configurado.' };
    const { id, ...payload } = item;
    const query = id
      ? this.sb.client.from('educacion').update(payload).eq('id', id)
      : this.sb.client.from('educacion').insert(payload);
    const { error } = await query;
    if (!error) await this.loadPublicData();
    return { error: error?.message ?? null };
  }

  async deleteEducacion(id: number): Promise<{ error: string | null }> {
    if (!this.sb.client) return { error: 'Supabase no está configurado.' };
    const { error } = await this.sb.client.from('educacion').delete().eq('id', id);
    if (!error) this.educacion.update((list) => list.filter((e) => e.id !== id));
    return { error: error?.message ?? null };
  }

  // --- Skills ---
  async saveSkill(item: Skill): Promise<{ error: string | null }> {
    if (!this.sb.client) return { error: 'Supabase no está configurado.' };
    const { id, ...payload } = item;
    const query = id
      ? this.sb.client.from('skills').update(payload).eq('id', id)
      : this.sb.client.from('skills').insert(payload);
    const { error } = await query;
    if (!error) await this.loadPublicData();
    return { error: error?.message ?? null };
  }

  async deleteSkill(id: number): Promise<{ error: string | null }> {
    if (!this.sb.client) return { error: 'Supabase no está configurado.' };
    const { error } = await this.sb.client.from('skills').delete().eq('id', id);
    if (!error) this.skills.update((list) => list.filter((s) => s.id !== id));
    return { error: error?.message ?? null };
  }

  // --- Proyectos ---
  async saveProyecto(item: Proyecto): Promise<{ error: string | null }> {
    if (!this.sb.client) return { error: 'Supabase no está configurado.' };
    const { id, ...payload } = item;
    const query = id
      ? this.sb.client.from('proyectos').update(payload).eq('id', id)
      : this.sb.client.from('proyectos').insert(payload);
    const { error } = await query;
    if (!error) await this.loadPublicData();
    return { error: error?.message ?? null };
  }

  async deleteProyecto(id: number): Promise<{ error: string | null }> {
    if (!this.sb.client) return { error: 'Supabase no está configurado.' };
    const { error } = await this.sb.client.from('proyectos').delete().eq('id', id);
    if (!error) this.proyectos.update((list) => list.filter((p) => p.id !== id));
    return { error: error?.message ?? null };
  }

  // --- Mensajes de Contacto ---
  async sendMessage(
    msg: MensajeContacto,
    turnstileToken?: string,
    honeypot?: string
  ): Promise<{ error: string | null }> {
    if (!this.sb.client) {
      return { error: 'Configurá Supabase en environment.ts para habilitar el envío de mensajes.' };
    }

    // Si hay Turnstile configurado, enviamos siempre vía Edge Function con validación server-side
    if (turnstileToken) {
      const { data, error } = await this.sb.client.functions.invoke('send-contact', {
        body: {
          nombre: msg.nombre,
          email: msg.email,
          asunto: msg.asunto || '',
          mensaje: msg.mensaje,
          website: honeypot || '',
          turnstileToken,
        },
      });

      if (error) {
        const msgText =
          (data as { error?: string } | null)?.error ||
          error.message ||
          'No se pudo enviar el mensaje.';
        return { error: msgText };
      }

      if ((data as { error?: string } | null)?.error) {
        return { error: (data as { error: string }).error };
      }

      return { error: null };
    }

    // Fallback temporal mientras turnstileSiteKey esté vacío
    if (honeypot && honeypot.trim().length > 0) {
      return { error: null };
    }
    const { error } = await this.sb.client.from('mensajes').insert({
      nombre: msg.nombre,
      email: msg.email,
      asunto: msg.asunto || null,
      mensaje: msg.mensaje,
    });
    return { error: error?.message ?? null };
  }

  async loadMensajes(): Promise<void> {
    if (!this.sb.client) return;
    const { data } = await this.sb.client
      .from('mensajes')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) this.mensajes.set(data as MensajeContacto[]);
  }

  async markMensajeLeido(id: number, leido: boolean): Promise<void> {
    if (!this.sb.client) return;
    const { error } = await this.sb.client.from('mensajes').update({ leido }).eq('id', id);
    if (!error) {
      this.mensajes.update((list) => list.map((m) => (m.id === id ? { ...m, leido } : m)));
    }
  }

  async deleteMensaje(id: number): Promise<void> {
    if (!this.sb.client) return;
    const { error } = await this.sb.client.from('mensajes').delete().eq('id', id);
    if (!error) {
      this.mensajes.update((list) => list.filter((m) => m.id !== id));
    }
  }
}
