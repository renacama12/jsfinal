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
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const handleRegistrar = async (e) => {
    e.preventDefault();
    setMensaje("");
    setError("");

    try {
      const response = await fetch("http://localhost:3001/api/pedido", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cliente,
          mesa,
          platillo,
          cantidad: Number(cantidad),
          total: Number(total),
          estado,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Error al registrar el pedido");
        return;
      }

      setMensaje("✅ Pedido registrado correctamente");
      // Opcional: redirigir a la lista de pedidos
      setTimeout(() => navigate("/lista-pedidos"), 1500);

    } catch (error) {
      console.error("Error al conectar con el servidor:", error);
      setError("No se pudo conectar con el servidor. Verifica que esté activo.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <form
        onSubmit={handleRegistrar}
        className="p-4 bg-white rounded shadow"
        style={{ width: "400px" }}
      >
        <h3 className="text-center mb-4">Registrar Pedido</h3>

        {mensaje && <div className="alert alert-success">{mensaje}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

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
            required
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
