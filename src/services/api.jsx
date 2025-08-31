const API_KEY = "API_KEY";
const BASE_URL = "https://api.themoviedb.org/3";

async function fetchData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Помилка при завантаженні даних");
  }
  return response.json();
}

export function getTrendingMovies() {
  return fetchData(`${BASE_URL}/trending/movie/day?api_key=${API_KEY}`);
}

export function searchMovies(query) {
  return fetchData(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
}

export function getMovieDetails(movieId) {
  return fetchData(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`);
}

export function getMovieCredits(movieId) {
  return fetchData(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`);
}

export function getMovieReviews(movieId) {
  return fetchData(`${BASE_URL}/movie/${movieId}/reviews?api_key=${API_KEY}`);
}
