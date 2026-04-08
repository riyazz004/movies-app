import MovieCard from "./MovieCard";

function MovieList({ movies, onSelect }) {
  return (
    <div className="movie-grid">
      {movies.length === 0 ? (
        <p>No movies found</p>
      ) : (
        movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onSelect={onSelect}
          />
        ))
      )}
    </div>
  );
}

export default MovieList;