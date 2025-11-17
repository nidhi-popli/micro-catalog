import React from "react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
  return (
    <div
      className="card"
      style={{
        background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
        border: "1px solid rgba(255, 255, 255, 0.05)",
        borderRadius: "12px",
        padding: "20px",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      {/* Title and Description */}
      <div style={{ marginBottom: 12 }}>
        <div
          className="service-title"
          style={{
            fontSize: "18px",
            fontWeight: 700,
            color: "var(--gold)",
            marginBottom: "6px",
          }}
        >
          {service.title}
        </div>
        <div
          className="service-desc"
          style={{
            color: "rgba(255,255,255,0.75)",
            fontSize: "14px",
            lineHeight: "1.4",
          }}
        >
          {service.short}
        </div>
      </div>

      {/* Extra Info Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        {/* Mock Rating */}
        <div style={{ color: "var(--gold-dark)", fontSize: "13px" }}>
          ⭐ {Math.floor(Math.random() * 2) + 4}.0 / 5
        </div>

        {/* Delivery Time (Mock) */}
        <div
          style={{
            fontSize: "12px",
            background: "rgba(255,255,255,0.06)",
            borderRadius: "6px",
            padding: "4px 8px",
            color: "var(--muted)",
          }}
        >
          ⏱️ {Math.floor(Math.random() * 4) + 2} days delivery
        </div>
      </div>

      {/* Price + Button */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <div className="price" style={{ fontSize: "18px", fontWeight: 800 }}>
          ₹{service.price}
        </div>
        <Link to={`/services/${service.id}`} style={{ textDecoration: "none" }}>
          <button
            className="btn"
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}
