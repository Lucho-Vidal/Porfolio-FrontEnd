import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header
      class="sticky top-0 z-40 border-b border-stone-200/80 bg-canvas-light/85 backdrop-blur-md transition-colors dark:border-zinc-800/80 dark:bg-canvas-dark/85"
    >
      <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <!-- Brand mark -->
        <a
          href="#top"
          class="group inline-flex items-center gap-2 font-mono text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          <span
            class="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 font-mono text-xs font-bold text-white transition-colors group-hover:bg-teal-700 dark:bg-teal-500 dark:text-zinc-950 dark:group-hover:bg-teal-400"
          >
            LV
          </span>
          <span>LV<span class="text-teal-700 dark:text-teal-400">.dev</span></span>
        </a>

        <!-- Desktop Navigation -->
        <nav aria-label="Principal" class="hidden items-center gap-7 md:flex">
          @for (item of navItems; track item.href) {
            <a
              [href]="item.href"
              class="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              {{ i18n.t(item.labelKey) }}
            </a>
          }
        </nav>

        <!-- Controls: Language + Theme + Mobile Menu -->
        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="i18n.toggle()"
            [attr.aria-label]="i18n.lang() === 'es' ? 'Switch to English' : 'Cambiar a Español'"
            class="inline-flex h-9 items-center justify-center rounded-lg border border-stone-200 bg-white px-2.5 font-mono text-xs font-semibold text-zinc-700 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            {{ i18n.lang() === 'es' ? 'EN' : 'ES' }}
          </button>

          <button
            type="button"
            (click)="theme.toggle()"
            [attr.aria-label]="theme.isDark() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-zinc-700 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            @if (theme.isDark()) {
              <!-- Sun icon -->
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
              </svg>
            } @else {
              <!-- Moon icon -->
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            }
          </button>

          <button
            type="button"
            (click)="mobileOpen.set(!mobileOpen())"
            aria-label="Abrir menú"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-zinc-700 transition-colors hover:bg-stone-50 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            @if (mobileOpen()) {
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            } @else {
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            }
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      @if (mobileOpen()) {
        <nav
          aria-label="Menú móvil"
          class="border-t border-stone-200 bg-canvas-light px-4 py-4 md:hidden dark:border-zinc-800 dark:bg-canvas-dark"
        >
          <div class="flex flex-col gap-1">
            @for (item of navItems; track item.href) {
              <a
                [href]="item.href"
                (click)="mobileOpen.set(false)"
                class="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-stone-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {{ i18n.t(item.labelKey) }}
              </a>
            }
          </div>
        </nav>
      }
    </header>
  `,
})
export class NavbarComponent {
  readonly theme = inject(ThemeService);
  readonly i18n = inject(I18nService);
  readonly mobileOpen = signal(false);

  readonly navItems = [
    { href: '#about', labelKey: 'nav.about' },
    { href: '#experience', labelKey: 'nav.experience' },
    { href: '#skills', labelKey: 'nav.skills' },
    { href: '#projects', labelKey: 'nav.projects' },
    { href: '#contact', labelKey: 'nav.contact' },
  ];
}
