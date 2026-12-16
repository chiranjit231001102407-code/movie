
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import MovieSearch from "./components/MovieSearch";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import Pagination from "./components/Pagination";
import Favorites from "./components/Favorites";

import {
  searchMovies,
  getMovieDetails
} from "./services/movieService";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState("home");

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  // Save favorites in localStorage
  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  // Search movies
  const handleSearch = async (
    query = search,
    currentPage = 1
  ) => {
    const keyword = query.trim();

    if (!keyword) {
      setError("Please enter a movie name.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await searchMovies(
        keyword,
        currentPage
      );

      setMovies(data.Search || []);
      setTotalResults(Number(data.totalResults) || 0);
      setSearchQuery(keyword);
      setPage(currentPage);

    } catch (err) {
      setMovies([]);
      setTotalResults(0);
      setError(err.message || "Unable to fetch movies.");
    } finally {
      setLoading(false);
    }
  };

  // Pagination
  const handlePageChange = (newPage) => {
    handleSearch(searchQuery, newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add or remove favorites
  const handleFavorite = (movie) => {
    const exists = favorites.some(
      (item) => item.imdbID === movie.imdbID
    );

    if (exists) {
      setFavorites((prev) =>
        prev.filter(
          (item) => item.imdbID !== movie.imdbID
        )
      );
    } else {
      setFavorites((prev) => [...prev, movie]);
    }
  };

  // Get complete movie details
  const handleDetails = async (id) => {
    setSelectedMovie(null);
    setDetailsError("");
    setDetailsLoading(true);

    try {
      const data = await getMovieDetails(id);
      setSelectedMovie(data);
    } catch (err) {
      setDetailsError(
        err.message || "Unable to load movie details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // Close details modal
  const closeDetails = () => {
    setSelectedMovie(null);
    setDetailsError("");
    setDetailsLoading(false);
  };

  return (
    <div className="app">

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="container">

        {activeTab === "home" ? (

          <>

            <Dashboard
              totalResults={totalResults}
              favoritesCount={favorites.length}
              searchQuery={searchQuery}
            />

            <MovieSearch
              search={search}
              setSearch={setSearch}
              onSearch={() => {
                setMovies([]);
                setTotalResults(0);
                handleSearch(search, 1);
              }}
              loading={loading}
            />

            <section className="results-section">

              <div className="results-heading">
                <h2>
                  {searchQuery
                    ? `Results for "${searchQuery}"`
                    : "Search for Movies"}
                </h2>

                {searchQuery && (
                  <span>
                    {totalResults} movies found
                  </span>
                )}
              </div>

              {loading && (
                <div className="loading">
                  <div className="spinner"></div>
                  <p>Searching movies...</p>
                </div>
              )}

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              {!loading && !error && searchQuery && (
                <MovieList
                  movies={movies}
                  onDetails={handleDetails}
                  onFavorite={handleFavorite}
                  favorites={favorites}
                />
              )}

              {!loading && !error && movies.length > 0 && (
                <Pagination
                  page={page}
                  totalResults={totalResults}
                  onPageChange={handlePageChange}
                  loading={loading}
                />
              )}

            </section>

          </>

        ) : (

          <Favorites
            favorites={favorites}
            onDetails={handleDetails}
            onFavorite={handleFavorite}
          />

        )}

      </main>

      <MovieDetails
        movie={selectedMovie}
        loading={detailsLoading}
        error={detailsError}
        onClose={closeDetails}
      />

      <footer className="footer">
        <p>© 2026 MovieHub | React Movie Search Application</p>
      </footer>

    </div>
  );
}

export default App;
