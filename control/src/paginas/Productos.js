import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: "", precio: "", disponible: true });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("productos")) || [];
    setProductos(data);
  }, []);

  const guardarProductos = (data) => {
    setProductos(data);
    localStorage.setItem("productos", JSON.stringify(data));
  };

  const agregarProducto = (e) => {
    e.preventDefault();
    if (!nuevo.nombre || !nuevo.precio) return alert("Completa los campos");
    const actualizado = [...productos, { ...nuevo, id: Date.now() }];
    guardarProductos(actualizado);
    setNuevo({ nombre: "", precio: "", disponible: true });
  };

  const eliminar = (id) => {
    const filtrados = productos.filter((p) => p.id !== id);
    guardarProductos(filtrados);
  };

  return (
    <div className="container mt-4">
      <h3>Gestión de Productos / Menú</h3>

      <form className="row g-3 mt-2" onSubmit={agregarProducto}>
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Nombre del platillo"
            value={nuevo.nombre}
            onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
          />
        </div>
        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Precio"
            value={nuevo.precio}
            onChange={(e) => setNuevo({ ...nuevo, precio: e.target.value })}
          />
        </div>
        <div className="col-md-2 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            checked={nuevo.disponible}
            onChange={(e) => setNuevo({ ...nuevo, disponible: e.target.checked })}
          />
          <label className="form-check-label">Disponible</label>
        </div>
        <div className="col-md-2">
          <button className="btn btn-success w-100">Agregar</button>
        </div>
      </form>

      <table className="table table-striped mt-4">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Disponible</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>S/ {p.precio}</td>
              <td>{p.disponible ? "Sí" : "No"}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => eliminar(p.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
