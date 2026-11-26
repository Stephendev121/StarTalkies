import { useState, useEffect } from "react";
import StarRating from "./StarRating";
import { getPosterUrl, fetchMovieDetail } from "../services/tmdb";

export default function MovieDetail({ movie, onBack }) {
  const [detail, setDetail] = useState(movie);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetail = async () => {
      const fullData = await fetchMovieDetail(movie.id);
      setDetail(fullData);
      setLoading(false);
    };
    loadDetail();
  }, [movie.id]);

  if (!detail) return null;
  const posterUrl = getPosterUrl(detail.poster_path, 'w500');
  const backdropUrl = getPosterUrl(detail.backdrop_path, 'w780');

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6">
      <button onClick={onBack} className="bg-black text-white px-5 py-2 rounded-lg mb-6 font-semibold">
        ← Back
      </button>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {backdropUrl && <img src={backdropUrl} className="w-full h-48 md:h-64 object-cover" alt="backdrop" />}
        
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3 p-5 flex justify-center bg-gray-50 shrink-0">
            <img src={posterUrl} alt={detail.title} className="rounded-xl w-56 md:w-full object-cover" />
          </div>

          <div className="md:w-2/3 p-6 min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold break-words">{detail.title}</h1>
            {detail.tagline && <p className="text-gray-500 italic mt-1">"{detail.tagline}"</p>}
            
            <div className="flex gap-2 mt-3 flex-wrap">
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">★ {detail.vote_average?.toFixed(1)}</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">{detail.release_date?.split('-')[0]}</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">{detail.runtime} min</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">{detail.vote_count} votes</span>
            </div>

            <p className="text-gray-600 mt-4 leading-relaxed break-words">{detail.overview || "No overview available."}</p>

            <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
              <div><b>Budget:</b> ${detail.budget?.toLocaleString()}</div>
              <div><b>Revenue:</b> ${detail.revenue?.toLocaleString()}</div>
              <div><b>Status:</b> {detail.status}</div>
              <div><b>Language:</b> {detail.spoken_languages?.map(l => l.english_name).join(', ')}</div>
              <div className="col-span-2"><b>Production:</b> {detail.production_companies?.map(c => c.name).join(', ')}</div>
            </div>

            <div className="mt-6 bg-gray-50 p-4 rounded-xl border">
              <h3 className="font-bold mb-2">Rate this Movie</h3>
              <StarRating movieId={detail.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}