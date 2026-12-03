import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';
import { I18nService } from '../../services/i18n.service';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-github-repos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="border-t border-stone-200/80 py-16 sm:py-24 dark:border-zinc-800/80">
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="section-eyebrow">{{ i18n.t('github.eyebrow') }}</p>
            <h2 class="section-title mt-2">{{ i18n.t('github.title') }}</h2>
          </div>

          <a
            [href]="portfolio.persona().github_url || 'https://github.com/Lucho-Vidal'"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-teal-700 transition-colors hover:text-teal-900 dark:text-teal-400 dark:hover:text-teal-300"
          >
            {{ i18n.t('github.viewProfile') }}
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        </div>

        @if (github.loading()) {
          <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            @for (n of [1, 2, 3, 4, 5, 6]; track n) {
              <div class="editorial-card h-36 animate-pulse p-5">
                <div class="h-4 w-1/2 rounded bg-stone-200 dark:bg-zinc-800"></div>
                <div class="mt-3 h-3 w-full rounded bg-stone-200 dark:bg-zinc-800"></div>
                <div class="mt-2 h-3 w-2/3 rounded bg-stone-200 dark:bg-zinc-800"></div>
              </div>
            }
          </div>
        } @else if (github.error()) {
          <p class="mt-8 text-sm text-zinc-500 dark:text-zinc-400">
            {{ i18n.t('github.error') }}
          </p>
        } @else {
          <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            @for (repo of github.repos(); track repo.id) {
              <a
                [href]="repo.html_url"
                target="_blank"
                rel="noopener noreferrer"
                class="editorial-card-hover group flex flex-col justify-between p-5"
              >
                <div>
                  <div class="flex items-start justify-between gap-2">
                    <h3
                      class="truncate font-mono text-sm font-semibold text-zinc-900 transition-colors group-hover:text-teal-700 dark:text-zinc-100 dark:group-hover:text-teal-400"
                    >
                      {{ repo.name }}
                    </h3>
                    <svg
                      class="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700 dark:group-hover:text-teal-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </div>

                  <p class="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {{ repo.description || i18n.t('github.noDesc') }}
                  </p>
                </div>

                <div class="mt-4 flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <div class="flex items-center gap-3">
                    @if (repo.language) {
                      <span class="inline-flex items-center gap-1.5">
                        <span
                          class="h-2 w-2 rounded-full"
                          [style.backgroundColor]="getLanguageColor(repo.language)"
                        ></span>
                        {{ repo.language }}
                      </span>
                    }
                    @if (repo.stargazers_count > 0) {
                      <span class="inline-flex items-center gap-1">
                        ★ {{ repo.stargazers_count }}
                      </span>
                    }
                  </div>
                  <span>{{ formatUpdated(repo.updated_at) }}</span>
                </div>
              </a>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class GithubReposComponent implements OnInit {
  readonly github = inject(GithubService);
  readonly portfolio = inject(PortfolioService);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.github.loadRepos();
  }

  formatUpdated(iso: string): string {
    const locale = this.i18n.lang() === 'es' ? 'es-AR' : 'en-US';
    return new Date(iso).toLocaleDateString(locale, { month: 'short', year: 'numeric' });
  }

  getLanguageColor(lang: string): string {
    const colors: Record<string, string> = {
      TypeScript: '#3178C6',
      JavaScript: '#F1E05A',
      Python: '#3572A5',
      HTML: '#E34C26',
      CSS: '#563D7C',
      Vue: '#41B883',
      Java: '#B07219',
      SCSS: '#C6538C',
    };
    return colors[lang] ?? '#0D9488';
  }
}
