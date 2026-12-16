
function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="nav-container">

        <h2 className="logo">MovieHub 🎬</h2>

        <div className="nav-links">
          <button
            className={activeTab === "home" ? "active" : ""}
            onClick={() => setActiveTab("home")}
          >
            Home
          </button>

          <button
            className={activeTab === "favorites" ? "active" : ""}
            onClick={() => setActiveTab("favorites")}
          >
            Favorites 
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
