import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Dashboard() {
  const navigate = useNavigate();
  const rol = localStorage.getItem("rol");

  const opcionesPorRol = {
    admin: [
      { titulo: "Gestión de Pedidos", icono: "📦", color: "#6366f1", ruta: "/lista-pedidos" },
      { titulo: "Gestión de Productos", icono: "🍽️", color: "#10b981", ruta: "/productos" },
      { titulo: "Inventario", icono: "📋", color: "#f59e0b", ruta: "/inventario" },
      { titulo: "Reportes", icono: "📊", color: "#0ea5e9", ruta: "/reportes" },
      { titulo: "Usuarios", icono: "👥", color: "#6b7280", ruta: "/usuario" },
    ],
    mesero: [
      { titulo: "Registrar Pedido", icono: "🧾", color: "#10b981", ruta: "/nuevo-pedido" },
      { titulo: "Ver Pedidos", icono: "📄", color: "#0ea5e9", ruta: "/lista-pedidos" },
    ],
    cocinero: [
      { titulo: "Pedidos Pendientes", icono: "🍳", color: "#f59e0b", ruta: "/lista-pedidos" },
    ],
  };

  const opciones = opcionesPorRol[rol === "administrador" ? "admin" : rol] || [];

  return (
    <div
      className="container-fluid min-vh-100 d-flex flex-column align-items-center py-5"
      style={{
        background: "linear-gradient(135deg, #e0e7ff, #fef3c7)",
      }}
    >
      <h2 className="mb-4 fw-bold text-dark">{`Panel Principal (${rol?.toUpperCase()})`}</h2>
      <p className="mb-5 text-muted">Selecciona una opción para continuar:</p>

      <div className="row justify-content-center w-100 px-3">
        {opciones.map((op, index) => (
          <div key={index} className="col-sm-6 col-md-4 col-lg-3 mb-4">
            <div
              className="card shadow-lg text-white"
              style={{
                cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s",
                background: `linear-gradient(135deg, ${op.color}88, ${op.color}cc)`,
                borderRadius: "20px",
                height: "180px",
              }}
              onClick={() => navigate(op.ruta)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.1)";
              }}
            >
              <div className="card-body d-flex flex-column align-items-center justify-content-center h-100">
                <div style={{ fontSize: "3.5rem", marginBottom: "10px" }}>{op.icono}</div>
                <h5
                  className="card-title text-center fw-bold text-uppercase"
                  style={{ letterSpacing: "0.5px" }}
                >
                  {op.titulo}
                </h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
