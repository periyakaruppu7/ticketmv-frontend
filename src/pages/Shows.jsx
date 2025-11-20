import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";
import React from "react";

export default function Shows() {
  const { movieId } = useParams();

  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovie();
    loadShows();
  }, [movieId]);

  async function loadMovie() {
    try {
      const res = await api.get(`/movies/${movieId}`);
      setMovie(res.data);
    } catch (err) {
      console.error("Movie load error:", err);
    }
  }

  async function loadShows() {
    try {
      const res = await api.get(`/shows/movie/${movieId}`);
      setShows(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Show load error:", err);
      setLoading(false);
    }
  }

  if (loading || !movie) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.page}>

      {/* Movie Header */}
      <div style={styles.movieHeader}>
        <img
          src={movie.posterUrl || "/placeholder.jpg"}
          alt="Poster"
          style={styles.poster}
        />
        <div>
          <h1 style={styles.movieTitle}>{movie.title}</h1>
          <p style={styles.movieInfo}>
            {movie.language} • {movie.durationMinutes} mins
          </p>
        </div>
      </div>

      <h2 style={styles.sectionHeading}>Available Showtimes</h2>

      {shows.length === 0 && (
        <p style={{ textAlign: "center" }}>No shows available.</p>
      )}

      <div style={styles.showList}>
        {shows.map(show => (
          <div key={show.id} style={styles.showCard}>

            <div>
              <h3 style={styles.showTitle}>{show.movieTitle}</h3>

              <div style={styles.tagsRow}>
                {/* Time */}
                <span style={{ ...styles.tag, background: "#4a90e2" }}>
                  {show.startTime.replace("T", " • ")}
                </span>

                {/* Theater */}
                <span style={{ ...styles.tag, background: "#9b59b6" }}>
                  {show.theaterName} • {show.screenName}
                </span>

                {/* Language */}
                <span style={{ ...styles.tag, background: "#2ecc71" }}>
                  {movie.language}
                </span>
              </div>

              {/* Button */}
              <Link to={`/seats/${show.id}`} style={styles.selectBtn}>
                Select Seats →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------- */
/*         INTERNAL CSS             */
/* -------------------------------- */

const styles = {
  page: {
    padding: "20px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0b0f2f, #1b294a)",
    color: "white",
    fontFamily: "Poppins, sans-serif",
  },

  loading: {
    color: "white",
    textAlign: "center",
    paddingTop: "120px",
    fontSize: "20px",
  },

  movieHeader: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
    alignItems: "center",
    background: "rgba(255,255,255,0.12)",
    padding: "18px",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.2)",
    backdropFilter: "blur(12px)",
  },

  poster: {
    width: "140px",
    height: "200px",
    objectFit: "cover",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
  },

  movieTitle: {
    fontSize: "28px",
    fontWeight: 700,
  },

  movieInfo: {
    fontSize: "18px",
    opacity: 0.8,
    marginTop: "5px",
  },

  sectionHeading: {
    textAlign: "center",
    fontSize: "24px",
    fontWeight: 600,
    marginBottom: "18px",
  },

  showList: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  showCard: {
    background: "rgba(255,255,255,0.1)",
    borderRadius: "18px",
    padding: "20px",
    border: "1px solid rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
    transition: "0.3s",
  },

  showCardHover: {
    transform: "translateY(-4px)",
  },

  showTitle: {
    fontSize: "20px",
    marginBottom: "10px",
  },

  tagsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "15px",
  },

  tag: {
    padding: "6px 12px",
    borderRadius: "10px",
    fontWeight: 600,
    fontSize: "13px",
    color: "white",
    border: "1px solid rgba(0,0,0,0.2)",
  },

  selectBtn: {
    display: "inline-block",
    marginTop: "10px",
    padding: "12px 20px",
    background: "linear-gradient(135deg, #ff4d4d, #ff0000)",
    borderRadius: "12px",
    color: "white",
    fontWeight: "700",
    textDecoration: "none",
    transition: "0.25s",
  },
};
