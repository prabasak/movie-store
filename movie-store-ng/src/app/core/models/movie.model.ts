export interface Movie {
  movie_title: string;
  language: string;
  country: string;
  title_year: string;
  genres: string; // Pipe separated
  director_name: string;
  movie_imdb_link: string;
  // Let's add some extra for the "Premium" feel
  rating?: number;
  description?: string;
  poster_url?: string;
}
