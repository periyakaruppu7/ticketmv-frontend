export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>

        {/* Brand */}
        <h2 style={styles.logo}>MTS Booking</h2>

        {/* Links */}
        <div style={styles.links}>
          <a style={styles.link} href="/movies">Movies</a>
          <a style={styles.link} href="/my-bookings">My Bookings</a>
          <a style={styles.link} href="/contact">Contact</a>
          <a style={styles.link} href="/privacy">Privacy Policy</a>
        </div>

        {/* Bottom */}
        <p style={styles.copy}>
          © {new Date().getFullYear()} MTS Booking — All Rights Reserved
        </p>

      </div>
    </footer>
  );
}

const styles = {
  footer: {
    width: "100%",
    padding: "50px 0 30px",
    background: "linear-gradient(to top, #05050e, #0f162d 60%)",
    color: "#aaa",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "90%",
    maxWidth: "1100px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "22px",
    textAlign: "center",
  },

  logo: {
    margin: 0,
    fontSize: "26px",
    fontWeight: 700,
    color: "#fff",
    letterSpacing: "0.5px",
  },

  links: {
    display: "flex",
    gap: "28px",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  link: {
    fontSize: "15px",
    color: "#ccc",
    textDecoration: "none",
    transition: "0.2s",
  },

  copy: {
    marginTop: "10px",
    fontSize: "14px",
    color: "#777",
  },
};
