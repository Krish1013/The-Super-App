import api from './api';

const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com';

/**
 * Search movies by keyword using OMDB API
 */
export async function searchMovies(query, page = 1) {
  const { data } = await api.get(BASE_URL, {
    params: {
      s: query,
      type: 'movie',
      page,
      apikey: API_KEY,
    },
  });

  if (data.Response === 'False') {
    console.warn(`[OMDB] No results for "${query}": ${data.Error}`);
    return [];
  }

  return (data.Search || []).map(transformMovie);
}

/**
 * Fetch movies for a category (uses the category name as search query)
 */
export async function getMoviesForCategory(category) {
  const query = category.searchQuery || category.name;
  return searchMovies(query);
}

/**
 * Alias for backward compatibility
 */
export async function getMoviesByGenre(genreId) {
  // OMDB doesn't support genre-based discovery, so this falls back to search
  return [];
}

/**
 * Fetch detailed movie information by IMDB ID
 */
export async function getMovieDetails(imdbId) {
  const { data } = await api.get(BASE_URL, {
    params: {
      i: imdbId,
      plot: 'full',
      apikey: API_KEY,
    },
  });

  if (data.Response === 'False') {
    throw new Error(data.Error || 'Movie not found');
  }

  return {
    id: data.imdbID,
    title: data.Title,
    overview: data.Plot,
    posterPath: data.Poster !== 'N/A' ? data.Poster : null,
    backdropPath: null, // OMDB doesn't provide backdrop
    genres: data.Genre ? data.Genre.split(', ') : [],
    runtime: data.Runtime ? parseInt(data.Runtime) : 0,
    rating: data.imdbRating !== 'N/A' ? data.imdbRating : null,
    voteCount: data.imdbVotes !== 'N/A' ? parseInt(data.imdbVotes?.replace(/,/g, '')) : 0,
    releaseDate: data.Released,
    releaseYear: data.Year,
    cast: data.Actors
      ? data.Actors.split(', ').map((name, idx) => ({
          id: idx,
          name,
          character: '',
          profilePath: null,
        }))
      : [],
    tagline: null,
    director: data.Director,
    rated: data.Rated,
    awards: data.Awards,
    boxOffice: data.BoxOffice,
  };
}

/**
 * Transform OMDB search result to our movie card format
 */
function transformMovie(movie) {
  return {
    id: movie.imdbID,
    title: movie.Title,
    posterPath: movie.Poster !== 'N/A' ? movie.Poster : null,
    backdropPath: null,
    rating: null,
    releaseYear: movie.Year,
    overview: '',
    genreIds: [],
  };
}

export function getImageUrl(path) {
  return path;
}
