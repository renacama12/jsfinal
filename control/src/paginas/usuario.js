import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Usuario() {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevo, setNuevo] = useState({
    usuario: "",
    password: "",
    rol: "usuario",
  });
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);
  const [modalUsuario, setModalUsuario] = useState(null);

  const API_URL = "http://localhost:3001/api/usuario";

  // Cargar usuarios
  const fetchUsuarios = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Error al obtener usuarios");
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.error(error);
      alert("No se pudieron cargar los usuarios");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // Crear usuario
  const agregarUsuario = async (e) => {
    e.preventDefault();
    if (!nuevo.usuario || !nuevo.password) {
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
      setNuevo({ usuario: "", password: "", rol: "usuario" });
      setMensaje("Usuario agregado");
    } catch (error) {
      console.error(error);
      alert("Error al agregar usuario");
    } finally {
      setTimeout(() => setMensaje(""), 2000);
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
      setMensaje("Usuario actualizado");
    } catch (error) {
      console.error(error);
      alert("No se pudo actualizar el usuario");
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  // Eliminar usuario
  const eliminarUsuario = async (id) => {
    if (!window.confirm("¿Deseas eliminar este usuario?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Error al eliminar usuario");
      setUsuarios(usuarios.filter((u) => u.id !== id));
      setMensaje("Usuario eliminado");
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar el usuario");
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  if (cargando)
    return <div className="text-center mt-5">Cargando usuarios...</div>;

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">Gestión de Usuarios</h3>

      {mensaje && (
        <div className="alert alert-success text-center">{mensaje}</div>
      )}

      {/* FORMULARIO */}
      <form className="row g-3 mb-4" onSubmit={agregarUsuario}>
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Usuario"
            className="form-control form-control-lg"
            value={nuevo.usuario}
            onChange={(e) => setNuevo({ ...nuevo, usuario: e.target.value })}
            style={{ borderRadius: "10px" }}
          />
        </div>
        <div className="col-md-4">
          <input
            type="password"
            placeholder="Contraseña"
            className="form-control form-control-lg"
            value={nuevo.password}
            onChange={(e) => setNuevo({ ...nuevo, password: e.target.value })}
            style={{ borderRadius: "10px" }}
          />
        </div>
        <div className="col-md-2">
          <select
            className="form-select form-select-lg"
            value={nuevo.rol}
            onChange={(e) => setNuevo({ ...nuevo, rol: e.target.value })}
            style={{ borderRadius: "10px" }}
          >
            <option value="Admin">Administrador</option>
            <option value="Mesero">Mesero</option>
            <option value="Cocinero">Cocinero</option>
          </select>
        </div>
        <div className="col-md-2">
          <button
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
              <th>Usuario</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td style={{ backgroundColor: "#e0f7ff" }}>{u.usuario}</td>
                <td style={{ backgroundColor: "#e0f7ff" }}>{u.rol}</td>
                <td style={{ backgroundColor: "#e0f7ff" }}>
                  <button
                    className="btn btn-primary btn-sm me-2"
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL ACTUALIZAR */}
      {modalUsuario && (
        <div className="modal d-block bg-dark bg-opacity-50">
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5 className="mb-3">Actualizar Usuario</h5>
              <input
                className="form-control mb-2"
                value={modalUsuario.usuario}
                onChange={(e) =>
                  setModalUsuario({ ...modalUsuario, usuario: e.target.value })
                }
              />
              <input
                className="form-control mb-2"
                placeholder="Nueva contraseña (opcional)"
                type="password"
                onChange={(e) =>
                  setModalUsuario({ ...modalUsuario, password: e.target.value })
                }
              />
              <select
                className="form-select mb-2"
                value={modalUsuario.rol}
                onChange={(e) =>
                  setModalUsuario({ ...modalUsuario, rol: e.target.value })
                }
              >
                <option value="Admin">Administrador</option>
                <option value="Mesero">Mesero</option>
                <option value="Cocinero">Cocinero</option>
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
