import React from "react";

export default function PrivacyPolicy() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Privacy Policy</h1>
        <p style={styles.updated}>Last Updated: {new Date().getFullYear()}</p>

        <section style={styles.section}>
          <h2 style={styles.title}>1. Introduction</h2>
          <p style={styles.text}>
            MTS Booking values your privacy. This Privacy Policy explains how we collect, 
            use, store, and protect your personal information when you use our movie 
            ticket booking services.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.title}>2. Information We Collect</h2>
          <ul style={styles.list}>
            <li>Your name and email address</li>
            <li>Phone number (if you provide it)</li>
            <li>Booking history and preferences</li>
            <li>Device and browser information</li>
            <li>Payment details (processed securely by third-party providers)</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.title}>3. How We Use Your Information</h2>
          <ul style={styles.list}>
            <li>To process and confirm your ticket bookings</li>
            <li>To improve our services and user experience</li>
            <li>To provide customer support</li>
            <li>To send booking updates or notifications</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.title}>4. Data Protection</h2>
          <p style={styles.text}>
            We use secure encryption and follow industry-standard measures to protect 
            your data from unauthorized access, alteration, or misuse.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.title}>5. Sharing of Information</h2>
          <p style={styles.text}>
            We do not sell or rent your personal information. Data may only be shared with:
          </p>

          <ul style={styles.list}>
            <li>Payment gateways (for secure transactions)</li>
            <li>Legal authorities (only when required)</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.title}>6. Your Rights</h2>
          <ul style={styles.list}>
            <li>Access the information we store about you</li>
            <li>Request correction of inaccurate personal data</li>
            <li>Request deletion of your account</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.title}>7. Contact Us</h2>
          <p style={styles.text}>
            If you have questions about this Privacy Policy, contact us at:
            <br />
            <b>support@mtsbooking.com</b>
          </p>
        </section>
      </div>
    </div>
  );
}

/* ------------------ STYLES ------------------ */

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0b0f2f, #1b294a)",
    padding: "60px 20px",
    display: "flex",
    justifyContent: "center",
    color: "white",
    fontFamily: "'Poppins', sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "900px",
    background: "rgba(255,255,255,0.07)",
    padding: "35px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.15)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
    backdropFilter: "blur(8px)",
  },

  heading: {
    fontSize: "32px",
    fontWeight: 700,
    marginBottom: "6px",
  },

  updated: {
    opacity: 0.7,
    fontSize: "14px",
    marginBottom: "25px",
  },

  section: {
    marginBottom: "28px",
  },

  title: {
    fontSize: "20px",
    fontWeight: 600,
    marginBottom: "10px",
  },

  text: {
    fontSize: "15px",
    lineHeight: 1.6,
    opacity: 0.9,
  },

  list: {
    marginTop: "10px",
    paddingLeft: "20px",
    lineHeight: 1.7,
    opacity: 0.9,
  },
};
