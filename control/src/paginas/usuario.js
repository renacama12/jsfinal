import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nuevo, setNuevo] = useState({ usuario: "", rol: "usuario" });
  const [modalUsuario, setModalUsuario] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const API_URL = "http://localhost:3001/api/usuario";

  // Cargar usuarios desde backend
  const fetchUsuarios = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Error al obtener usuarios");
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.error("❌ Error al cargar usuarios:", error);
      alert("Error al cargar usuarios. Verifica el servidor.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // Agregar usuario
  const agregarUsuario = async (e) => {
    e.preventDefault();
    if (!nuevo.usuario) {
      alert("Completa todos los campos");
      return;
    }
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevo),
      });
      if (!res.ok) throw new Error("Error al crear usuario");
      const data = await res.json();
      setUsuarios([...usuarios, data]);
      setNuevo({ usuario: "", rol: "usuario" });
      setMensaje("✅ Usuario agregado correctamente");
      setTimeout(() => setMensaje(""), 2000);
    } catch (error) {
      console.error(error);
      alert("Error al agregar usuario");
    }
  };

  // Actualizar usuario
  const actualizarUsuario = async (id, usuarioActualizado) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuarioActualizado),
      });
      if (!res.ok) throw new Error("Error al actualizar usuario");
      const data = await res.json();
      setUsuarios(usuarios.map((u) => (u.id === id ? data : u)));
      setModalUsuario(null);
      setMensaje("✅ Usuario actualizado");
      setTimeout(() => setMensaje(""), 2000);
    } catch (error) {
      console.error(error);
      alert("Error al actualizar usuario");
    }
  };

  // Eliminar usuario
  const eliminarUsuario = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Error al eliminar usuario");
      setUsuarios(usuarios.filter((u) => u.id !== id));
      setMensaje("🗑️ Usuario eliminado");
      setTimeout(() => setMensaje(""), 2000);
    } catch (error) {
      console.error(error);
      alert("Error al eliminar usuario");
    }
  };

  if (loading)
    return <div className="text-center mt-5 fs-5">Cargando usuarios...</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Gestión de Usuarios</h3>
      </div>

      {mensaje && <div className="alert alert-success text-center">{mensaje}</div>}

      {/* Formulario */}
      <form className="row g-3 mb-4" onSubmit={agregarUsuario}>
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Usuario"
            value={nuevo.usuario}
            onChange={(e) => setNuevo({ ...nuevo, usuario: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={nuevo.rol}
            onChange={(e) => setNuevo({ ...nuevo, rol: e.target.value })}
          >
            <option value="usuario">Usuario</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-success w-100">Agregar</button>
        </div>
      </form>

      {/* Lista de usuarios */}
      {usuarios.length === 0 ? (
        <div className="alert alert-info text-center">No hay usuarios registrados</div>
      ) : (
        <div className="row g-3">
          {usuarios.map((u) => (
            <div key={u.id} className="col-md-6 col-lg-4">
              <div
                className="card shadow-sm h-100"
                style={{
                  borderRadius: "15px",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "pointer",
                  background: "linear-gradient(135deg, #f0f0f0, #dcdcdc)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h5 className="card-title fw-bold">{u.usuario}</h5>
                    <p className="mb-1">
                      <strong>Rol:</strong> {u.rol}
                    </p>
                  </div>
                  <div className="mt-3 d-flex justify-content-end gap-2">
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => setModalUsuario(u)}
                    >
                      Actualizar
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminarUsuario(u.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de actualización */}
      {modalUsuario && (
        <div className="modal d-block bg-dark bg-opacity-50">
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5>Actualizar Usuario</h5>
              <input
                className="form-control mb-2"
                value={modalUsuario.usuario}
                onChange={(e) =>
                  setModalUsuario({ ...modalUsuario, usuario: e.target.value })
                }
              />
              <select
                className="form-select mb-2"
                value={modalUsuario.rol}
                onChange={(e) =>
                  setModalUsuario({ ...modalUsuario, rol: e.target.value })
                }
              >
                <option value="usuario">Usuario</option>
                <option value="admin">Admin</option>
              </select>
              <div className="d-flex justify-content-end gap-2">
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    actualizarUsuario(modalUsuario.id, modalUsuario)
                  }
                >
                  Guardar
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setModalUsuario(null)}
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
