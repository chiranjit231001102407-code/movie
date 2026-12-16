
function MovieSearch({ search, setSearch, onSearch, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <section className="search-section">

      <h2>Search Movies</h2>

      <form onSubmit={handleSubmit} className="search-form">

        <input
          type="search"
          placeholder="Enter movie name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>

      </form>

    </section>
  );
}

export default MovieSearch;
