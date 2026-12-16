
import MovieCard from "./MovieCard";

function MovieList({
  movies,
  onDetails,
  onFavorite,
  favorites
}) {
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <h2>No Movies Found</h2>
        <p>Try searching for another movie.</p>
      </div>
    );
  }

  return (
    <div className="movie-grid">

      {movies.map((movie) => {

        const isFavorite = favorites.some(
          (item) => item.imdbID === movie.imdbID
        );

        return (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onDetails={onDetails}
            onFavorite={onFavorite}
            isFavorite={isFavorite}
          />
        );
      })}

    </div>
  );
}

export default MovieList;
