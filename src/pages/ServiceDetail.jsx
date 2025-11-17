import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

export default function ServiceDetail() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/services/${id}`);
        setService(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <div className="card">Loading...</div>;
  if (!service) return <div className="card">Service not found.</div>;

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 20 }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ color: "var(--gold)" }}>{service.title}</h2>
          <p style={{ color: "var(--muted)" }}>{service.description}</p>
          <div style={{ marginTop: 16 }}>
            <Link to={`/booking/${service.id}`}>
              <button className="btn">Book Now</button>
            </Link>
          </div>
        </div>
        <aside style={{ width: 240 }}>
          <div
            style={{
              padding: 12,
              borderRadius: 10,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.02), transparent)",
            }}
          >
            <div style={{ fontSize: 14, color: "var(--muted)" }}>Price</div>
            <div className="price" style={{ fontSize: 22 }}>
              ₹{service.price}
            </div>
            <div style={{ marginTop: 10 }} className="service-desc">
              {service.short}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
