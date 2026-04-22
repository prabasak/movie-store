import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16 items-center">
          <div class="flex items-center gap-8">
            <a routerLink="/" class="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-azure-500 bg-clip-text text-transparent">
              MovieStore
            </a>
            <div class="hidden md:flex items-center gap-6">
              <a routerLink="/movies" routerLinkActive="text-indigo-600 dark:text-indigo-400" class="text-slate-600 dark:text-slate-300 hover:text-indigo-500 transition-colors font-medium">Movies</a>
              <a routerLink="/search" routerLinkActive="text-indigo-600 dark:text-indigo-400" class="text-slate-600 dark:text-slate-300 hover:text-indigo-500 transition-colors font-medium">Search</a>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <button 
              (click)="themeService.toggleTheme()"
              class="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative h-10 w-10 overflow-hidden"
              aria-label="Toggle theme"
            >
              @if (!themeService.darkMode()) {
                <!-- Sun Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-amber-500 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.242 17.657l.707.707M6.343 6.343l.707-.707M14.482 12A2.482 2.482 0 1112 9.518 2.482 2.482 0 0114.482 12z" />
                </svg>
              } @else {
                <!-- Moon Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-indigo-400 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              }
            </button>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class NavbarComponent {
  // inject() is the modern way to handle Dependency Injection in Angular
  themeService = inject(ThemeService);
}
