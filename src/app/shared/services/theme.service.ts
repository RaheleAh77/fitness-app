import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'fitness-theme';
  private readonly themeSubject = new BehaviorSubject<Theme>('light');

  readonly theme$ = this.themeSubject.asObservable();

  constructor(@Inject(DOCUMENT) private readonly document: Document) {}

  /** Restores and applies the saved preference when the app shell starts. */
  initialize(): void {
    this.setTheme(this.readStoredTheme(), false);
  }

  toggleTheme(): void {
    this.setTheme(this.themeSubject.value === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: Theme, persist = true): void {
    this.document.documentElement.dataset['theme'] = theme;
    this.themeSubject.next(theme);

    if (persist) {
      this.writeStoredTheme(theme);
    }
  }

  private readStoredTheme(): Theme {
    try {
      return this.document.defaultView?.localStorage?.getItem(this.storageKey) === 'dark'
        ? 'dark'
        : 'light';
    } catch {
      return 'light';
    }
  }

  private writeStoredTheme(theme: Theme): void {
    try {
      this.document.defaultView?.localStorage?.setItem(this.storageKey, theme);
    } catch {
      // The theme still works when browser storage is unavailable.
    }
  }
}
