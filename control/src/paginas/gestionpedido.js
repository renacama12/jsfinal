import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function GestionPedido() {
  const navigate = useNavigate();
  const [cliente, setCliente] = useState("");
  const [mesa, setMesa] = useState("");
  const [platillo, setPlatillo] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [total, setTotal] = useState("");
  const [estado, setEstado] = useState("Pendiente");

  const getPedidos = () => {
    const raw = localStorage.getItem("pedidos");
    return raw ? JSON.parse(raw) : [];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const pedidos = getPedidos();
    const nuevo = {
      id: Date.now(),
      cliente,
      mesa,
      platillo,
      cantidad: Number(cantidad),
      total: Number(total) || 0,
      estado,
    };
    pedidos.unshift(nuevo);
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
    alert("✅ Pedido registrado correctamente");
    navigate("/lista-pedidos");
  };

  return (
    <div className="container mt-4">
      <h3>Registrar Pedido</h3>
      <form
        onSubmit={handleSubmit}
        className="mt-3 p-3 border rounded bg-light"
        style={{ maxWidth: 600 }}
      >
        <div className="mb-3">
          <label className="form-label">Cliente</label>
          <input
            type="text"
            className="form-control"
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Mesa</label>
          <input
            type="text"
            className="form-control"
            value={mesa}
            onChange={(e) => setMesa(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Platillo</label>
          <input
            type="text"
            className="form-control"
            value={platillo}
            onChange={(e) => setPlatillo(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Cantidad</label>
          <input
            type="number"
            className="form-control"
            value={cantidad}
            min={1}
            onChange={(e) => setCantidad(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Total (S/)</label>
          <input
            type="number"
            className="form-control"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Estado</label>
          <select
            className="form-select"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option>Pendiente</option>
            <option>En preparación</option>
            <option>Listo</option>
            <option>Entregado</option>
          </select>
        </div>

        <button type="submit" className="btn btn-success w-100">
          Guardar Pedido
        </button>
      </form>
    </div>
  );
}
