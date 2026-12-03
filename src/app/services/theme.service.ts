import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  readonly isDark = signal<boolean>(false);

  constructor() {
    const htmlHasDark = document.documentElement.classList.contains('dark');
    this.isDark.set(htmlHasDark);
  }

  toggle(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('lv-theme', next ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }
}
