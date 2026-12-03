import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="mx-auto max-w-5xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- Main editorial copy -->
        <div class="lg:col-span-8">
          <p class="section-eyebrow mb-4">
            {{ i18n.lang() === 'es' ? portfolio.persona().titulo_es : portfolio.persona().titulo_en }}
          </p>

          <h1
            class="font-display text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-zinc-50"
          >
            {{ portfolio.persona().nombre }} {{ portfolio.persona().apellido }}
          </h1>

          <p
            class="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
          >
            {{ i18n.lang() === 'es' ? portfolio.persona().bio_es : portfolio.persona().bio_en }}
          </p>

          <!-- Meta row -->
          <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <span class="inline-flex items-center gap-1.5">
              <svg class="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              {{ portfolio.persona().locacion }}
            </span>

            @if (portfolio.persona().disponible) {
              <span class="inline-flex items-center gap-1.5 text-teal-700 dark:text-teal-400">
                <span class="h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-teal-400"></span>
                {{ i18n.t('hero.available') }}
              </span>
            }
          </div>

          <!-- Action buttons -->
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" class="btn-primary">
              {{ i18n.t('hero.viewProjects') }}
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </a>

            <a href="#contact" class="btn-secondary">
              {{ i18n.t('hero.contactMe') }}
            </a>

            @if (portfolio.persona().cv_url) {
              <a
                [href]="portfolio.persona().cv_url"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary"
              >
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                {{ i18n.t('hero.downloadCv') }}
              </a>
            }
          </div>

          <!-- Social links -->
          <div class="mt-8 flex items-center gap-4">
            @if (portfolio.persona().github_url) {
              <a
                [href]="portfolio.persona().github_url"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                class="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
                GitHub
              </a>
            }
            @if (portfolio.persona().linkedin_url) {
              <a
                [href]="portfolio.persona().linkedin_url"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                class="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                LinkedIn
              </a>
            }
            @if (portfolio.persona().twitter_url) {
              <a
                [href]="portfolio.persona().twitter_url"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                class="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                X
              </a>
            }
          </div>
        </div>

        <!-- Editorial Profile Card / Avatar -->
        <div class="lg:col-span-4">
          <div class="editorial-card overflow-hidden p-6">
            @if (portfolio.persona().avatar_url) {
              <img
                [src]="portfolio.persona().avatar_url"
                [alt]="portfolio.persona().nombre + ' ' + portfolio.persona().apellido"
                class="aspect-square w-full rounded-xl object-cover"
              />
            } @else {
              <!-- Crisp monogram card when no avatar photo is uploaded yet -->
              <div
                class="flex aspect-square w-full flex-col items-center justify-center rounded-xl border border-stone-200/80 bg-stone-100/80 dark:border-zinc-800 dark:bg-zinc-900/90"
              >
                <span class="font-mono text-5xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50">
                  LV<span class="text-teal-700 dark:text-teal-400">.</span>
                </span>
                <span class="mt-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Angular · TypeScript · Supabase
                </span>
              </div>
            }

            <div class="mt-5 grid grid-cols-2 gap-3 border-t border-stone-200/80 pt-5 dark:border-zinc-800">
              <div>
                <p class="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Stack
                </p>
                <p class="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Full Stack
                </p>
              </div>
              <div>
                <p class="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {{ i18n.t('hero.location') }}
                </p>
                <p class="mt-0.5 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Argentina
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly portfolio = inject(PortfolioService);
  readonly i18n = inject(I18nService);
}
