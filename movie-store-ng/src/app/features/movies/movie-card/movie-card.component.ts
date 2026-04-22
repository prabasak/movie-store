import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../../core/models/movie.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div 
      class="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-slate-100 dark:border-slate-700"
      [routerLink]="['/movie', movie().movie_title]"
    >
      <!-- Poster Overlay -->
      <div class="aspect-[2/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-700 relative">
        <img 
          [src]="movie().poster_url" 
          [alt]="movie().movie_title"
          class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span class="text-white font-medium flex items-center gap-1">
            View Details 
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor font-bold">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>

      <!-- Content -->
      <div class="p-4">
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {{ movie().movie_title }}
          </h3>
          <span class="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 px-2 py-0.5 rounded text-xs font-bold">
            {{ movie().rating }}
          </span>
        </div>
        
        <p class="text-slate-500 dark:text-slate-400 text-sm mb-3">
          {{ movie().director_name }} • {{ movie().title_year }}
        </p>

        <div class="flex flex-wrap gap-1">
          @for (genre of genres(); track genre) {
            <span class="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full text-[10px] font-medium uppercase tracking-wider">
              {{ genre }}
            </span>
          }
        </div>
      </div>
    </div>
  `
})
export class MovieCardComponent {
  // MODERN: input() signals are the new way to handle component inputs
  movie = input.required<Movie>();

  // Use a getter or a signal to split genres
  genres = () => this.movie().genres.split('|');
}
