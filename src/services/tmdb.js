const API_KEY = import.meta.env.VITE_TMDB_API_KEY || "fc01129dc6efd5f581c14aefa296b6c3";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPosterUrl = (path, size = 'w500') => {
  if (!path) return "https://via.placeholder.com/500x750?text=No+Poster";
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

async function handleResponse(res) {
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.status_message || `API Error: ${res.status}`);
  }
  return res.json();
}

export const fetchTrending = async () => {
  try {
    const res = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=en-US`);
    const data = await handleResponse(res);
    return data.results || [];
  } catch (error) {
    console.error("fetchTrending failed:", error);
    return [];
  }
};

export const fetchMovies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
    const data = await handleResponse(res);
    return data.results || [];
  } catch (error) {
    console.error("fetchMovies failed:", error);
    return [];
  }
};

export const searchMovies = async (query) => {
  try {
    const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`);
    const data = await handleResponse(res);
    return data.results || [];
  } catch (error) {
    console.error("searchMovies failed:", error);
    return [];
  }
};

export const fetchMovieDetail = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`);
    const data = await handleResponse(res);
    return data;
  } catch (error) {
    console.error("fetchMovieDetail failed:", error);
    return null;
  }
};