import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../services/i18n.service';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="border-t border-stone-200/80 py-10 dark:border-zinc-800/80">
      <div
        class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6"
      >
        <div class="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <span class="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
            LV<span class="text-teal-700 dark:text-teal-400">.dev</span>
          </span>
          <span>·</span>
          <span>
            © {{ currentYear }} {{ portfolio.persona().nombre }} {{ portfolio.persona().apellido }}.
            {{ i18n.t('footer.rights') }}
          </span>
        </div>

        <div class="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <span>{{ portfolio.persona().locacion }}</span>
          <a
            routerLink="/admin"
            aria-label="Panel de administración"
            title="Admin"
            class="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-stone-200/60 hover:text-zinc-700 dark:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
          >
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly portfolio = inject(PortfolioService);
  readonly i18n = inject(I18nService);
  readonly currentYear = new Date().getFullYear();
}
