import { useEffect, useState } from "react";
import api from "../api/api";

export default function MyBookings() {
  const [list, setList] = useState([]);

  useEffect(() => {
    api.get("/bookings/my").then(res => setList(res.data));
  }, []);

  const styles = {
    wrapper: {
      maxWidth: "1100px",
      margin: "40px auto",
      padding: "20px",
    },
    title: {
      fontSize: "32px",
      fontWeight: "700",
      marginBottom: "30px",
      color: "#222",
    },
    card: {
      background: "white",
      padding: "20px",
      marginBottom: "18px",
      borderRadius: "12px",
      boxShadow: "0 3px 12px rgba(0,0,0,0.10)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    left: {
      fontSize: "16px",
      lineHeight: "1.5",
    },
    badgePaid: {
      background: "#16a34a",
      color: "white",
      padding: "6px 14px",
      borderRadius: "8px",
      fontWeight: "600",
      fontSize: "14px",
    },
    badgePending: {
      background: "#f59e0b",
      color: "white",
      padding: "6px 14px",
      borderRadius: "8px",
      fontWeight: "600",
      fontSize: "14px",
    },
    empty: {
      marginTop: "20px",
      fontSize: "18px",
      color: "#555",
    },
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>My Bookings</h2>

      {list.length === 0 && (
        <p style={styles.empty}>No bookings found.</p>
      )}

      {list.map(b => (
        <div key={b.id} style={styles.card}>
          
          {/* LEFT SIDE DETAILS */}
          <div style={styles.left}>
            <p><b>Ref:</b> {b.bookingRef}</p>
            <p><b>Amount:</b> ₹{b.totalAmount}</p>
            <p><b>Date:</b> {new Date(b.createdAt).toLocaleString()}</p>
          </div>

          {/* STATUS BADGE */}
          <span style={b.paymentStatus === "PAID" ? styles.badgePaid : styles.badgePending}>
            {b.paymentStatus}
          </span>

        </div>
      ))}
    </div>
  );
}
