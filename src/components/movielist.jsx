import MovieCard from "./moviecard";

export default function MovieList({ movies, selectMovie }) {
  return (
    <div className="movies">
      {movies.map(m => (
        <MovieCard key={m.id} movie={m} selectMovie={selectMovie} />
      ))}
    </div>
  );
}