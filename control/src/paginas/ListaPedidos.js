import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ListaPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const API_URL = "http://localhost:3001/api/pedido";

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

  // Cambiar estado del pedido (actualiza en la BD)
  const cambiarEstado = async (id, nuevoEstado) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: nuevoEstado }),
      });

      if (!response.ok) throw new Error("Error al actualizar estado");
      const updated = await response.json();

      // Actualizamos el estado local sin recargar
      setPedidos((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    } catch (error) {
      console.error("❌ Error al actualizar estado:", error);
      alert("No se pudo actualizar el estado del pedido.");
    }
  };

  // Eliminar pedido de la BD
  const eliminarPedido = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este pedido?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Error al eliminar pedido");

      // Quita el pedido de la lista local
      setPedidos((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error("❌ Error al eliminar pedido:", error);
      alert("No se pudo eliminar el pedido.");
    }
  };

  if (loading) return <div className="text-center mt-5">Cargando pedidos...</div>;

  return (
    <div className="container mt-4">
      <h3>Lista de Pedidos</h3>
      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/nuevo-pedido")}
      >
        + Nuevo Pedido
      </button>

      {pedidos.length === 0 ? (
        <div className="alert alert-info">No hay pedidos registrados</div>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Cliente</th>
              <th>Mesa</th>
              <th>Platillo</th>
              <th>Cantidad</th>
              <th>Total (S/)</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((pedido) => (
              <tr key={pedido.id}>
                <td>{pedido.cliente}</td>
                <td>{pedido.mesa}</td>
                <td>{pedido.platillo}</td>
                <td>{pedido.cantidad}</td>
                <td>{Number(pedido.total).toFixed(2)}</td>
                <td>
                  <select
                    className="form-select"
                    value={pedido.estado}
                    onChange={(e) => cambiarEstado(pedido.id, e.target.value)}
                  >
                    <option>Pendiente</option>
                    <option>En preparación</option>
                    <option>Listo</option>
                    <option>Entregado</option>
                  </select>
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => eliminarPedido(pedido.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
