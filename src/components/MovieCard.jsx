import { getPosterUrl } from "../services/tmdb";

export default function MovieCard({ movie, onClick }) {
  const posterUrl = getPosterUrl(movie.poster_path, 'w500');
  return (
    <div onClick={onClick} className="bg-white rounded-xl overflow-hidden cursor-pointer hover:shadow-xl transition-shadow border border-gray-100">
      <img src={posterUrl} alt={movie.title} className="w-full h-72 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-[15px] truncate">{movie.title}</h3>
        <p className="text-gray-500 text-sm">{movie.release_date?.split('-')[0]}</p>
        <p className="text-yellow-500 font-bold text-sm mt-1">★ {movie.vote_average?.toFixed(1)}</p>
      </div>
    </div>
  );
}