import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

export default function Booking() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/services/${id}`);
        setService(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const payload = { serviceId: id, scheduledAt: date, notes };
      await api.post("/bookings", payload);
      alert("Booked successfully!");
      navigate("/profile");
    } catch (err) {
      console.error(err);
      alert("Booking failed: " + (err.response?.data?.message || err.message));
    }
  }

  if (!service) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <h2 style={{ color: "var(--gold)" }}>Book: {service.title}</h2>
      <form className="form" onSubmit={handleSubmit}>
        <div>
          <label className="label">Pick date & time</label>
          <input
            className="input"
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="label">Notes (optional)</label>
          <textarea
            className="input"
            rows="4"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn" type="submit">
            Confirm Booking
          </button>
          <button
            className="btn ghost"
            type="button"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
