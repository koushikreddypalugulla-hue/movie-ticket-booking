export default function MovieCard({ movie, selectMovie }) {
  return (
    <div className="card" onClick={() => selectMovie(movie)}>
      <img src={movie.poster} />
      <h3>{movie.name}</h3>
      <p>{movie.lang}</p>
    </div>
  );
}