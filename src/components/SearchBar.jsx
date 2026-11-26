export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search movies by title..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-400 border-2 border-blue-500 outline-none"
    />
  );
}