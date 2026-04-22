import { Injectable, signal, computed } from '@angular/core';
import { Movie } from '../models/movie.model';
import { MOVIES_DATA } from '../data/movies-data';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  // Master data signal
  private movies = signal<Movie[]>(MOVIES_DATA);
  
  // Search query signal
  searchQuery = signal<string>('');

  // Computed signal for filtered movies.
  // This automatically updates whenever 'movies' or 'searchQuery' changes!
  filteredMovies = computed(() => {
    const query = this.searchQuery().toLowerCase();
    const allMovies = this.movies();
    
    if (!query) return allMovies;
    
    return allMovies.filter(movie => 
      movie.movie_title.toLowerCase().includes(query) ||
      movie.director_name.toLowerCase().includes(query) ||
      movie.genres.toLowerCase().includes(query)
    );
  });

  // Method to get a single movie by title (as we don't have IDs yet)
  getMovieByTitle(title: string): Movie | undefined {
    return this.movies().find(m => m.movie_title === title);
  }

  // Modern way to set search query
  updateSearch(query: string) {
    this.searchQuery.set(query);
  }
}
