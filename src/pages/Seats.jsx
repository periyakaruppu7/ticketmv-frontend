import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/api";
import React from "react";

export default function Seats() {
  const { showId } = useParams();
  const nav = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      nav("/login");
    }
  }, []);

  const [seats, setSeats] = useState([]);
  const [booked, setBooked] = useState([]);
  const [locked, setLocked] = useState([]);
  const [selected, setSelected] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadData();
  }, [showId]);

  async function loadData() {
    try {
      const show = await api.get(`/shows/${showId}`);
      const screenId = show.data.screenId;

      const seatRes = await api.get(`/seats/screen/${screenId}`);
      setSeats(seatRes.data);

      const avail = await api.get(`/seats/show/${showId}/availability`);
      setBooked(avail.data.booked.map(x => String(x).trim()));
      setLocked(avail.data.locked.map(x => String(x).trim()));
    } catch (err) {
      console.error(err);
    }
  }

  async function toggle(seat) {
    const code = seat.seatCode.trim();

    if (selected.includes(seat.id)) {
      await api.post(`/seats/show/${showId}/unlock`, null, {
        params: { seatId: seat.id }
      });
      setSelected(prev => prev.filter(id => id !== seat.id));
      setTotal(prev => prev - seat.price);
      return;
    }

    if (booked.includes(code) || locked.includes(code)) {
      alert("This seat is already unavailable");
      return;
    }

    try {
      await api.post(`/seats/show/${showId}/lock`, null, {
        params: { seatId: seat.id }
      });

      setSelected(prev => [...prev, seat.id]);
      setTotal(prev => prev + seat.price);

    } catch {
      alert("Seat just got locked by another user.");
      loadData();
    }
  }

  const grouped = seats.reduce((acc, s) => {
    acc[s.seatType] = acc[s.seatType] || [];
    acc[s.seatType].push(s);
    return acc;
  }, {});

  Object.values(grouped).forEach(list =>
    list.sort((a, b) => a.rowNo === b.rowNo ? a.colNo - b.colNo : a.rowNo - b.rowNo)
  );

  return (
    <div style={styles.page}>

      {/* Screen Banner */}
      <div style={styles.screenBanner}>SCREEN</div>

      {/* Legend */}
      <div style={styles.legend}>
        <span style={{ ...styles.legendItem, background: "#4a90e2" }}>Selected</span>
        <span style={{ ...styles.legendItem, background: "#f39c12" }}>Locked</span>
        <span style={{ ...styles.legendItem, background: "#c0392b" }}>Booked</span>
        <span style={{ ...styles.legendItem, background: "#d6d6d6", color: "#222" }}>Available</span>
      </div>

      {/* Category Groups */}
      {Object.keys(grouped).map(type => (
        <div key={type} style={styles.categoryBlock}>
          <div style={styles.categoryTitle}>
            {type} – ₹{grouped[type][0].price}
          </div>

          {[...new Set(grouped[type].map(s => s.rowNo))].map(row => (
            <div key={row} style={styles.rowBlock}>
              <div style={styles.rowLabel}>{String.fromCharCode(64 + row)}</div>

              <div style={styles.rowSeats}>
                {grouped[type]
                  .filter(s => s.rowNo === row)
                  .map(s => {
                    const code = s.seatCode.trim();
                    const isBooked = booked.includes(code);
                    const isLocked = locked.includes(code);
                    const isSelf = selected.includes(s.id);

                    return (
                      <div
                        key={s.id}
                        style={{
                          ...styles.seat,
                          ...(isBooked ? styles.booked : {}),
                          ...(isLocked && !isSelf ? styles.locked : {}),
                          ...(isSelf ? styles.selected : {})
                        }}
                        onClick={() => toggle(s)}
                      >
                        {s.colNo}
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      ))}

      {/* FOOTER */}
      <div style={styles.footer}>
        {selected.length === 0 ? (
          <span style={styles.footerText}>Select seats to continue</span>
        ) : (
          <button
            style={styles.continueBtn}
            onClick={() =>
              nav(`/confirm/${showId}?seats=${selected.join(",")}&total=${total}`)
            }
          >
            {selected.length} Seat(s) — ₹{total}
          </button>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ */
/*           INTERNAL CSS         */
/* ------------------------------ */

const styles = {
  page: {
    padding: "20px",
    background: "linear-gradient(135deg, #0b0f2f, #1b294a)",
    minHeight: "100vh",
    color: "white",
    fontFamily: "Poppins, sans-serif",
  },

  screenBanner: {
    textAlign: "center",
    marginBottom: 20,
    padding: "12px 0",
    background: "rgba(255,255,255,0.15)",
    width: "80%",
    marginLeft: "auto",
    marginRight: "auto",
    borderRadius: "20px",
    fontWeight: 700,
    letterSpacing: "2px",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  legend: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: 25,
    flexWrap: "wrap",
  },

  legendItem: {
    padding: "5px 10px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: 600,
    border: "1px solid rgba(255,255,255,0.25)",
  },

  categoryBlock: {
    marginBottom: "35px",
    textAlign: "center",
  },

  categoryTitle: {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "10px",
    color: "white",
  },

  rowBlock: {
    display: "flex",
    alignItems: "center",
    margin: "10px 0",
    justifyContent: "center",
    gap: "20px",
  },

  rowLabel: {
    fontWeight: 700,
    width: "30px",
    textAlign: "right",
    fontSize: "16px",
  },

  rowSeats: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  seat: {
    width: "34px",
    height: "34px",
    borderRadius: "8px",
    background: "#d6d6d6",
    color: "#111",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 700,
    transition: "0.2s",
  },

  selected: {
    background: "#4a90e2",
    color: "#fff",
  },

  booked: {
    background: "#c0392b",
    color: "#fff",
    opacity: 0.65,
    cursor: "not-allowed",
  },

  locked: {
    background: "#f39c12",
    color: "#fff",
    opacity: 0.75,
    cursor: "not-allowed",
  },

  footer: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    background: "rgba(0,0,0,0.45)",
    padding: "12px",
    textAlign: "center",
    backdropFilter: "blur(10px)",
  },

  footerText: { opacity: 0.8 },

  continueBtn: {
    background: "linear-gradient(135deg, #4a90e2, #0066ff)",
    border: "none",
    padding: "14px 22px",
    fontSize: "17px",
    fontWeight: "700",
    letterSpacing: "1px",
    borderRadius: "12px",
    color: "white",
    cursor: "pointer",
  }
};
