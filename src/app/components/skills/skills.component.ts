import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { I18nService } from '../../services/i18n.service';
import { SkillCategory } from '../../models/portfolio.models';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="border-t border-stone-200/80 py-16 sm:py-24 dark:border-zinc-800/80">
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <p class="section-eyebrow">{{ i18n.t('skills.eyebrow') }}</p>
        <h2 class="section-title mt-2">{{ i18n.t('skills.title') }}</h2>

        <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (group of groupedSkills(); track group.category) {
            <div class="editorial-card p-6">
              <div class="flex items-center justify-between">
                <h3 class="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                  {{ i18n.t('skills.' + group.category) }}
                </h3>
                <span class="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  {{ group.items.length }}
                </span>
              </div>

              <div class="mt-4 flex flex-wrap gap-2">
                @for (skill of group.items; track skill.id ?? skill.nombre) {
                  <span
                    class="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-sm font-medium text-zinc-800 transition-colors hover:border-teal-600/40 hover:text-teal-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-teal-500/40 dark:hover:text-teal-300"
                  >
                    {{ skill.nombre }}
                  </span>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  readonly portfolio = inject(PortfolioService);
  readonly i18n = inject(I18nService);

  private readonly categoryOrder: SkillCategory[] = [
    'frontend',
    'backend',
    'db_cloud',
    'tools',
    'soft',
  ];

  readonly groupedSkills = computed(() => {
    const all = this.portfolio.skills();
    return this.categoryOrder
      .map((category) => ({
        category,
        items: all.filter((s) => s.categoria === category),
      }))
      .filter((g) => g.items.length > 0);
  });
}
