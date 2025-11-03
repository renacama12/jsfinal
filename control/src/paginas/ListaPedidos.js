import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ListaPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    const raw = localStorage.getItem("pedidos");
    setPedidos(raw ? JSON.parse(raw) : []);
  }, []);

  const eliminarPedido = (id) => {
    const filtrados = pedidos.filter((p) => p.id !== id);
    localStorage.setItem("pedidos", JSON.stringify(filtrados));
    setPedidos(filtrados);
  };

  const cambiarEstado = (id, nuevoEstado) => {
    const actualizados = pedidos.map((p) =>
      p.id === id ? { ...p, estado: nuevoEstado } : p
    );
    localStorage.setItem("pedidos", JSON.stringify(actualizados));
    setPedidos(actualizados);
  };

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
                <td>{pedido.total.toFixed(2)}</td>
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