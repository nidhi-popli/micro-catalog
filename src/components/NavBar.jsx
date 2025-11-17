import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav className="nav">
      <div className="brand">
        <div className="logo">MC</div>
        <div>
          MicroCatalog
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>
            Freelancer Marketplace
          </div>
        </div>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/profile">Profile</Link>
        {!token ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">
              <button className="btn">Sign up</button>
            </Link>
          </>
        ) : (
          <button onClick={logout} className="btn ghost">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
