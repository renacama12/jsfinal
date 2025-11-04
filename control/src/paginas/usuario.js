import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Usuario() {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevo, setNuevo] = useState({ usuario: "", rol: "usuario", password: "" });
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);
  const [modalUsuario, setModalUsuario] = useState(null);

  const API_URL = "http://localhost:3001/api/usuario";

  // Cargar usuarios
  const fetchUsuarios = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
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
    if (!nuevo.usuario || !nuevo.rol || !nuevo.password) {
      alert("Completa todos los campos");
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
        setUsuarios([...usuarios, data]);
        setNuevo({ usuario: "", rol: "usuario", password: "" });
        setMensaje("✅ Usuario agregado correctamente");
      }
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
      const data = await res.json();
      if (res.ok) {
        setUsuarios(usuarios.map(u => u.id === id ? data : u));
        setModalUsuario(null);
        setMensaje("✅ Usuario actualizado");
      }
    } catch (error) {
      console.error(error);
      alert("Error al actualizar usuario");
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  // Eliminar usuario
  const eliminarUsuario = async (id) => {
    if (!window.confirm("¿Deseas eliminar este usuario?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (res.ok) {
        setUsuarios(usuarios.filter(u => u.id !== id));
        setMensaje("🗑️ Usuario eliminado");
      }
    } catch (error) {
      console.error(error);
      alert("Error al eliminar usuario");
    } finally {
      setTimeout(() => setMensaje(""), 2000);
    }
  };

  if (cargando) return <div className="text-center mt-5">Cargando usuarios...</div>;

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">Gestión de Usuarios</h3>

      {mensaje && <div className="alert alert-success text-center">{mensaje}</div>}

      {/* FORMULARIO NUEVO USUARIO */}
      <form className="row g-3 mb-4" onSubmit={agregarUsuario}>
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Usuario"
            className="form-control"
            value={nuevo.usuario}
            onChange={e => setNuevo({ ...nuevo, usuario: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <input
            type="password"
            placeholder="Contraseña"
            className="form-control"
            value={nuevo.password}
            onChange={e => setNuevo({ ...nuevo, password: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={nuevo.rol}
            onChange={e => setNuevo({ ...nuevo, rol: e.target.value })}
          >
            <option value="usuario">Usuario</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-success w-100">Agregar</button>
        </div>
      </form>

      {/* TABLA USUARIOS */}
      <div className="table-responsive">
        <table className="table table-striped text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th>Usuario</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map(u => (
              <tr key={u.id}>
                <td>{u.usuario}</td>
                <td>{u.rol}</td>
                <td>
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

      {/* MODAL DE ACTUALIZACIÓN */}
      {modalUsuario && (
        <div className="modal d-block bg-dark bg-opacity-50">
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5>Actualizar Usuario</h5>
              <input
                className="form-control mb-2"
                value={modalUsuario.usuario}
                onChange={e => setModalUsuario({ ...modalUsuario, usuario: e.target.value })}
              />
              <select
                className="form-select mb-2"
                value={modalUsuario.rol}
                onChange={e => setModalUsuario({ ...modalUsuario, rol: e.target.value })}
              >
                <option value="usuario">Usuario</option>
                <option value="admin">Admin</option>
              </select>
              <div className="d-flex justify-content-end gap-2">
                <button
                  className="btn btn-primary"
                  onClick={() => actualizarUsuario(modalUsuario.id, modalUsuario)}
                >
                  Guardar
                </button>
                <button className="btn btn-secondary" onClick={() => setModalUsuario(null)}>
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
