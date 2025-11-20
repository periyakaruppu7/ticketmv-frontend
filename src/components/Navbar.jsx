import { Link, useNavigate } from "react-router-dom";
import React from "react";

export default function Navbar() {
  const nav = useNavigate();
  const token = localStorage.getItem("token"); // 👈 check login state

  function logout() {
    localStorage.removeItem("token");
    nav("/login");
  }

  return (
    <nav style={styles.navbar}>
      
      {/* LOGO */}
      <div style={styles.logo} onClick={() => nav("/movies")}>
        <span style={styles.logoIcon}>🎬</span> MTS Booking
      </div>

      {/* MENU */}
      <div style={styles.menu}>

        <Link to="/movies" style={styles.link}>Movies</Link>

        {/* Only show My Bookings when logged in */}
        {token && (
          <Link to="/my-bookings" style={styles.link}>
            My Bookings
          </Link>
        )}

        {/* LOGIN button if not logged in */}
        {!token && (
          <button
            style={{ ...styles.authBtn, background: "#2ecc71" }}
            onClick={() => nav("/login")}
          >
            Login
          </button>
        )}

        {/* LOGOUT button if logged in */}
        {token && (
          <button
            style={{ ...styles.authBtn, background: "#ff3b3b" }}
            onClick={logout}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}


/* ==================== STYLES ==================== */
const styles = {
  navbar: {
    width: "100%",
    height: "75px",
    background: "#ffffff",
    borderBottom: "2px solid #e5e5e5",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 40px",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  logo: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#222",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  logoIcon: {
    fontSize: "26px",
  },

  menu: {
    display: "flex",
    alignItems: "center",
    gap: "25px",
  },

  link: {
    color: "#222",
    fontSize: "17px",
    fontWeight: 700,
    textDecoration: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    transition: "0.2s",
  },

  authBtn: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "800",
    cursor: "pointer",
    transition: "0.2s",
  },
};
