import React, { useEffect, useState } from "react";
import api from "../api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const resU = await api.get("/auth/me");
        setUser(resU.data);
        const resB = await api.get("/bookings");
        setBookings(resB.data);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div>
      <div className="card">
        <h2 style={{ color: "var(--gold)" }}>Your Profile</h2>
        {user ? (
          <>
            <div style={{ color: "var(--muted)" }}>Name: {user.name}</div>
            <div style={{ color: "var(--muted)" }}>Email: {user.email}</div>
          </>
        ) : (
          <div>Loading...</div>
        )}
      </div>

      <div style={{ marginTop: 16 }} className="card">
        <h3 style={{ color: "var(--gold)" }}>Your Bookings</h3>
        {bookings.length ? (
          bookings.map((b) => (
            <div
              key={b.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px 0",
                borderBottom: "1px dashed rgba(255,255,255,0.03)",
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{b.serviceTitle}</div>
                <div style={{ color: "var(--muted)" }}>
                  {new Date(b.scheduledAt).toLocaleString()}
                </div>
              </div>
              <div style={{ color: "var(--muted)" }}>{b.status}</div>
            </div>
          ))
        ) : (
          <div>No bookings yet</div>
        )}
      </div>
    </div>
  );
}
