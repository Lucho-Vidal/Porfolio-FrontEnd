import { Component, OnInit, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';
import { PortfolioService } from '../../services/portfolio.service';
import { ThemeService } from '../../services/theme.service';
import {
  Educacion,
  Experiencia,
  Persona,
  Proyecto,
  Skill,
  SkillCategory,
} from '../../models/portfolio.models';

type AdminTab = 'perfil' | 'experiencia' | 'educacion' | 'skills' | 'proyectos' | 'mensajes';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin.component.html',
})
export class AdminComponent implements OnInit {
  readonly sb = inject(SupabaseService);
  readonly portfolio = inject(PortfolioService);
  readonly theme = inject(ThemeService);

  readonly activeTab = signal<AdminTab>('perfil');
  readonly toast = signal<{ text: string; error: boolean } | null>(null);
  readonly busy = signal(false);

  // Login form
  loginEmail = '';
  loginPassword = '';
  readonly loginError = signal<string | null>(null);

  // Perfil draft
  personaForm: Persona = { ...this.portfolio.persona() };

  // Experiencia draft
  expForm: Experiencia = this.emptyExp();
  expTechInput = '';

  // Educacion draft
  eduForm: Educacion = this.emptyEdu();

  // Skill draft
  skillForm: Skill = this.emptySkill();

  // Proyecto draft
  proyForm: Proyecto = this.emptyProyecto();
  proyTechInput = '';

  readonly unreadCount = computed(
    () => this.portfolio.mensajes().filter((m) => !m.leido).length
  );

  constructor() {
    effect(() => {
      const user = this.sb.currentUser();
      if (user) {
        this.portfolio.loadPublicData().then(() => {
          this.personaForm = { ...this.portfolio.persona() };
        });
        this.portfolio.loadMensajes();
      }
    });
  }

  ngOnInit(): void {
    this.portfolio.loadPublicData().then(() => {
      this.personaForm = { ...this.portfolio.persona() };
    });
  }

  async onLogin(): Promise<void> {
    this.loginError.set(null);
    this.busy.set(true);
    const { error } = await this.sb.signIn(this.loginEmail.trim(), this.loginPassword);
    this.busy.set(false);
    if (error) {
      this.loginError.set(error);
    } else {
      this.loginPassword = '';
    }
  }

  async onLogout(): Promise<void> {
    await this.sb.signOut();
  }

  // --- Perfil & Media Uploads ---
  async onUploadAvatar(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.busy.set(true);
    const { url, error } = await this.sb.uploadMedia('avatars', file);
    this.busy.set(false);
    if (error || !url) {
      this.notify(error ?? 'Error subiendo imagen', true);
    } else {
      this.personaForm.avatar_url = url;
      this.notify('Avatar subido. Guardá los cambios del perfil.', false);
    }
  }

  async onUploadCv(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.busy.set(true);
    const { url, error } = await this.sb.uploadMedia('cv', file);
    this.busy.set(false);
    if (error || !url) {
      this.notify(error ?? 'Error subiendo CV', true);
    } else {
      this.personaForm.cv_url = url;
      this.notify('CV subido. Guardá los cambios del perfil.', false);
    }
  }

  async savePersona(): Promise<void> {
    this.busy.set(true);
    const { error } = await this.portfolio.savePersona(this.personaForm);
    this.busy.set(false);
    this.notify(error ?? 'Perfil actualizado correctamente.', Boolean(error));
  }

  // --- Experiencia ---
  editExp(item: Experiencia): void {
    this.expForm = { ...item };
    this.expTechInput = (item.tecnologias || []).join(', ');
  }

  resetExp(): void {
    this.expForm = this.emptyExp();
    this.expTechInput = '';
  }

  async saveExp(): Promise<void> {
    this.busy.set(true);
    const payload: Experiencia = {
      ...this.expForm,
      fecha_fin: this.expForm.actual ? null : this.expForm.fecha_fin || null,
      tecnologias: this.parseTags(this.expTechInput),
    };
    const { error } = await this.portfolio.saveExperiencia(payload);
    this.busy.set(false);
    if (!error) this.resetExp();
    this.notify(error ?? 'Experiencia guardada.', Boolean(error));
  }

  async deleteExp(id?: number): Promise<void> {
    if (!id) return;
    const { error } = await this.portfolio.deleteExperiencia(id);
    this.notify(error ?? 'Experiencia eliminada.', Boolean(error));
  }

