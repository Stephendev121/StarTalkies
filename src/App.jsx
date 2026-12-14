import { useState, useEffect } from 'react';
import { fetchTrending, fetchMovies, searchMovies } from './services/tmdb';
import MovieCard from './components/MovieCard';
import MovieDetail from './components/MovieDetail';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [year, setYear] = useState('All');
  const [sort, setSort] = useState('popular');
  const [minRating, setMinRating] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const loadMovies = async () => {
        try {
          setLoading(true);
          setError("");
          const [trending, popular] = await Promise.all([fetchTrending(), fetchMovies()]);
          const allMovies = [...trending, ...popular];
          const uniqueMovies = Array.from(new Map(allMovies.map(m => [m.id, m])).values());
          
          if (uniqueMovies.length === 0) {
            setError("No movies returned from TMDB. Please check your API Key.");
          }
          setMovies(uniqueMovies);
          setFilteredMovies(uniqueMovies);
        } catch (err) {
          console.error("Error loading movies:", err);
          setError(err.message || "Failed to load movies. Please check your API Key in .env file.");
        } finally {
          setLoading(false);
        }
    };
    loadMovies();
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      let result = [];
      if (search.trim() === "") {
        result = [...movies];
      } else {
        result = await searchMovies(search);
      }

      result = result.filter(movie => {
        const matchesGenre = genre === 'All' || movie.genre_ids?.includes(parseInt(genre));
        const matchesYear = year === 'All' || movie.release_date?.startsWith(year);
        const matchesRating = movie.vote_average >= minRating;
        return matchesGenre && matchesYear && matchesRating;
      });

      if (sort === 'rating') result.sort((a, b) => b.vote_average - a.vote_average);
      else if (sort === 'newest') result.sort((a, b) => new Date(b.release_date) - new Date(a.release_date));
      else result.sort((a, b) => b.popularity - a.popularity);

      setFilteredMovies(result);
    }, 500);
    return () => clearTimeout(timer);
  }, [search, genre, year, sort, minRating, movies]);

  if (loading && movies.length === 0) return <div className="min-h-screen bg-white text-black flex items-center justify-center text-xl font-bold">Loading Movies...</div>;

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      {!selectedMovie ? (
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">🎬 STAR TALKIES</h1>
            <p className="text-lg md:text-xl font-semibold text-gray-700 mt-2">Your Universe of Movies!</p>
            <div className="bg-white border border-gray-200 shadow-md rounded-2xl max-w-3xl mx-auto mt-5 p-5 md:p-6">
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Lights, Camera, Entertainment! 🎬 Explore blockbuster hits, trending movies, hidden gems, and timeless classics with Star Talkies – 
                your ultimate destination for movie magic and endless entertainment! 
              </p>
              <p className="text-black font-bold mt-4">Star Talkies – Every Movie Has a Story. Every Story Deserves a Star! 🍿</p>
            </div>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-xl mb-4 text-center">
              {error}
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-3">
            <div className="flex-1"><SearchBar search={search} setSearch={setSearch} /></div>
            <FilterBar genre={genre} setGenre={setGenre} year={year} setYear={setYear} sort={sort} setSort={setSort} minRating={minRating} setMinRating={setMinRating} />
          </div>

          <p className="mt-4 text-gray-500 text-sm">{filteredMovies.length} movies found</p>

          {filteredMovies.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl font-bold">No movies found</p>
              <p className="text-gray-500">Try different search or filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mt-6">
              {filteredMovies.map(movie => (
                <MovieCard key={movie.id} movie={movie} onClick={() => setSelectedMovie(movie)} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <MovieDetail movie={selectedMovie} onBack={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}
