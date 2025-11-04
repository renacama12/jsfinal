import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function GestionPedido() {
  const navigate = useNavigate();

  const [cliente, setCliente] = useState("");
  const [mesa, setMesa] = useState("");
  const [platillo, setPlatillo] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [total, setTotal] = useState(0);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  // Productos obtenidos del backend
  const [productos, setProductos] = useState([]);

  // Traer productos de la API
  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/productos");
        if (!response.ok) throw new Error("Error al cargar productos");
        const data = await response.json();
        setProductos(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los productos.");
      }
    };
    fetchProductos();
  }, []);

  // Actualizar total cuando cambia cantidad o platillo
  useEffect(() => {
    const productoSeleccionado = productos.find((p) => p.nombre === platillo);
    if (productoSeleccionado) {
      setTotal(productoSeleccionado.precio * cantidad);
    } else {
      setTotal(0);
    }
  }, [platillo, cantidad, productos]);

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
          estado: "Pendiente",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Error al registrar el pedido");
        return;
      }

      setMensaje("✅ Pedido registrado correctamente");
      setTimeout(() => navigate("/lista-pedidos"), 1500);
    } catch (err) {
      console.error(err);
      setError("No se pudo conectar con el servidor.");
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{ background: "linear-gradient(135deg, #e0e7ff, #fef3c7)" }}
    >
      <div
        className="card shadow-lg border-0"
        style={{
          width: "420px",
          borderRadius: "20px",
          backgroundColor: "white",
        }}
      >
        <div className="card-body p-4">
          <h3 className="text-center mb-4 fw-bold">Registrar Pedido</h3>

          {mensaje && (
            <div className="alert alert-success text-center py-2">
              {mensaje}
            </div>
          )}
          {error && (
            <div className="alert alert-danger text-center py-2">{error}</div>
          )}

          <form onSubmit={handleRegistrar}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Cliente</label>
              <input
                type="text"
                className="form-control form-control-lg"
                value={cliente}
                onChange={(e) => setCliente(e.target.value)}
                required
                style={{ borderRadius: "10px" }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Mesa</label>
              <input
                type="text"
                className="form-control form-control-lg"
                value={mesa}
                onChange={(e) => setMesa(e.target.value)}
                required
                style={{ borderRadius: "10px" }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Platillo</label>
              <select
                className="form-select form-select-lg"
                value={platillo}
                onChange={(e) => setPlatillo(e.target.value)}
                required
                style={{ borderRadius: "10px" }}
              >
                <option value="">Selecciona un platillo</option>
                {productos
                  .filter((p) => p.disponible) // SOLO los disponibles
                  .map((p) => (
                    <option key={p.id} value={p.nombre}>
                      {p.nombre} - S/ {p.precio.toFixed(2)}
                    </option>
                  ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Cantidad</label>
              <input
                type="number"
                className="form-control form-control-lg"
                value={cantidad}
                min={1}
                onChange={(e) => setCantidad(Number(e.target.value))}
                required
                style={{ borderRadius: "10px" }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Total (S/)</label>
              <input
                type="number"
                className="form-control form-control-lg"
                value={total.toFixed(2)}
                readOnly
                style={{
                  borderRadius: "10px",
                  backgroundColor: "#f3f4f6",
                  color: "#4b5563",
                }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Estado</label>
              <input
                type="text"
                className="form-control form-control-lg"
                value="Pendiente"
                readOnly
                style={{
                  borderRadius: "10px",
                  backgroundColor: "#f3f4f6",
                  color: "#4b5563",
                }}
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-100 py-2 mt-2 shadow-sm"
              style={{
                borderRadius: "10px",
                fontWeight: "600",
                background: "linear-gradient(135deg, #10b981, #047857)",
                border: "none",
              }}
            >
              Guardar Pedido
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
