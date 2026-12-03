import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio.service';
import { I18nService } from '../../services/i18n.service';
import { ThemeService } from '../../services/theme.service';
import { environment } from '../../../environments/environment';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: 'light' | 'dark' | 'auto';
      callback: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contact" class="border-t border-stone-200/80 py-16 sm:py-24 dark:border-zinc-800/80">
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div class="grid gap-12 lg:grid-cols-12">
          <!-- Left column -->
          <div class="lg:col-span-5">
            <p class="section-eyebrow">{{ i18n.t('contact.eyebrow') }}</p>
            <h2 class="section-title mt-2">{{ i18n.t('contact.title') }}</h2>
            <p class="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {{ i18n.t('contact.subtitle') }}
            </p>

            <div class="mt-8 space-y-3 font-mono text-xs text-zinc-600 dark:text-zinc-400">
              @if (portfolio.persona().email) {
                <a
                  [href]="'mailto:' + portfolio.persona().email"
                  class="flex items-center gap-2.5 transition-colors hover:text-teal-700 dark:hover:text-teal-400"
                >
                  <span class="text-teal-700 dark:text-teal-400">&#64;</span>
                  {{ portfolio.persona().email }}
                </a>
              }
              <p class="flex items-center gap-2.5">
                <span class="text-teal-700 dark:text-teal-400">#</span>
                {{ portfolio.persona().locacion }}
              </p>
            </div>
          </div>

          <!-- Right column: Contact form -->
          <div class="lg:col-span-7">
            <form (ngSubmit)="onSubmit()" class="editorial-card space-y-4 p-6 sm:p-8">
              <!-- Honeypot field (hidden from humans, traps basic bots) -->
              <div class="hidden" aria-hidden="true">
                <label for="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabindex="-1"
                  autocomplete="off"
                  [(ngModel)]="website"
                />
              </div>

              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label for="contact-name" class="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {{ i18n.t('contact.name') }} *
                  </label>
                  <input
                    id="contact-name"
                    name="nombre"
                    type="text"
                    required
                    minlength="2"
                    maxlength="120"
                    [(ngModel)]="nombre"
                    [placeholder]="i18n.t('contact.namePlaceholder')"
                    class="input-field"
                  />
                </div>
                <div>
                  <label for="contact-email" class="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {{ i18n.t('contact.email') }} *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxlength="160"
                    [(ngModel)]="email"
                    [placeholder]="i18n.t('contact.emailPlaceholder')"
                    class="input-field"
                  />
                </div>
              </div>

              <div>
                <label for="contact-subject" class="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {{ i18n.t('contact.subject') }}
                </label>
                <input
                  id="contact-subject"
                  name="asunto"
                  type="text"
                  maxlength="200"
                  [(ngModel)]="asunto"
                  [placeholder]="i18n.t('contact.subjectPlaceholder')"
                  class="input-field"
                />
              </div>

              <div>
                <label for="contact-message" class="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {{ i18n.t('contact.message') }} *
                </label>
                <textarea
                  id="contact-message"
                  name="mensaje"
                  rows="4"
                  required
                  minlength="10"
                  maxlength="2000"
                  [(ngModel)]="mensaje"
                  [placeholder]="i18n.t('contact.messagePlaceholder')"
                  class="input-field resize-none"
                ></textarea>
              </div>

              <!-- Cloudflare Turnstile Widget -->
              @if (turnstileEnabled) {
                <div #turnstileContainer class="pt-1"></div>
              }

              @if (statusMessage()) {
                <p
                  class="rounded-xl px-4 py-3 text-xs font-medium"
                  [class]="
                    isError()
                      ? 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                      : 'bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300'
                  "
                >
                  {{ statusMessage() }}
                </p>
              }

              <button
                type="submit"
                [disabled]="
                  sending() ||
                  !nombre.trim() ||
                  !email.trim() ||
                  mensaje.trim().length < 10 ||
                  (turnstileEnabled && !turnstileToken())
                "
                class="btn-primary w-full sm:w-auto"
              >
                {{ sending() ? i18n.t('contact.sending') : i18n.t('contact.send') }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent implements AfterViewInit, OnDestroy {
  readonly portfolio = inject(PortfolioService);
  readonly i18n = inject(I18nService);
  private readonly theme = inject(ThemeService);

  @ViewChild('turnstileContainer') turnstileContainer?: ElementRef<HTMLDivElement>;

  readonly turnstileSiteKey = (environment.turnstileSiteKey || '').trim();
  readonly turnstileEnabled = Boolean(this.turnstileSiteKey);

  nombre = '';
  email = '';
  asunto = '';
  mensaje = '';
  website = ''; // Honeypot

  readonly sending = signal(false);
  readonly statusMessage = signal<string | null>(null);
  readonly isError = signal(false);
  readonly turnstileToken = signal<string | null>(null);

  private widgetId: string | null = null;
  private lastSentAt = 0;

  ngAfterViewInit(): void {
    if (this.turnstileEnabled) {
      this.loadTurnstileScript().then(() => this.renderWidget());
    }
  }

  ngOnDestroy(): void {
    if (this.widgetId && window.turnstile) {
      try {
        window.turnstile.remove(this.widgetId);
      } catch {
        // ignore cleanup error
      }
    }
  }

  private loadTurnstileScript(): Promise<void> {
    if (window.turnstile) return Promise.resolve();

    const existing = document.getElementById('cf-turnstile-script') as HTMLScriptElement | null;
    if (existing) {
      return new Promise((resolve) => {
        if (window.turnstile) resolve();
        else existing.addEventListener('load', () => resolve(), { once: true });
      });
    }

    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.id = 'cf-turnstile-script';
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      document.head.appendChild(script);
    });
  }

  private renderWidget(): void {
    if (!window.turnstile || !this.turnstileContainer?.nativeElement) return;
    this.widgetId = window.turnstile.render(this.turnstileContainer.nativeElement, {
      sitekey: this.turnstileSiteKey,
      theme: this.theme.isDark() ? 'dark' : 'light',
      callback: (token: string) => this.turnstileToken.set(token),
      'expired-callback': () => this.turnstileToken.set(null),
      'error-callback': () => this.turnstileToken.set(null),
    });
  }

  async onSubmit(): Promise<void> {
    if (!this.nombre.trim() || !this.email.trim() || this.mensaje.trim().length < 10) return;

    const now = Date.now();
    if (now - this.lastSentAt < 60_000) {
      this.isError.set(true);
      this.statusMessage.set(this.i18n.t('contact.cooldown'));
      return;
    }

    if (this.turnstileEnabled && !this.turnstileToken()) {
      this.isError.set(true);
      this.statusMessage.set(this.i18n.t('contact.captchaRequired'));
      return;
    }

    this.sending.set(true);
    this.statusMessage.set(null);
    this.isError.set(false);

    const { error } = await this.portfolio.sendMessage(
      {
        nombre: this.nombre.trim(),
        email: this.email.trim(),
        asunto: this.asunto.trim(),
        mensaje: this.mensaje.trim(),
      },
      this.turnstileToken() ?? undefined,
      this.website
    );

    this.sending.set(false);

    if (this.widgetId && window.turnstile) {
      window.turnstile.reset(this.widgetId);
      this.turnstileToken.set(null);
    }

    if (error) {
      this.isError.set(true);
      this.statusMessage.set(error);
    } else {
      this.lastSentAt = Date.now();
      this.isError.set(false);
      this.statusMessage.set(this.i18n.t('contact.success'));
      this.nombre = '';
      this.email = '';
      this.asunto = '';
      this.mensaje = '';
      this.website = '';
    }
  }
}
