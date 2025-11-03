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

  return (
    <div className="container text-center mt-5">
      <h2>Panel Principal ({rol?.toUpperCase()})</h2>
      <p>Selecciona una opción:</p>

      <div className="d-flex flex-column gap-3 align-items-center mt-4">
        {/* 🔸 MESERO */}
        {(rol === "mesero" || rol === "admin") && (
          <>
            <button
              className="btn btn-success w-50"
              onClick={() => navigate("/nuevo-pedido")}
            >
               Registrar Pedido
            </button>
            <button
              className="btn btn-info w-50"
              onClick={() => navigate("/lista-pedidos")}
            >
               Ver Pedidos
            </button>
          </>
        )}

        {/* 🔸 COCINERO */}
        {rol === "cocinero" && (
          <button
            className="btn btn-warning w-50"
            onClick={() => navigate("/lista-pedidos")}
          >
             Pedidos Pendientes
          </button>
        )}

        {/* 🔸 ADMIN */}
        {rol === "admin" && (
          <>
            <button
              className="btn btn-secondary w-50"
              onClick={() => navigate("/productos")}
            >
              Gestión de Productos
            </button>
            <button
              className="btn btn-secondary w-50"
              onClick={() => navigate("/inventario")}
            >
               Inventario
            </button>
            <button
              className="btn btn-secondary w-50"
              onClick={() => navigate("/reportes")}
            >
               Reportes
            </button>
          </>
        )}

        <button className="btn btn-danger w-50" onClick={logout}>
           Cerrar Sesión
        </button>
      </div>
    </div>
  );
}

export default Dashboard;