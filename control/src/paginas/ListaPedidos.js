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
      console.error("Error al cargar los pedidos:", error);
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
      console.error("Error al actualizar estado:", error);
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
      console.error("Error al eliminar pedido:", error);
      alert("No se pudo eliminar el pedido.");
    }
  };

  if (loading)
    return <div className="text-center mt-5 fs-5">Cargando pedidos...</div>;

  const pedidosFiltrados =
    rol === "administrador"
      ? pedidos
      : pedidos.filter((p) => p.estado !== "Listo");

  // Agrupar pedidos por fecha y cliente
  const agruparPorFechaYCliente = (pedidos) => {
    const grupos = {};
    pedidos.forEach((p) => {
      const fecha = p.fecha || "";
      const cliente = p.cliente || `Mesa ${p.mesa}`;
      const key = `${fecha}_${cliente}`;
      if (!grupos[key]) grupos[key] = [];
      grupos[key].push(p);
    });
    return grupos;
  };

  const combinarPlatos = (pedidosGrupo) => {
    const combinados = {};
    pedidosGrupo.forEach((pedido) => {
      const cliente = pedido.cliente || `Mesa ${pedido.mesa}`;
      if (!combinados[cliente]) combinados[cliente] = [];
      const platos = Array.isArray(pedido.platos)
        ? pedido.platos
        : [
            {
              nombre: pedido.nombre,
              cantidad: pedido.cantidad,
              total: pedido.total,
            },
          ];
      combinados[cliente].push(...platos);
    });
    return combinados;
  };
  const pedidosAgrupados = agruparPorFechaYCliente(pedidosFiltrados);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Lista de Pedidos</h3>
        {rol === "mesero" && (
          <button
            className="btn btn-primary"
            onClick={() => navigate("/nuevo-pedido")}
          >
            + Nuevo Pedido
          </button>
        )}
      </div>

      {/* Lista de pedidos */}
      {Object.entries(pedidosAgrupados).length === 0 ? (
        <div className="alert alert-info text-center">
          No hay pedidos activos en este momento
        </div>
      ) : (
        Object.entries(pedidosAgrupados).map(([key, grupo]) => {
          const primerPedido = grupo[0];
          const fecha = primerPedido.fecha;
          const cliente = primerPedido.cliente || `Mesa ${primerPedido.mesa}`;

          const combinados = combinarPlatos(grupo);
          const platos = combinados[cliente];
          const totalCliente = platos.reduce(
            (sum, p) => sum + (p.total ? Number(p.total) : 0),
            0
          );

          return (
            <div key={key} className="mb-4">
              {fecha && <h5 className="fw-bold mb-2">📅 {fecha}</h5>}

              <div className="row g-3">
                <div className="col-md-6 col-lg-4">
                  <div
                    className="card shadow-sm h-100"
                    style={{
                      borderRadius: "15px",
                      transition: "transform 0.2s, box-shadow 0.2s",
                      cursor: "pointer",
                      background:
                        "linear-gradient(135deg, #cfe1f0ff, #bedef7ff)",
                      borderLeft: "5px solid #1c7ed6",
                      color: "#1c1c1c",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.03)";
                      e.currentTarget.style.boxShadow =
                        "0 10px 20px rgba(0,0,0,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.boxShadow = "";
                    }}
                  >
                    <div className="card-body d-flex flex-column justify-content-between">
                      <div>
                        <h5 className="card-title fw-bold mb-2">{cliente}</h5>

                        {/* Lista de platos */}
                        <table
                          style={{
                            width: "100%",
                            background: "transparent",
                            color: "#1c1c1c",
                            borderCollapse: "collapse",
                            marginBottom: "0",
                          }}
                        >
                          <thead>
                            <tr>
                              <th
                                style={{
                                  textAlign: "left",
                                  borderBottom: "1px solid #1c7ed6",
                                  padding: "4px 0",
                                }}
                              >
                                Producto
                              </th>
                              <th
                                style={{
                                  textAlign: "right",
                                  borderBottom: "1px solid #1c7ed6",
                                  padding: "4px 0",
                                }}
                              >
                                Cantidad
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {platos.map((plato, index) => (
                              <tr key={index}>
                                <td style={{ padding: "2px 0" }}>
                                  {plato.nombre}
                                </td>
                                <td
                                  style={{
                                    padding: "2px 0",
                                    textAlign: "right",
                                  }}
                                >
                                  {plato.cantidad}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>

                        {/* Total */}
                        <p className="mb-2">
                          <strong>Total:</strong> S/ {totalCliente.toFixed(2)}
                        </p>

                        {/* Estado */}
                        <div>
                          <strong>Estado:</strong>{" "}
                          {rol === "cocinero" ? (
                            <select
                              className="form-select form-select-sm"
                              value={grupo[0].estado}
                              onChange={(e) =>
                                cambiarEstado(grupo[0].id, e.target.value)
                              }
                            >
                              <option>Pendiente</option>
                              <option>En preparación</option>
                              <option>Listo</option>
                            </select>
                          ) : (
                            <span
                              className={`badge ${
                                grupo[0].estado === "Pendiente"
                                  ? "bg-warning"
                                  : grupo[0].estado === "Listo"
                                  ? "bg-success"
                                  : "bg-info"
                              }`}
                            >
                              {grupo[0].estado}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Botón eliminar */}
                      <div className="mt-3 d-flex justify-content-end gap-2">
                        {rol !== "administrador" && (
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => eliminarPedido(grupo[0].id)}
                          >
                            Eliminar
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
