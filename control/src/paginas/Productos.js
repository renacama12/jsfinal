import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [nuevo, setNuevo] = useState({
    nombre: "",
    precio: "",
    tipo: "",
    disponible: true,
  });
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);

  const [editarProducto, setEditarProducto] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const API_URL = "http://localhost:3001/api/productos";

  // Cargar productos
  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setProductos(data);
      } catch (error) {
        console.error("Error al obtener productos:", error);
      } finally {
        setCargando(false);
      }
    };
    fetchProductos();
  }, []);

  // Agregar producto
  const agregarProducto = async (e) => {
    e.preventDefault();

    if (!nuevo.nombre || nuevo.precio === "") {
      alert("Completa los campos");
      return;
    }

    const productoEnviar = {
      ...nuevo,
      precio: parseFloat(nuevo.precio), // Convertir precio a número
    };

    console.log("Enviando producto:", productoEnviar);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productoEnviar),
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje(`Producto agregado correctamente`);
        setNuevo({ nombre: "", precio: "", tipo: "", disponible: true });
        setProductos([
          ...productos,
          { ...productoEnviar, id: data.id || productos.length + 1 },
        ]);
      } else {
        alert(data.error || "Error al agregar producto");
      }
    } catch (error) {
      console.error("Error al agregar producto:", error);
      alert("Ocurrió un error al conectar con el servidor");
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  // Eliminar producto
  const eliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProductos(productos.filter((p) => p.id !== id));
        setMensaje("Producto eliminado");
      }
    } catch (error) {
      console.error("Error al eliminar:", error);
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  // Actualizar disponibilidad
  const actualizarDisponibilidad = async (id, nuevoValor) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ disponible: nuevoValor }),
      });
      if (res.ok) {
        setProductos(
          productos.map((p) =>
            p.id === id ? { ...p, disponible: nuevoValor } : p
          )
        );
        setMensaje("Disponibilidad actualizada");
      }
    } catch (error) {
      console.error("Error al actualizar disponibilidad:", error);
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  // Abrir modal para actualizar
  const abrirModal = (producto) => {
    setEditarProducto({ ...producto });
    setModalVisible(true);
  };

  // Guardar cambios desde modal
  const guardarCambios = async () => {
    try {
      const res = await fetch(`${API_URL}/${editarProducto.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editarProducto),
      });

      if (res.ok) {
        setProductos(
          productos.map((p) =>
            p.id === editarProducto.id ? editarProducto : p
          )
        );
        setMensaje(
          `Producto "${editarProducto.nombre}" actualizado correctamente`
        );
        setModalVisible(false);
      } else {
        alert("Error al actualizar producto");
      }
    } catch (error) {
      console.error("Error al actualizar:", error);
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  if (cargando)
    return <div className="text-center mt-5">Cargando productos...</div>;

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">Gestión de Productos / Menú</h3>

      {mensaje && (
        <div className="alert alert-success py-2 mt-2 text-center">
          {mensaje}
        </div>
      )}

      {/* FORMULARIO */}
      <form className="row g-3 mb-4" onSubmit={agregarProducto}>
        <div className="col-md-5">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Nombre del plato o bebida"
            value={nuevo.nombre}
            onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
            style={{ borderRadius: "10px" }}
          />
        </div>
        <div className="col-md-3">
          <input
            type="number"
            className="form-control form-control-lg"
            placeholder="Precio"
            value={nuevo.precio}
            onChange={(e) => setNuevo({ ...nuevo, precio: e.target.value })}
            style={{ borderRadius: "10px" }}
          />
        </div>
        <div className="col-md-2">
          <select
            className="form-select form-select-lg"
            value={nuevo.tipo}
            onChange={(e) => setNuevo({ ...nuevo, tipo: e.target.value })}
            style={{ borderRadius: "10px" }}
          >
            <option value="">Seleccione tipo...</option>
            <option value="Plato">Plato</option>
            <option value="Bebida">Bebida</option>
          </select>
        </div>
        <div className="col-md-2 d-flex align-items-center">
          <input
            type="checkbox"
            className="form-check-input me-2"
            checked={nuevo.disponible}
            onChange={(e) =>
              setNuevo({ ...nuevo, disponible: e.target.checked })
            }
          />
          <label className="form-check-label">Disponible</label>
        </div>
        <div className="col-md-2">
          <button
            type="submit"
            className="btn btn-success w-100 shadow-sm"
            style={{ borderRadius: "10px", fontWeight: "600" }}
          >
            Agregar
          </button>
        </div>
      </form>

      {/* TABLA */}
      <div className="table-responsive">
        <table
          className="table text-center align-middle"
          style={{
            borderRadius: "15px",
            overflow: "hidden",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            backgroundColor: "#e0f7ff",
            borderCollapse: "separate",
            borderSpacing: "0",
          }}
        >
          <thead
            style={{
              background: "linear-gradient(135deg, #74c0fc, #339af0)",
              color: "#fff",
            }}
          >
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Tipo</th>
              <th>Disponibilidad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td style={{ backgroundColor: "#e0f7ff" }}>{p.nombre}</td>
                <td style={{ backgroundColor: "#e0f7ff" }}>S/ {p.precio}</td>
                <td style={{ backgroundColor: "#e0f7ff" }}>{p.tipo}</td>
                <td style={{ backgroundColor: "#e0f7ff" }}>
                  <select
                    className="form-select form-select-sm"
                    value={p.disponible ? "true" : "false"}
                    onChange={(e) =>
                      actualizarDisponibilidad(p.id, e.target.value === "true")
                    }
                  >
                    <option value="true">Disponible</option>
                    <option value="false">No disponible</option>
                  </select>
                </td>
                <td style={{ backgroundColor: "#e0f7ff" }}>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => abrirModal(p)}
                  >
                    Actualizar
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => eliminar(p.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {modalVisible && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Actualizar Producto</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setModalVisible(false)}
                ></button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-3"
                  value={editarProducto.nombre}
                  onChange={(e) =>
                    setEditarProducto({
                      ...editarProducto,
                      nombre: e.target.value,
                    })
                  }
                />
                <input
                  type="number"
                  className="form-control"
                  value={editarProducto.precio}
                  onChange={(e) =>
                    setEditarProducto({
                      ...editarProducto,
                      precio: e.target.value,
                    })
                  }
                />
                <select
                  className="form-select mt-3"
                  value={editarProducto.tipo}
                  onChange={(e) =>
                    setEditarProducto({
                      ...editarProducto,
                      tipo: e.target.value,
                    })
                  }
                >
                  <option value="Plato">Plato</option>
                  <option value="Bebida">Bebida</option>
                </select>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalVisible(false)}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={guardarCambios}
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
