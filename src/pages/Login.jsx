import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/profile");
    } catch (err) {
      console.error(err);
      alert("Login failed. Please check credentials.");
    }
  }

  return (
    <div className="card">
      <h2 style={{ color: "var(--gold)" }}>Login</h2>
      <form className="form" onSubmit={onSubmit}>
        <div>
          <label className="label">Email</label>
          <input
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="label">Password</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn" type="submit">
            Sign in
          </button>
          <Link to="/register">
            <button type="button" className="btn ghost">
              Create account
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
}
