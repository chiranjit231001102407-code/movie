
function MovieCard({ movie, onDetails, onFavorite, isFavorite }) {
  return (
    <div className="movie-card">

      <div
        className="poster-container"
        onClick={() => onDetails(movie.imdbID)}
      >

        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://placehold.co/300x450?text=No+Poster"
          }
          alt={movie.Title}
        />

      </div>

      <div className="movie-info">

        <h3>{movie.Title}</h3>

        <p>Release Year: {movie.Year}</p>

        <p>Type: {movie.Type}</p>

        <div className="movie-actions">

          <button
            onClick={() => onDetails(movie.imdbID)}
          >
            Details
          </button>

          <button
            className="favorite-btn"
            onClick={() => onFavorite(movie)}
          >
            {isFavorite ? "❤️" : "🤍"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default MovieCard;
