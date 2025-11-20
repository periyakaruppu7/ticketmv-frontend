import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import React from "react";

export default function Payment() {
  const { bookingRef } = useParams();
  const nav = useNavigate();

  async function pay() {
    try {
      const res = await api.post("/payment/createOrder", null, {
        params: { bookingRef }
      });

      const { orderId, amount, key } = res.data;

      const options = {
        key: "rzp_test_RcZWfFdp8NgWi0",
        amount,
        currency: "INR",
        name: "MTS Booking",
        description: "Movie Ticket Payment",
        order_id: orderId,

        handler: async () => {
          await api.post("/payment/pay", null, { params: { bookingRef } });
          nav("/my-bookings");
        }
      };

      new window.Razorpay(options).open();

    } catch (err) {
      alert("Payment Init Failed");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* ICON */}
        <div style={styles.iconBox}>💳</div>

        {/* TITLE */}
        <h2 style={styles.title}>Complete Your Payment</h2>
        <p style={styles.subtitle}>
          Booking Reference: <b>{bookingRef}</b>
        </p>

        <div style={styles.divider}></div>

        {/* SECURE MSG */}
        <div style={styles.secureBox}>
          🔒 100% Secure & PCI-DSS Compliant Payment
        </div>

        {/* PAY BUTTON */}
        <button style={styles.payBtn} onClick={pay}>
          Pay Now →
        </button>

        <p style={styles.smallNote}>You will be redirected to Razorpay</p>

      </div>
    </div>
  );
}


/* ------------------------------------------- */
/*                  INTERNAL CSS               */
/* ------------------------------------------- */
const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0b0f2f, #1b294a)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },

  card: {
    width: "100%",
    maxWidth: "420px",
    background: "rgba(255, 255, 255, 0.12)",
    padding: "28px",
    borderRadius: "18px",
    backdropFilter: "blur(14px)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    textAlign: "center",
    color: "white",
    boxShadow: "0 8px 25px rgba(0,0,0,0.45)"
  },

  iconBox: {
    fontSize: "45px",
    marginBottom: "12px"
  },

  title: {
    fontSize: "26px",
    fontWeight: 700,
    marginBottom: "8px"
  },

  subtitle: {
    color: "rgba(255,255,255,0.75)",
    fontSize: "14px",
    marginBottom: "18px"
  },

  divider: {
    height: "1px",
    width: "100%",
    background: "rgba(255,255,255,0.2)",
    marginBottom: "18px"
  },

  secureBox: {
    background: "rgba(0,0,0,0.25)",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "22px",
    border: "1px solid rgba(255,255,255,0.15)",
    fontSize: "14px"
  },

  payBtn: {
    width: "100%",
    padding: "14px 0",
    fontSize: "17px",
    fontWeight: 700,
    color: "white",
    background: "linear-gradient(135deg, #4b9cff, #0066ff)",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "0.2s",
  },

  smallNote: {
    marginTop: "12px",
    fontSize: "13px",
    opacity: 0.75
  }
};
