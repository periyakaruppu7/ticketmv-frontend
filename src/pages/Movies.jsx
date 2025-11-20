import { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import React from "react";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sortBy, setSortBy] = useState("title");

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const nav = useNavigate();

  useEffect(() => {
    setLoading(true);
    api
      .get(`/movies?page=${page}&size=12`)
      .then((res) => {
        setMovies(res.data.content || []);
        setTotalPages(res.data.totalPages || 1);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [page]);

  /* ------------------------- FILTER + SORT ------------------------- */

  const filtered = movies
    .filter((m) =>
      m.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((m) => (genre === "All" ? true : m.genre === genre));

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
    if (sortBy === "year") return (b.year || 0) - (a.year || 0);
    return a.title.localeCompare(b.title);
  });

  const genres = ["All", "Action", "Drama", "Comedy", "Horror", "Romance", "Sci-Fi"];

  return (
    <div style={styles.page}>

      {/* SEARCH + FILTERS */}
      <div style={styles.controlsContainer}>
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          style={styles.dropdown}
        >
          {genres.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={styles.dropdown}
        >
          <option value="title">A–Z</option>
          <option value="rating">Top Rated</option>
          <option value="year">Newest</option>
        </select>
      </div>

      <h2 style={styles.heading}>Now Showing</h2>

      {/* ---- CENTER AREA holds grid so pagination pushes down ---- */}
      <div style={styles.centerArea}>

        {loading ? (
          <div style={styles.grid}>
            {[...Array(12)].map((_, i) => (
              <div key={i} style={styles.skeletonCard}></div>
            ))}
          </div>
        ) : (
          <div style={styles.grid}>
            {sorted.map((m) => (
              <div
                key={m.id}
                style={styles.card}
                onClick={() => nav(`/shows/${m.id}`)}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <div style={styles.ratingBadge}>
                  ⭐ {m.rating || "N/A"}
                </div>

                <img
                  src={m.posterUrl || "/placeholder.jpg"}
                  alt={m.title}
                  style={styles.poster}
                />

                <div style={styles.overlay}>
                  <h3 style={styles.title}>{m.title}</h3>
                  <p style={styles.genre}>{m.genre}</p>

                  <button style={styles.btn}>Showtimes →</button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* PAGINATION */}
      <div style={styles.pagination}>
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          style={styles.pageBtn}
        >
          ← Prev
        </button>

        <span style={styles.pageIndicator}>
          Page {page + 1} / {totalPages}
        </span>

        <button
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          disabled={page + 1 === totalPages}
          style={styles.pageBtn}
        >
          Next →
        </button>
      </div>

    </div>
  );
}


/* -------------------------------- */
/*            CSS STYLES            */
/* -------------------------------- */

const styles = {
  page: {
    minHeight: "calc(100vh - 120px)",  // fills screen below header
    padding: "40px 0",
    background: "linear-gradient(135deg, #0b0f2f, #1b294a)",
    color: "white",
    fontFamily: "'Poppins', sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  centerArea: {
    flex: 1, // ← THIS pushes pagination to bottom
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  controlsContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
    marginBottom: "25px",
    width: "90%",
    maxWidth: "900px",
  },

  searchInput: {
    flex: 1,
    padding: "14px 18px",
    fontSize: "15px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.25)",
    background: "rgba(255,255,255,0.1)",
    color: "white",
    outline: "none",
    backdropFilter: "blur(10px)",
  },

  dropdown: {
    padding: "12px 14px",
    fontSize: "14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.25)",
    background: "rgba(255,255,255,0.1)",
    color: "white",
    outline: "none",
  },

  heading: {
    textAlign: "center",
    fontSize: "32px",
    fontWeight: 700,
    marginBottom: "35px",
    letterSpacing: "0.5px",
  },

  grid: {
    width: "90%",
    maxWidth: "1200px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "30px",
    justifyItems: "center",
  },

  card: {
    width: "200px",
    position: "relative",
    cursor: "pointer",
    borderRadius: "18px",
    overflow: "hidden",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.18)",
    transition: "transform 0.25s, box-shadow 0.25s",
    boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
  },

  poster: {
    width: "100%",
    height: "280px",
    objectFit: "cover",
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: "14px",
    background: "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0))",
    display: "flex",
    flexDirection: "column",
  },

  title: {
    fontSize: "18px",
    fontWeight: 700,
    marginBottom: "4px",
  },

  genre: {
    fontSize: "14px",
    opacity: 0.8,
    marginBottom: "10px",
  },

  ratingBadge: {
    position: "absolute",
    top: "10px",
    left: "10px",
    background: "rgba(0,0,0,0.75)",
    padding: "6px 10px",
    borderRadius: "10px",
    fontSize: "13px",
    fontWeight: 700,
  },

  btn: {
    alignSelf: "flex-start",
    padding: "8px 14px",
    background: "rgba(255,255,255,0.25)",
    borderRadius: "8px",
    color: "white",
    fontSize: "13px",
    fontWeight: "600",
    border: "1px solid rgba(255,255,255,0.3)",
    cursor: "pointer",
  },

  pagination: {
    marginTop: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
  },

  pageBtn: {
    padding: "10px 20px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.18)",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
  },

  pageIndicator: {
    fontSize: "17px",
    fontWeight: 700,
  },
};
