import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ListaPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const API_URL = "http://localhost:3001/api/pedido";
  const rol = localStorage.getItem("rol");

  // Obtener pedidos del backend
  const fetchPedidos = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Error al obtener pedidos");
      const data = await response.json();
      setPedidos(data);
    } catch (error) {
      console.error("❌ Error al cargar los pedidos:", error);
      alert("Error al cargar los pedidos. Verifica el servidor.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPedidos();
  }, []);

  const cambiarEstado = async (id, nuevoEstado) => {
    if (rol !== "cocinero" && rol !== "admin") return;
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: nuevoEstado }),
      });
      if (!response.ok) throw new Error("Error al actualizar estado");
      const updated = await response.json();
      setPedidos((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    } catch (error) {
      console.error("❌ Error al actualizar estado:", error);
      alert("No se pudo actualizar el estado del pedido.");
    }
  };

  const eliminarPedido = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este pedido?")) return;
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Error al eliminar pedido");
      setPedidos((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error("❌ Error al eliminar pedido:", error);
      alert("No se pudo eliminar el pedido.");
    }
  };

  if (loading)
    return <div className="text-center mt-5 fs-5">Cargando pedidos...</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Lista de Pedidos</h3>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/nuevo-pedido")}
        >
          + Nuevo Pedido
        </button>
      </div>

      {pedidos.length === 0 ? (
        <div className="alert alert-info text-center">No hay pedidos registrados</div>
      ) : (
        <div className="row g-3">
          {pedidos.map((pedido) => (
            <div key={pedido.id} className="col-md-6 col-lg-4">
              <div
                className="card shadow-sm h-100"
                style={{
                  borderRadius: "15px",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "pointer",
                  background: "linear-gradient(135deg, #cfe1f0ff, #bedef7ff)", // Fondo celeste degradado
                  borderLeft: "5px solid #1c7ed6", // Línea celeste a la izquierda
                  color: "#1c1c1c",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h5 className="card-title fw-bold mb-2">{pedido.cliente}</h5>
                    <p className="mb-1">
                      <strong>Mesa:</strong> {pedido.mesa}
                    </p>
                    <p className="mb-1">
                      <strong>Platillo:</strong> {pedido.platillo}
                    </p>
                    <p className="mb-1">
                      <strong>Cantidad:</strong> {pedido.cantidad}
                    </p>
                    <p className="mb-2">
                      <strong>Total:</strong> S/ {Number(pedido.total).toFixed(2)}
                    </p>
                    <div>
                      <strong>Estado:</strong>{" "}
                      {rol === "cocinero" ? (
                        <select
                          className="form-select form-select-sm"
                          value={pedido.estado}
                          onChange={(e) =>
                            cambiarEstado(pedido.id, e.target.value)
                          }
                        >
                          <option>Pendiente</option>
                          <option>En preparación</option>
                          <option>Listo</option>
                          <option>Entregado</option>
                        </select>
                      ) : (
                        <span
                          className={`badge ${
                            pedido.estado === "Pendiente"
                              ? "bg-warning"
                              : pedido.estado === "Listo"
                              ? "bg-success"
                              : "bg-info"
                          }`}
                        >
                          {pedido.estado}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 d-flex justify-content-end gap-2">
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => eliminarPedido(pedido.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
