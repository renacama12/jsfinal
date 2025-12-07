import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function GestionPedido() {
  const navigate = useNavigate();

  const [cliente, setCliente] = useState("");
  const [mesa, setMesa] = useState("");
  const [productos, setProductos] = useState([]);
  const [items, setItems] = useState([
    { tipo: "Plato", producto: "", cantidad: 1, precio: 0 },
  ]);
  const [total, setTotal] = useState(0);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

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

  // Calcular total general
  useEffect(() => {
    const totalGeneral = items.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );
    setTotal(totalGeneral);
  }, [items]);

  // Actualizar ítem
  const actualizarItem = (index, campo, valor) => {
    const nuevos = [...items];
    if (campo === "producto") {
      const productoSel = productos.find((p) => p.nombre === valor);
      nuevos[index].producto = valor;
      nuevos[index].precio = productoSel ? productoSel.precio : 0;
      nuevos[index].tipo = productoSel?.tipo || "Plato";
    } else if (campo === "cantidad") {
      nuevos[index].cantidad = Number(valor);
    } else {
      nuevos[index][campo] = valor;
    }
    setItems(nuevos);
  };

  // Agregar nuevo ítem
  const agregarItem = () => {
    setItems([
      ...items,
      { tipo: "Plato", producto: "", cantidad: 1, precio: 0 },
    ]);
  };

  // Eliminar ítem
  const eliminarItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // Registrar pedido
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
          productos: items.map((i) => ({
            producto: i.producto,
            cantidad: i.cantidad,
            precio: i.precio,
            tipo: i.tipo,
          })),
          total,
          estado: "Pendiente",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Error al registrar el pedido");
        return;
      }

      setMensaje("Pedido registrado correctamente");
      setTimeout(() => navigate("/lista-pedidos"), 1500);
    } catch (err) {
      console.error(err);
      setError("No se pudo conectar con el servidor.");
    }
  };

  const platos = productos.filter((p) => p.tipo === "Plato" && p.disponible);
  const bebidas = productos.filter((p) => p.tipo === "Bebida" && p.disponible);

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

            <h5 className="fw-bold mt-3">Productos</h5>

            {items.map((item, index) => (
              <div
                key={index}
                className="border p-3 mb-3 rounded"
                style={{ backgroundColor: "#f9fafb" }}
              >
                <div className="mb-2">
                  <label className="form-label fw-semibold">Tipo</label>
                  <select
                    className="form-select"
                    value={item.tipo}
                    onChange={(e) =>
                      actualizarItem(index, "tipo", e.target.value)
                    }
                  >
                    <option value="Plato">Plato</option>
                    <option value="Bebida">Bebida</option>
                  </select>
                </div>

                <div className="mb-2">
                  <label className="form-label fw-semibold">Producto</label>
                  <select
                    className="form-select"
                    value={item.producto}
                    onChange={(e) =>
                      actualizarItem(index, "producto", e.target.value)
                    }
                    required
                  >
                    <option value="">Seleccione...</option>
                    {(item.tipo === "Plato" ? platos : bebidas).map((p) => (
                      <option key={p.id} value={p.nombre}>
                        {p.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-2">
                  <label className="form-label fw-semibold">Cantidad</label>
                  <input
                    type="number"
                    className="form-control"
                    value={item.cantidad}
                    min="1"
                    onChange={(e) =>
                      actualizarItem(index, "cantidad", e.target.value)
                    }
                  />
                </div>

                <div className="d-flex justify-content-between align-items-center">
                  <p className="m-0">
                    Subtotal:{" "}
                    <strong>
                      S/ {(item.precio * item.cantidad).toFixed(2)}
                    </strong>
                  </p>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => eliminarItem(index)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-secondary w-100 mb-3"
              onClick={agregarItem}
            >
              + Agregar producto
            </button>

            <div className="mb-3 text-end">
              <h5 className="fw-bold">
                Total general:{" "}
                <span className="text-success">S/ {total.toFixed(2)}</span>
              </h5>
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
