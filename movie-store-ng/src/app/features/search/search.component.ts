import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../core/services/movie.service';
import { MovieCardComponent } from '../movies/movie-card/movie-card.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, MovieCardComponent, FormsModule],
  template: `
    <div class="space-y-12">
      <header class="text-center max-w-2xl mx-auto space-y-4">
        <h1 class="text-5xl font-black text-slate-800 dark:text-slate-100">
          Search the <span class="text-indigo-600 dark:text-indigo-400">Database</span>
        </h1>
        <p class="text-slate-500 dark:text-slate-400 text-lg">
          Find your favorite movies, directors, or genres instantly.
        </p>
      </header>

      <!-- Search Bar -->
      <div class="max-w-3xl mx-auto sticky top-20 z-40">
        <div class="relative group">
          <div class="absolute inset-0 bg-indigo-500/20 blur-2xl group-focus-within:bg-indigo-500/40 transition-all rounded-full"></div>
          <div class="relative flex items-center bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-3xl p-2 px-6 shadow-xl focus-within:border-indigo-500 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              #searchInput
              type="text"
              [ngModel]="movieService.searchQuery()"
              (ngModelChange)="movieService.updateSearch($event)"
              placeholder="Search by title, director or genre..."
              class="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-lg text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
            />
            @if (movieService.searchQuery()) {
              <button 
                (click)="movieService.updateSearch('')"
                class="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
                aria-label="Clear search"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            }
          </div>
        </div>
      </div>

      <!-- Results -->
      <div class="space-y-6">
        <h2 class="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          Search Results 
          <span class="text-sm font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg">
            {{ movieService.filteredMovies().length }}
          </span>
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          @for (movie of movieService.filteredMovies(); track movie.movie_title) {
            <app-movie-card [movie]="movie" class="animate-in fade-in zoom-in-95 duration-500"></app-movie-card>
          } @empty {
            @if (movieService.searchQuery()) {
              <div class="col-span-full py-20 text-center space-y-4">
                <div class="text-6xl">🔍</div>
                <h3 class="text-xl font-bold text-slate-400">No matches found for "{{ movieService.searchQuery() }}"</h3>
                <p class="text-slate-500">Try checking for typos or searching for a different term.</p>
              </div>
            } @else {
              <div class="col-span-full py-20 text-center space-y-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                <h3 class="text-xl font-bold text-slate-400">Start typing to see results</h3>
              </div>
            }
          }
        </div>
      </div>
    </div>
  `
})
export class SearchComponent {
  movieService = inject(MovieService);
}
