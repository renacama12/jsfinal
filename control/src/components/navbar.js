import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const rol = localStorage.getItem("rol");

  const handleLogout = () => {
    localStorage.removeItem("rol");
    navigate("/");
  };

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm px-4"
      style={{
        background: "linear-gradient(90deg, #0d1117, #1f2937)",
        borderBottom: "2px solid #00bcd4",
      }}
    >
      {/* Logo o nombre */}
      <Link
        className="navbar-brand d-flex align-items-center text-light fw-bold"
        to="/dashboard"
        style={{ fontSize: "1.3rem", letterSpacing: "1px" }}
      >
        <img
          src="/logo.png" // <-- reemplaza con la ruta real de tu logo
          alt="Logo"
          width="40"
          height="40"
          className="me-2 rounded-circle border border-info"
        />
        Mariscos Del Mar
      </Link>

      <div className="collapse navbar-collapse justify-content-end">
        <ul className="navbar-nav me-auto"></ul>

        {/* Sección derecha */}
        <div className="d-flex align-items-center">
          {rol ? (
            <>
              <span
                className="text-light me-3"
                style={{
                  fontSize: "0.95rem",
                  background: "rgba(255,255,255,0.1)",
                  padding: "5px 12px",
                  borderRadius: "8px",
                }}
              >
                Rol: <strong className="text-info">{rol}</strong>
              </span>
              <button
                className="btn btn-outline-info btn-sm fw-semibold"
                style={{
                  borderRadius: "10px",
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#00bcd4";
                  e.target.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "transparent";
                  e.target.style.color = "";
                }}
                onClick={handleLogout}
              >
                🚪 Cerrar sesión
              </button>
            </>
          ) : (
            <span className="text-muted">Sin sesión</span>
          )}
        </div>
      </div>
    </nav>
  );
}