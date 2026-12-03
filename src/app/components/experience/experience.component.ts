import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="border-t border-stone-200/80 py-16 sm:py-24 dark:border-zinc-800/80">
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p class="section-eyebrow">{{ i18n.t('exp.eyebrow') }}</p>
            <h2 class="section-title mt-2">{{ i18n.t('exp.title') }}</h2>
          </div>

          <!-- Clean Segmented Tab Switcher -->
          <div
            class="inline-flex self-start rounded-xl border border-stone-200 bg-stone-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900/90"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeTab() === 'experience'"
              (click)="activeTab.set('experience')"
              class="rounded-lg px-4 py-2 text-sm font-medium transition-all"
              [class]="
                activeTab() === 'experience'
                  ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              "
            >
              {{ i18n.t('exp.tabExperience') }}
            </button>
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeTab() === 'education'"
              (click)="activeTab.set('education')"
              class="rounded-lg px-4 py-2 text-sm font-medium transition-all"
              [class]="
                activeTab() === 'education'
                  ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              "
            >
              {{ i18n.t('exp.tabEducation') }}
            </button>
          </div>
        </div>

        <!-- Timeline Content -->
        <div class="mt-10">
          @if (activeTab() === 'experience') {
            <ol class="relative space-y-6 border-l border-stone-300 pl-6 sm:pl-8 dark:border-zinc-800">
              @for (item of portfolio.experiencia(); track item.id ?? item.puesto) {
                <li class="relative">
                  <span
                    class="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border-2 border-teal-700 bg-canvas-light sm:-left-[39px] dark:border-teal-400 dark:bg-canvas-dark"
                  ></span>

                  <article class="editorial-card-hover p-6">
                    <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h3 class="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                          {{ item.puesto }}
                        </h3>
                        <p class="mt-0.5 text-sm font-medium text-teal-700 dark:text-teal-400">
                          {{ item.empresa }}
                        </p>
                      </div>
                      <div class="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400 sm:text-right">
                        <p>{{ formatDateRange(item.fecha_inicio, item.fecha_fin, item.actual) }}</p>
                        <p class="mt-0.5 text-zinc-400 dark:text-zinc-500">
                          {{ formatDuration(item.fecha_inicio, item.fecha_fin, item.actual) }}
                        </p>
                      </div>
                    </div>

                    <p class="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {{
                        i18n.lang() === 'en' && item.descripcion_en
                          ? item.descripcion_en
                          : item.descripcion_es
                      }}
                    </p>

                    @if (item.tecnologias.length > 0) {
                      <div class="mt-4 flex flex-wrap gap-2">
                        @for (tag of item.tecnologias; track tag) {
                          <span
                            class="rounded-md bg-stone-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-300"
                          >
                            {{ tag }}
                          </span>
                        }
                      </div>
                    }
                  </article>
                </li>
              }
            </ol>
          } @else {
            <ol class="relative space-y-6 border-l border-stone-300 pl-6 sm:pl-8 dark:border-zinc-800">
              @for (item of portfolio.educacion(); track item.id ?? item.titulo) {
                <li class="relative">
                  <span
                    class="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border-2 border-teal-700 bg-canvas-light sm:-left-[39px] dark:border-teal-400 dark:bg-canvas-dark"
                  ></span>

                  <article class="editorial-card-hover p-6">
                    <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h3 class="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                          {{ item.titulo }}
                        </h3>
                        <p class="mt-0.5 text-sm font-medium text-teal-700 dark:text-teal-400">
                          {{ item.instituto }}
                        </p>
                      </div>
                      <div class="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400 sm:text-right">
                        <p>{{ formatDateRange(item.fecha_inicio, item.fecha_fin, item.actual) }}</p>
                      </div>
                    </div>

                    <p class="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {{
                        i18n.lang() === 'en' && item.descripcion_en
                          ? item.descripcion_en
                          : item.descripcion_es
                      }}
                    </p>
                  </article>
                </li>
              }
            </ol>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  readonly portfolio = inject(PortfolioService);
  readonly i18n = inject(I18nService);
  readonly activeTab = signal<'experience' | 'education'>('experience');

  formatDateRange(start: string, end?: string | null, isCurrent?: boolean): string {
    const locale = this.i18n.lang() === 'es' ? 'es-AR' : 'en-US';
    const startDate = this.parseDate(start);
    const startLabel = startDate
      ? startDate.toLocaleDateString(locale, { month: 'short', year: 'numeric' })
      : start;

    if (isCurrent || !end) {
      return `${startLabel} — ${this.i18n.t('exp.present')}`;
    }

    const endDate = this.parseDate(end);
    const endLabel = endDate
      ? endDate.toLocaleDateString(locale, { month: 'short', year: 'numeric' })
      : end;

    return `${startLabel} — ${endLabel}`;
  }

  formatDuration(start: string, end?: string | null, isCurrent?: boolean): string {
    const startDate = this.parseDate(start);
    if (!startDate) return '';
    const endDate = isCurrent || !end ? new Date() : this.parseDate(end);
    if (!endDate) return '';

    const totalMonths = Math.max(
      1,
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
        (endDate.getMonth() - startDate.getMonth())
    );
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    const parts: string[] = [];
    if (years > 0) {
      parts.push(`${years} ${this.i18n.t(years === 1 ? 'exp.year' : 'exp.years')}`);
    }
    if (months > 0 && years < 3) {
      parts.push(`${months} ${this.i18n.t(months === 1 ? 'exp.month' : 'exp.months')}`);
    }
    return parts.join(' ');
  }

  private parseDate(value?: string | null): Date | null {
    if (!value) return null;
    const d = new Date(value + (value.length === 10 ? 'T00:00:00' : ''));
    return isNaN(d.getTime()) ? null : d;
  }
}
