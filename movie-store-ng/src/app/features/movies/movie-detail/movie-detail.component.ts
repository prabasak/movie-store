import { Component, input, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../../core/services/movie.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (movie(); as m) {
      <div class="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
        <button 
          routerLink="/movies" 
          class="mb-8 flex items-center gap-2 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Listing
        </button>

        <div class="grid md:grid-cols-3 gap-12">
          <!-- Poster -->
          <div class="md:col-span-1">
            <div class="rounded-3xl shadow-2xl overflow-hidden border-4 border-white dark:border-slate-800 rotate-2 hover:rotate-0 transition-transform duration-500">
              <img [src]="m.poster_url" [alt]="m.movie_title" class="w-full object-cover aspect-[2/3]" />
            </div>
          </div>

          <!-- Info -->
          <div class="md:col-span-2 space-y-6">
            <div>
              <div class="flex items-center gap-3 mb-2">
                @for (genre of m.genres.split('|'); track genre) {
                  <span class="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-bold uppercase tracking-widest">
                    {{ genre }}
                  </span>
                }
              </div>
              <h1 class="text-5xl font-black text-slate-800 dark:text-slate-100 mb-4">{{ m.movie_title }}</h1>
              
              <div class="flex items-center gap-6 text-slate-600 dark:text-slate-400">
                <div class="flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span class="font-bold text-slate-800 dark:text-slate-100">{{ m.rating }}</span>
                  <span class="text-sm">/ 10</span>
                </div>
                <span>{{ m.title_year }}</span>
                <span>{{ m.language }}</span>
              </div>
            </div>

            <div class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
              <h3 class="text-lg font-bold mb-2 text-slate-800 dark:text-slate-100">Overview</h3>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed text-lg italic">
                "{{ m.description }}"
              </p>
            </div>

            <div class="grid grid-cols-2 gap-8">
              <div>
                <h4 class="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Director</h4>
                <p class="text-lg font-medium text-slate-800 dark:text-slate-100">{{ m.director_name }}</p>
              </div>
              <div>
                <h4 class="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Country</h4>
                <p class="text-lg font-medium text-slate-800 dark:text-slate-100">{{ m.country }}</p>
              </div>
            </div>

            <a 
              [href]="m.movie_imdb_link" 
              target="_blank"
              class="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-lg hover:shadow-indigo-500/25 active:scale-95"
            >
              View on IMDb
            </a>
          </div>
        </div>
      </div>
    } @else {
      <div class="text-center py-20">
        <h2 class="text-2xl font-bold text-slate-400">Movie not found</h2>
        <button routerLink="/movies" class="mt-4 text-indigo-500 font-medium">Return to discovery</button>
      </div>
    }
  `
})
export class MovieDetailComponent {
  // MODERN: Route params as inputs!
  // Requires 'withComponentInputBinding()' in app.config.ts router setup.
  title = input<string>();

  movieService = inject(MovieService);

  // Computed signal to find the movie whenever the 'title' input changes.
  movie = computed(() => {
    const t = this.title();
    return t ? this.movieService.getMovieByTitle(t) : undefined;
  });
}
