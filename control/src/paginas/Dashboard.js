import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Dashboard() {
  const navigate = useNavigate();
  const rol = localStorage.getItem("rol");

  const logout = () => {
    localStorage.removeItem("rol");
    navigate("/");
  };

  // Configuración de opciones según el rol
  const opcionesPorRol = {
    admin: [
      { titulo: "Gestión de Pedidos", icono: "📦", color: "primary", ruta: "/gestion" },
      { titulo: "Gestión de Productos", icono: "🍽️", color: "success", ruta: "/productos" },
      { titulo: "Inventario", icono: "📋", color: "warning", ruta: "/inventario" },
      { titulo: "Reportes", icono: "📊", color: "info", ruta: "/reportes" },
      { titulo: "Usuarios", icono: "👥", color: "secondary", ruta: "/usuarios" },
    ],
    mesero: [
      { titulo: "Registrar Pedido", icono: "🧾", color: "success", ruta: "/nuevo-pedido" },
      { titulo: "Ver Pedidos", icono: "📄", color: "info", ruta: "/lista-pedidos" },
    ],
    cocinero: [
      { titulo: "Pedidos Pendientes", icono: "🍳", color: "warning", ruta: "/lista-pedidos" },
    ],
  };

const opciones = opcionesPorRol[rol === "administrador" ? "admin" : rol] || [];

  return (
    <div className="container mt-5 text-center">
      <h2 className="mb-4 fw-bold">Panel Principal ({rol?.toUpperCase()})</h2>
      <p className="mb-4">Selecciona una opción para continuar:</p>

      <div className="row justify-content-center">
        {opciones.map((op, index) => (
          <div key={index} className="col-md-4 mb-4">
            <div
              className={`card border-${op.color} shadow-sm`}
              style={{
                cursor: "pointer",
                transition: "0.3s",
                borderWidth: "2px",
              }}
              onClick={() => navigate(op.ruta)}
            >
              <div className={`card-body text-${op.color}`}>
                <h1>{op.icono}</h1>
                <h5 className="card-title mt-2 fw-bold">{op.titulo}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="btn btn-danger btn-lg mt-4" onClick={logout}>
        🚪 Cerrar Sesión
      </button>
    </div>
  );
}

export default Dashboard;