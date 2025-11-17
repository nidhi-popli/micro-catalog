import React, { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
import api from "../api";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Design", "Development", "Marketing", "DevOps"];

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/services");
        setServices(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = services.filter((s) => {
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      category === "All" ||
      s.title.toLowerCase().includes(category.toLowerCase()) ||
      s.short.toLowerCase().includes(category.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <h2 style={{ color: "var(--gold)" }}>Services</h2>
      <p style={{ color: "var(--muted)" }}>
        Choose a freelancer service and book directly.
      </p>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, margin: "18px 0", flexWrap: "wrap" }}>
        <input
          className="input"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, maxWidth: 300 }}
        />

        <select
          className="input"
          style={{
            width: 160,
            background: "var(--panel-2)",
            color: "white",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Services Grid */}
      {loading ? (
        <div className="card">Loading services...</div>
      ) : (
        <div className="grid" style={{ marginTop: 12 }}>
          {filtered.length ? (
            filtered.map((s) => <ServiceCard key={s.id} service={s} />)
          ) : (
            <div className="card">No services found.</div>
          )}
        </div>
      )}
    </div>
  );
}
