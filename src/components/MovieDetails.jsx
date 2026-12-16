
function MovieDetails({ movie, loading, error, onClose }) {
  if (!movie && !loading && !error) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>

      <div
        className="details-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        {loading ? (
          <h2>Loading movie details...</h2>
        ) : error ? (
          <p className="error">{error}</p>
        ) : movie && (

          <div className="details-content">

            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://placehold.co/300x450?text=No+Poster"
              }
              alt={movie.Title}
            />

            <div className="details-info">

              <h2>{movie.Title}</h2>

              <p><b>Year:</b> {movie.Year}</p>
              <p><b>Genre:</b> {movie.Genre}</p>
              <p><b>Director:</b> {movie.Director}</p>
              <p><b>Actors:</b> {movie.Actors}</p>
              <p><b>Language:</b> {movie.Language}</p>
              <p><b>Runtime:</b> {movie.Runtime}</p>
              <p><b>Released:</b> {movie.Released}</p>
              <p><b>IMDb Rating:</b> ⭐ {movie.imdbRating}</p>

              <h3>Plot</h3>
              <p>{movie.Plot}</p>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default MovieDetails;
