import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="border-t border-stone-200/80 py-16 sm:py-24 dark:border-zinc-800/80">
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p class="section-eyebrow">{{ i18n.t('projects.eyebrow') }}</p>
            <h2 class="section-title mt-2">{{ i18n.t('projects.title') }}</h2>
          </div>

          @if (allTags().length > 1) {
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                (click)="selectedTag.set(null)"
                class="rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors"
                [class]="
                  selectedTag() === null
                    ? 'bg-zinc-900 text-white dark:bg-teal-500 dark:text-zinc-950'
                    : 'border border-stone-200 bg-white text-zinc-600 hover:border-stone-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400'
                "
              >
                {{ i18n.t('projects.all') }}
              </button>
              @for (tag of allTags(); track tag) {
                <button
                  type="button"
                  (click)="selectedTag.set(tag)"
                  class="rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors"
                  [class]="
                    selectedTag() === tag
                      ? 'bg-zinc-900 text-white dark:bg-teal-500 dark:text-zinc-950'
                      : 'border border-stone-200 bg-white text-zinc-600 hover:border-stone-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400'
                  "
                >
                  {{ tag }}
                </button>
              }
            </div>
          }
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-2">
          @for (project of filteredProjects(); track project.id ?? project.nombre) {
            <article class="editorial-card-hover flex flex-col overflow-hidden">
              @if (project.img_url) {
                <div class="aspect-[16/9] w-full overflow-hidden border-b border-stone-200/80 bg-stone-100 dark:border-zinc-800 dark:bg-zinc-900">
                  <img
                    [src]="project.img_url"
                    [alt]="project.nombre"
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              } @else {
                <div
                  class="flex aspect-[16/9] w-full items-center justify-between border-b border-stone-200/80 bg-stone-100/70 px-8 dark:border-zinc-800 dark:bg-zinc-900/80"
                >
                  <div>
                    <span class="font-mono text-xs text-teal-700 dark:text-teal-400">{{ project.fecha }}</span>
                    <p class="mt-1 font-display text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                      {{ project.nombre }}
                    </p>
                  </div>
                  <span class="font-mono text-3xl font-bold text-stone-300 dark:text-zinc-700">&lt;/&gt;</span>
                </div>
              }

              <div class="flex flex-1 flex-col p-6">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <h3 class="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                      {{ project.nombre }}
                    </h3>
                    <span class="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {{ project.fecha }}
                    </span>
                  </div>
                  @if (project.destacado) {
                    <span
                      class="rounded-md border border-teal-700/20 bg-teal-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-800 dark:border-teal-400/20 dark:bg-teal-950/50 dark:text-teal-300"
                    >
                      {{ i18n.t('projects.featured') }}
                    </span>
                  }
                </div>

                <p class="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {{
                    i18n.lang() === 'en' && project.descripcion_en
                      ? project.descripcion_en
                      : project.descripcion_es
                  }}
                </p>

                @if (project.tecnologias.length > 0) {
                  <div class="mt-4 flex flex-wrap gap-1.5">
                    @for (tech of project.tecnologias; track tech) {
                      <span
                        class="rounded-md bg-stone-100 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {{ tech }}
                      </span>
                    }
                  </div>
                }

                <div class="mt-6 flex items-center gap-3 border-t border-stone-200/80 pt-4 dark:border-zinc-800">
                  @if (project.demo_url) {
                    <a
                      [href]="project.demo_url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 transition-colors hover:text-teal-900 dark:text-teal-400 dark:hover:text-teal-300"
                    >
                      {{ i18n.t('projects.demo') }}
                      <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                    </a>
                  }
                  @if (project.repo_url) {
                    <a
                      [href]="project.repo_url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                      </svg>
                      {{ i18n.t('projects.code') }}
                    </a>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  readonly portfolio = inject(PortfolioService);
  readonly i18n = inject(I18nService);
  readonly selectedTag = signal<string | null>(null);

  readonly allTags = computed(() => {
    const tags = new Set<string>();
    for (const p of this.portfolio.proyectos()) {
      for (const t of p.tecnologias) tags.add(t);
    }
    return Array.from(tags).slice(0, 8);
  });

  readonly filteredProjects = computed(() => {
    const tag = this.selectedTag();
    const list = this.portfolio.proyectos();
    if (!tag) return list;
    return list.filter((p) => p.tecnologias.includes(tag));
  });
}
