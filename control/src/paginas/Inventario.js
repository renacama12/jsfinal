import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Inventario() {
  const [insumos, setInsumos] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: "", cantidad: 0 });
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);
  const [modalInsumo, setModalInsumo] = useState(null);
  const API_URL = "http://localhost:3001/api/insumo";

  // Cargar insumos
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

  // Agregar insumo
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
        setInsumos([...insumos, { ...nuevo, id: data.id }]);
        setNuevo({ nombre: "", cantidad: 0 });
        setMensaje("Insumo agregado correctamente");
      } else {
        alert(data.error || "Error al agregar insumo");
      }
    } catch (error) {
      console.error("Error al agregar insumo:", error);
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  // Actualizar insumo

  // Eliminar insumo
  const eliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este insumo?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (res.ok) {
        setInsumos(insumos.filter((i) => i.id !== id));
        setMensaje("Insumo eliminado");
      }
    } catch (error) {
      console.error("Error al eliminar insumo:", error);
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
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
              <th>Cantidad Kg o Lt</th>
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
                <td style={{ backgroundColor: "#e0f7ff" }}>{i.cantidad}</td>
                <td style={{ backgroundColor: "#e0f7ff" }}>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => setModalInsumo(i)}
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

      {/* MODAL ACTUALIZAR INSUMO CON AJUSTE */}
{modalInsumo && (
  <div
    className="modal d-block bg-dark bg-opacity-25"
    style={{ backdropFilter: "blur(3px)" }}
  >
    <div className="modal-dialog">
      <div
        className="modal-content p-4"
        style={{
          borderRadius: "15px",
          background: "#e0f7ff",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        <h5 className="fw-bold mb-3">Ajustar Insumo</h5>

        {/* Nombre */}
        <input
          type="text"
          className="form-control mb-2"
          value={modalInsumo.nombre}
          onChange={(e) =>
            setModalInsumo({ ...modalInsumo, nombre: e.target.value })
          }
          style={{ borderRadius: "10px" }}
        />

        {/* Cantidad actual */}
        <input
          type="number"
          className="form-control mb-3"
          value={modalInsumo.cantidad}
          readOnly
          style={{ borderRadius: "10px", backgroundColor: "#f8f9fa" }}
        />

        {/* Nueva cantidad a ajustar */}
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Cantidad a ajustar (kg o lt)"
          onChange={(e) =>
            setModalInsumo({
              ...modalInsumo,
              ajuste: Number(e.target.value),
            })
          }
          style={{ borderRadius: "10px" }}
        />

        <div className="d-flex justify-content-between gap-2">
          <button
            className="btn btn-success w-100"
            onClick={async () => {
              try {
                const res = await fetch(`${API_URL}/${modalInsumo.id}`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    nombre: modalInsumo.nombre,
                    cantidad:
                      Number(modalInsumo.cantidad) +
                      Number(modalInsumo.ajuste || 0),
                  }),
                });
                if (res.ok) {
                  setInsumos(
                    insumos.map((i) =>
                      i.id === modalInsumo.id
                        ? {
                            ...i,
                            cantidad:
                              Number(i.cantidad) +
                              Number(modalInsumo.ajuste || 0),
                          }
                        : i
                    )
                  );
                  setMensaje("Insumo aumentado correctamente");
                  setModalInsumo(null);
                }
              } catch (error) {
                console.error("Error al aumentar insumo:", error);
              } finally {
                setTimeout(() => setMensaje(""), 2000);
              }
            }}
          >
            Aumentar
          </button>

          <button
            className="btn btn-warning w-100"
            onClick={async () => {
              try {
                const res = await fetch(`${API_URL}/${modalInsumo.id}`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    nombre: modalInsumo.nombre,
                    cantidad:
                      Number(modalInsumo.cantidad) -
                      Number(modalInsumo.ajuste || 0),
                  }),
                });
                if (res.ok) {
                  setInsumos(
                    insumos.map((i) =>
                      i.id === modalInsumo.id
                        ? {
                            ...i,
                            cantidad:
                              Number(i.cantidad) -
                              Number(modalInsumo.ajuste || 0),
                          }
                        : i
                    )
                  );
                  setMensaje("Insumo disminuido correctamente");
                  setModalInsumo(null);
                }
              } catch (error) {
                console.error("Error al disminuir insumo:", error);
              } finally {
                setTimeout(() => setMensaje(""), 2000);
              }
            }}
          >
            Disminuir
          </button>

          <button
            className="btn btn-secondary w-100"
            onClick={() => setModalInsumo(null)}
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
