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
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/dashboard">
        RestauranteApp
      </Link>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          {/* MESERO */}
          {rol === "mesero" && (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/nuevo-pedido">
                  Registrar Pedido
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/lista-pedidos">
                  Lista de Pedidos
                </Link>
              </li>
            </>
          )}

          {/* COCINERO */}
          {rol === "cocinero" && (
            <li className="nav-item">
              <Link className="nav-link" to="/lista-pedidos">
                Pedidos Pendientes
              </Link>
            </li>
          )}

          {/* ADMINISTRADOR */}
          {rol === "admin" && (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/productos">
                  Productos
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/inventario">
                  Inventario
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/reportes">
                  Reportes
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/lista-pedidos">
                  Lista de Pedidos
                </Link>
              </li>
            </>
          )}
        </ul>

        {/* Sección derecha */}
        <div className="d-flex align-items-center">
          {rol ? (
            <>
              <span className="text-light me-3">
                Rol: <strong>{rol}</strong>
              </span>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={handleLogout}
              >
                Cerrar sesión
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