  // --- Educacion ---
  editEdu(item: Educacion): void {
    this.eduForm = { ...item };
  }

  resetEdu(): void {
    this.eduForm = this.emptyEdu();
  }

  async saveEdu(): Promise<void> {
    this.busy.set(true);
    const payload: Educacion = {
      ...this.eduForm,
      fecha_fin: this.eduForm.actual ? null : this.eduForm.fecha_fin || null,
    };
    const { error } = await this.portfolio.saveEducacion(payload);
    this.busy.set(false);
    if (!error) this.resetEdu();
    this.notify(error ?? 'Educación guardada.', Boolean(error));
  }

  async deleteEdu(id?: number): Promise<void> {
    if (!id) return;
    const { error } = await this.portfolio.deleteEducacion(id);
    this.notify(error ?? 'Educación eliminada.', Boolean(error));
  }

  // --- Skills ---
  editSkill(item: Skill): void {
    this.skillForm = { ...item };
  }

  resetSkill(): void {
    this.skillForm = this.emptySkill();
  }

  async saveSkill(): Promise<void> {
    this.busy.set(true);
    const { error } = await this.portfolio.saveSkill(this.skillForm);
    this.busy.set(false);
    if (!error) this.resetSkill();
    this.notify(error ?? 'Skill guardada.', Boolean(error));
  }

  async deleteSkill(id?: number): Promise<void> {
    if (!id) return;
    const { error } = await this.portfolio.deleteSkill(id);
    this.notify(error ?? 'Skill eliminada.', Boolean(error));
  }

  // --- Proyectos ---
  editProyecto(item: Proyecto): void {
    this.proyForm = { ...item };
    this.proyTechInput = (item.tecnologias || []).join(', ');
  }

  resetProyecto(): void {
    this.proyForm = this.emptyProyecto();
    this.proyTechInput = '';
  }

  async onUploadProjectImage(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.busy.set(true);
    const { url, error } = await this.sb.uploadMedia('projects', file);
    this.busy.set(false);
    if (error || !url) {
      this.notify(error ?? 'Error subiendo imagen', true);
    } else {
      this.proyForm.img_url = url;
      this.notify('Imagen subida correctamente.', false);
    }
  }

  async saveProyecto(): Promise<void> {
    this.busy.set(true);
    const payload: Proyecto = {
      ...this.proyForm,
      tecnologias: this.parseTags(this.proyTechInput),
    };
    const { error } = await this.portfolio.saveProyecto(payload);
    this.busy.set(false);
    if (!error) this.resetProyecto();
    this.notify(error ?? 'Proyecto guardado.', Boolean(error));
  }

  async deleteProyecto(id?: number): Promise<void> {
    if (!id) return;
    const { error } = await this.portfolio.deleteProyecto(id);
    this.notify(error ?? 'Proyecto eliminado.', Boolean(error));
  }

  // --- Helpers ---
  private parseTags(raw: string): string[] {
    return raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  private notify(text: string, error: boolean): void {
    this.toast.set({ text, error });
    setTimeout(() => this.toast.set(null), 4000);
  }

  private emptyExp(): Experiencia {
    return {
      puesto: '',
      empresa: '',
      fecha_inicio: '',
      fecha_fin: null,
      actual: false,
      descripcion_es: '',
      descripcion_en: '',
      tecnologias: [],
      orden: this.portfolio.experiencia().length + 1,
    };
  }

  private emptyEdu(): Educacion {
    return {
      titulo: '',
      instituto: '',
      fecha_inicio: '',
      fecha_fin: null,
      actual: false,
      descripcion_es: '',
      descripcion_en: '',
      orden: this.portfolio.educacion().length + 1,
    };
  }

  private emptySkill(): Skill {
    return {
      nombre: '',
      categoria: 'frontend' as SkillCategory,
      orden: this.portfolio.skills().length + 1,
    };
  }

  private emptyProyecto(): Proyecto {
    return {
      nombre: '',
      fecha: new Date().getFullYear().toString(),
      descripcion_es: '',
      descripcion_en: '',
      img_url: '',
      demo_url: '',
      repo_url: '',
      tecnologias: [],
      destacado: false,
      orden: this.portfolio.proyectos().length + 1,
    };
  }
}
