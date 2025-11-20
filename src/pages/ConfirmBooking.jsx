import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/api";
import React from "react";

export default function ConfirmBooking() {
  const { showId } = useParams();
  const [sp] = useSearchParams();
  const nav = useNavigate();

  const seatIds = sp.get("seats")?.split(",") || [];
  const total = Number(sp.get("total")) || 0;

  async function confirm() {
    try {
      const res = await api.post("/bookings/create", null, {
        params: { showId, seatIds }
      });

      nav(`/payment/${res.data.bookingRef}`);
    } catch (err) {
      alert("Booking failed: " + (err.response?.data || err.message));
    }
  }

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        {/* HEADER */}
        <div style={styles.header}>
          <h2 style={styles.title}>Confirm Your Booking</h2>
          <p style={styles.subtitle}>Review your seats and proceed to secure payment</p>
        </div>

        {/* SEAT INFO CARD */}
        <div style={styles.sectionCard}>
          <h3 style={styles.sectionTitle}>Selected Seats</h3>

          <div style={styles.chipWrap}>
            {seatIds.map((s, i) => (
              <span key={i} style={styles.chip}>{s}</span>
            ))}
          </div>
        </div>

        {/* PRICE BREAKDOWN */}
        <div style={styles.sectionCard}>
          <h3 style={styles.sectionTitle}>Fare Details</h3>

          <div style={styles.row}>
            <span>Seat Total</span>
            <span>₹{total}</span>
          </div>

          <div style={styles.row}>
            <span>Convenience Fee</span>
            <span>₹15</span>
          </div>

          <div style={styles.divider}></div>

          <div style={styles.rowFinal}>
            <span style={{ fontWeight: 700 }}>Payable Amount</span>
            <span style={{ fontWeight: 700 }}>₹{total + 15}</span>
          </div>
        </div>

        {/* OFFER BOX */}
        <div style={styles.offerBox}>
          🎁 <b>Save 10%</b> on Razorpay Wallet Payments!
        </div>

        {/* CONFIRM BUTTON */}
        <button style={styles.confirmBtn} onClick={confirm}>
          Proceed to Payment →
        </button>

        {/* SECURE LINE */}
        <p style={styles.secureText}>🔒 Transactions are encrypted & secure</p>
      </div>
    </div>
  );
}


/* ------------------------------ */
/*           INTERNAL CSS         */
/* ------------------------------ */

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0b0f2f, #1b294a)",
    display: "flex",
    justifyContent: "center",
    padding: "40px 15px",
    fontFamily: "Poppins, sans-serif"
  },

  container: {
    width: "100%",
    maxWidth: "480px",
    background: "rgba(255,255,255,0.1)",
    padding: "28px",
    borderRadius: "18px",
    backdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.18)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.4)"
  },

  header: {
    textAlign: "center",
    marginBottom: "25px"
  },

  title: {
    fontSize: "28px",
    fontWeight: 700,
    color: "white",
    marginBottom: "8px"
  },

  subtitle: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.7)"
  },

  sectionCard: {
    background: "rgba(255,255,255,0.12)",
    padding: "18px",
    borderRadius: "14px",
    marginBottom: "20px",
    border: "1px solid rgba(255,255,255,0.16)"
  },

  sectionTitle: {
    color: "white",
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "12px"
  },

  chipWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px"
  },

  chip: {
    padding: "8px 14px",
    background: "rgba(255,255,255,0.25)",
    color: "white",
    borderRadius: "10px",
    fontWeight: 600,
    fontSize: "14px",
    border: "1px solid rgba(255,255,255,0.3)"
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    color: "white",
    opacity: 0.9,
    marginBottom: "8px"
  },

  divider: {
    height: "1px",
    background: "rgba(255,255,255,0.2)",
    margin: "12px 0"
  },

  rowFinal: {
    display: "flex",
    justifyContent: "space-between",
    color: "white",
    fontSize: "17px"
  },

  offerBox: {
    background: "rgba(255, 200, 0, 0.25)",
    padding: "14px",
    borderRadius: "12px",
    textAlign: "center",
    color: "white",
    fontSize: "15px",
    border: "1px solid rgba(255,200,0,0.5)",
    marginTop: "10px",
    marginBottom: "22px"
  },

  confirmBtn: {
    width: "100%",
    padding: "14px",
    fontSize: "17px",
    fontWeight: 700,
    color: "white",
    background: "linear-gradient(135deg, #ff4f4f, #e60000)",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "0.2s"
  },

  secureText: {
    textAlign: "center",
    marginTop: "15px",
    fontSize: "13px",
    color: "rgba(255,255,255,0.7)"
  }
};
