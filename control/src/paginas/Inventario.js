import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Inventario() {
  const [insumos, setInsumos] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: "", cantidad: 0 });
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);
  const API_URL = "http://localhost:3001/api/insumo";

  // Cargar insumos desde el backend
  useEffect(() => {
    const fetchInsumos = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setInsumos(data);
      } catch (error) {
        console.error("Error al obtener insumos:", error);
      } finally {
        setCargando(false);
      }
    };
    fetchInsumos();
  }, []);

  // Agregar nuevo insumo
  const agregarInsumo = async (e) => {
    e.preventDefault();
    if (!nuevo.nombre) {
      alert("Completa el nombre del insumo");
      return;
    }
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevo),
      });
      const data = await res.json();
      if (res.ok) {
        setMensaje("✅ Insumo agregado correctamente");
        setNuevo({ nombre: "", cantidad: 0 });
        setInsumos([...insumos, { ...nuevo, id: data.id }]);
      } else {
        alert(data.error || "Error al agregar insumo");
      }
    } catch (error) {
      console.error("Error al agregar insumo:", error);
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  // Actualizar cantidad
  const actualizarCantidad = async (id, cantidad) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cantidad: Number(cantidad) }),
      });
      if (res.ok) {
        const actualizado = insumos.map((i) =>
          i.id === id ? { ...i, cantidad: Number(cantidad) } : i
        );
        setInsumos(actualizado);
        setMensaje("🔄 Cantidad actualizada correctamente");
      }
    } catch (error) {
      console.error("Error al actualizar cantidad:", error);
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  // Eliminar insumo
  const eliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este insumo?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (res.ok) {
        setInsumos(insumos.filter((i) => i.id !== id));
        setMensaje("🗑️ Insumo eliminado");
      }
    } catch (error) {
      console.error("Error al eliminar:", error);
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  // Actualizar valor local al escribir en input
  const handleCantidadChange = (id, nuevaCantidad) => {
    setInsumos((prev) =>
      prev.map((i) => (i.id === id ? { ...i, cantidad: nuevaCantidad } : i))
    );
  };

  if (cargando) return <div className="text-center mt-5">Cargando insumos...</div>;

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">📦 Inventario de Insumos</h3>

      {mensaje && (
        <div className="alert alert-success py-2 mt-2 text-center">{mensaje}</div>
      )}

      {/* FORMULARIO */}
      <form className="row g-3 mb-4" onSubmit={agregarInsumo}>
        <div className="col-md-6">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Nombre del insumo"
            value={nuevo.nombre}
            onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
            style={{ borderRadius: "10px" }}
          />
        </div>
        <div className="col-md-3">
          <input
            type="number"
            className="form-control form-control-lg"
            placeholder="Cantidad"
            value={nuevo.cantidad}
            onChange={(e) => setNuevo({ ...nuevo, cantidad: Number(e.target.value) })}
            style={{ borderRadius: "10px" }}
          />
        </div>
        <div className="col-md-3">
          <button
            type="submit"
            className="btn btn-success w-100 shadow-sm"
            style={{ borderRadius: "10px", fontWeight: "600" }}
          >
            Agregar
          </button>
        </div>
      </form>

      {/* TABLA MODERNA */}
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
              <th>Insumo</th>
              <th>Cantidad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {insumos.length === 0 && (
              <tr>
                <td colSpan="3">No hay insumos registrados</td>
              </tr>
            )}
            {insumos.map((i) => (
              <tr key={i.id}>
                <td style={{ backgroundColor: "#e0f7ff" }}>{i.nombre}</td>
                <td style={{ backgroundColor: "#e0f7ff" }}>
                  <input
                    type="number"
                    className="form-control form-control-sm"
                    value={i.cantidad}
                    onChange={(e) => handleCantidadChange(i.id, e.target.value)}
                    style={{ borderRadius: "10px" }}
                  />
                </td>
                <td style={{ backgroundColor: "#e0f7ff" }}>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => actualizarCantidad(i.id, i.cantidad)}
                  >
                    Actualizar
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => eliminar(i.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


