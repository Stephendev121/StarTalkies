import { useState, useEffect } from 'react';

export default function StarRating({ movieId }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem(`rating-${movieId}`);
    if (saved) setRating(parseInt(saved));
  }, [movieId]);

  const handleRate = (value) => {
    setRating(value);
    localStorage.setItem(`rating-${movieId}`, value);
  };

  return (
    <div className="flex gap-1 text-3xl items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => handleRate(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className={star <= (hover || rating) ? "text-yellow-500" : "text-gray-300"}
        >
          ★
        </button>
      ))}
      <span className="text-sm ml-2 font-bold text-gray-600">{rating > 0 ? `${rating}/5` : "Click to rate"}</span>
    </div>
  );
}