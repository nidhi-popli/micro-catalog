import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ display: "grid", gap: 28 }}>
      {/* Hero Section */}
      <div
        className="card"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "50px 20px",
          background: "linear-gradient(180deg, var(--panel-2), #000000)",
        }}
      >
        <h1
          style={{
            color: "var(--gold)",
            fontSize: 44,
            fontWeight: 800,
            marginBottom: 10,
          }}
        >
          Empower Your Freelance Journey
        </h1>
        <p
          style={{
            color: "var(--muted)",
            fontSize: 16,
            maxWidth: 700,
            lineHeight: 1.6,
          }}
        >
          Discover talented freelancers, manage bookings, and grow your business — all in one powerful, elegant platform.  
          From developers to designers, we connect you with the best.
        </p>
        <div style={{ marginTop: 28 }}>
          <Link to="/services">
            <button className="btn" style={{ marginRight: 14 }}>
              Explore Services
            </button>
          </Link>
          <Link to="/register">
            <button className="btn ghost">Join as Freelancer</button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid">
        {[
          {
            icon: "💼",
            title: "Diverse Categories",
            text: "Find experts for design, development, DevOps, marketing, and more.",
          },
          {
            icon: "⚡",
            title: "Instant Booking",
            text: "Book freelancers directly without back-and-forth messaging.",
          },
          {
            icon: "🛡️",
            title: "Secure Payments",
            text: "Protected transactions with transparency and trust.",
          },
          {
            icon: "🌍",
            title: "Work Anywhere",
            text: "Collaborate remotely, globally, and efficiently.",
          },
        ].map((f, i) => (
          <div key={i} className="card" style={{ textAlign: "center", padding: 30 }}>
            <div style={{ fontSize: 36 }}>{f.icon}</div>
            <h3 style={{ color: "var(--gold)", margin: "10px 0 5px" }}>
              {f.title}
            </h3>
            <p style={{ color: "var(--muted)" }}>{f.text}</p>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div
        className="card"
        style={{
          display: "flex",
          justifyContent: "space-around",
          padding: "30px 10px",
          background: "linear-gradient(90deg, #111, var(--panel))",
        }}
      >
        {[
          { label: "Active Freelancers", value: "500+" },
          { label: "Completed Projects", value: "1.2K+" },
          { label: "Happy Clients", value: "800+" },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ color: "var(--gold)", fontSize: 28, fontWeight: 800 }}>
              {stat.value}
            </div>
            <div style={{ color: "var(--muted)", fontSize: 14 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
