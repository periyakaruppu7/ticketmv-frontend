import React from "react";

export default function Contact() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h2 style={styles.heading}>Contact Us</h2>
        <p style={styles.subtext}>
          Have any questions or need help? We're here for you.
        </p>

        <form style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Your Name</label>
            <input type="text" style={styles.input} placeholder="Enter your name" />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input type="email" style={styles.input} placeholder="Enter your email" />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Message</label>
            <textarea
              style={styles.textarea}
              placeholder="Write your message here..."
            ></textarea>
          </div>

          <button style={styles.button}>Send Message</button>
        </form>

      </div>
    </div>
  );
}

/* -------------------------------- */
/*            STYLES                */
/* -------------------------------- */

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0b0f2f, #1b294a)",
    padding: "60px 20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontFamily: "'Poppins', sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "600px",
    background: "rgba(255,255,255,0.08)",
    padding: "35px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.15)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    backdropFilter: "blur(8px)",
    textAlign: "center",
  },

  heading: {
    fontSize: "32px",
    fontWeight: 700,
    marginBottom: "10px",
  },

  subtext: {
    fontSize: "15px",
    opacity: 0.8,
    marginBottom: "25px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  inputGroup: {
    textAlign: "left",
  },

  label: {
    display: "block",
    fontSize: "14px",
    marginBottom: "6px",
    opacity: 0.85,
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.25)",
    background: "rgba(255,255,255,0.12)",
    color: "white",
    outline: "none",
    fontSize: "15px",
  },

  textarea: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.25)",
    background: "rgba(255,255,255,0.12)",
    color: "white",
    height: "120px",
    resize: "none",
    outline: "none",
    fontSize: "15px",
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "12px",
    background: "#ff4d4f",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: 600,
    transition: "0.2s",
  },
};
