const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const getPosterUrl = (path, size = 'w500') => {
  if (!path) return "https://placehold.co/500x750?text=No+Poster";
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

async function handleResponse(res) {
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.status_message || `API Error: ${res.status}`);
  }
  return res.json();
}

function checkKey() {
  if (!API_KEY) {
    throw new Error("VITE_TMDB_API_KEY is missing in .env file");
  }
}

export const fetchTrending = async () => {
  checkKey();
  const res = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=en-US`);
  const data = await handleResponse(res);
  return data.results || [];
};

export const fetchMovies = async () => {
  checkKey();
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
  const data = await handleResponse(res);
  return data.results || [];
};

export const searchMovies = async (query) => {
  checkKey();
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`);
  const data = await handleResponse(res);
  return data.results || [];
};

export const fetchMovieDetail = async (id) => {
  checkKey();
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`);
  const data = await handleResponse(res);
  return data;
};
