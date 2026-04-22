import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../core/services/movie.service';
import { MovieCardComponent } from './movie-card/movie-card.component';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  template: `
    <div class="space-y-8">
      <header>
        <h1 class="text-4xl font-black text-slate-800 dark:text-slate-100 mb-2">
          Discover <span class="text-indigo-600 dark:text-indigo-400">Movies</span>
        </h1>
        <p class="text-slate-500 dark:text-slate-400">Browse through our curated collection of cinema masterpieces.</p>
      </header>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <!-- 
          MODERN: Using @for instead of *ngFor. 
          It's more concise and has better performance.
        -->
        @for (movie of movieService.filteredMovies(); track movie.movie_title) {
          <app-movie-card [movie]="movie"></app-movie-card>
        } @empty {
          <div class="col-span-full py-20 text-center">
            <p class="text-slate-400 text-lg">No movies found matching your criteria.</p>
          </div>
        }
      </div>
    </div>
  `
})
export class MovieListComponent {
  movieService = inject(MovieService);
}
