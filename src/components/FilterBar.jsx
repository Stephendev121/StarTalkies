export default function FilterBar({ genre, setGenre, year, setYear, sort, setSort, minRating, setMinRating }) {
  const genres = [
    { id: 'All', name: 'All Genres' },
    { id: 28, name: 'Action' },
    { id: 12, name: 'Adventure' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 80, name: 'Crime' },
    { id: 18, name: 'Drama' },
    { id: 14, name: 'Fantasy' },
    { id: 27, name: 'Horror' },
    { id: 878, name: 'Sci-Fi' },
    { id: 53, name: 'Thriller' },
  ];

  const years = ['All', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2010', '2005', '2001'];

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <select value={genre} onChange={(e) => setGenre(e.target.value)} className="p-3 rounded-lg bg-white border border-gray-300">
        {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
      </select>

      <select value={year} onChange={(e) => setYear(e.target.value)} className="p-3 rounded-lg bg-white border border-gray-300">
        {years.map(y => <option key={y} value={y}>{y === 'All' ? 'All Years' : y}</option>)}
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)} className="p-3 rounded-lg bg-white border border-gray-300">
        <option value="popular">Most Popular</option>
        <option value="rating">Highest Rated</option>
        <option value="newest">Newest First</option>
      </select>

      <select value={minRating} onChange={(e) => setMinRating(parseFloat(e.target.value))} className="p-3 rounded-lg bg-white border border-gray-300">
        <option value="0">All Ratings</option>
        <option value="7">7+ Rating</option>
        <option value="8">8+ Rating</option>
        <option value="8.5">8.5+ Rating</option>
      </select>
    </div>
  );
}