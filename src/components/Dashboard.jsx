
function Dashboard({ totalResults, favoritesCount, searchQuery }) {
  return (
    <section className="dashboard">

      <div className="dashboard-heading">
        <h1>Movie Dashboard</h1>
        <p>Discover your favorite movies</p>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <span>🎬</span>
          <h2>{totalResults}</h2>
          <p>Search Results</p>
        </div>

        <div className="stat-card">
          <span>❤️</span>
          <h2>{favoritesCount}</h2>
          <p>Favorite Movies</p>
        </div>

        <div className="stat-card">
          <span>🔍</span>
          <h2>{searchQuery ? "Active" : "Ready"}</h2>
          <p>Search Status</p>
        </div>

      </div>

    </section>
  );
}

export default Dashboard;
