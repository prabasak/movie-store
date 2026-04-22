import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // We use a Writable Signal to manage the theme state.
  // This is reactive by nature and can be read anywhere in the app.
  darkMode = signal<boolean>(
    localStorage.getItem('theme') === 'dark' || 
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );

  constructor() {
    // An 'effect' runs whenever the signals it reads change.
    // This is perfect for side-effects like updating the DOM or LocalStorage.
    effect(() => {
      const isDark = this.darkMode();
      if (isDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    });
  }

  toggleTheme() {
    // .update() allows us to set a new value based on the previous one.
    this.darkMode.update(dark => !dark);
  }
}
