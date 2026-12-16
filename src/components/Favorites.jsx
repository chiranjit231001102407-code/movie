
import MovieList from "./MovieList";

function Favorites({ favorites, onDetails, onFavorite }) {
  return (
    <section className="favorites-section">

      <h1>❤️ My Favorite Movies</h1>

      <p className="subtitle">
        Your personally selected movies.
      </p>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <h2>No Favorite Movies Yet</h2>
          <p>Add movies to your favorites list.</p>
        </div>
      ) : (
        <MovieList
          movies={favorites}
          onDetails={onDetails}
          onFavorite={onFavorite}
          favorites={favorites}
        />
      )}

    </section>
  );
}

export default Favorites;
