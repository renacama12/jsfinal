

import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Inventario() {
  const [insumos, setInsumos] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: "", cantidad: 0 });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("inventario")) || [];
    setInsumos(data);
  }, []);

  const guardarInsumos = (data) => {
    setInsumos(data);
    localStorage.setItem("inventario", JSON.stringify(data));
  };

  const agregar = (e) => {
    e.preventDefault();
    if (!nuevo.nombre) return;
    const actual = [...insumos, { ...nuevo, id: Date.now() }];
    guardarInsumos(actual);
    setNuevo({ nombre: "", cantidad: 0 });
  };

  const eliminar = (id) => {
    const filtrado = insumos.filter((i) => i.id !== id);
    guardarInsumos(filtrado);
  };

  return (
    <div className="container mt-4">
      <h3>Inventario de Insumos</h3>
      <form className="row g-3 mt-3" onSubmit={agregar}>
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Nombre del insumo"
            value={nuevo.nombre}
            onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
          />
        </div>
        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Cantidad"
            value={nuevo.cantidad}
            onChange={(e) => setNuevo({ ...nuevo, cantidad: e.target.value })}
          />
        </div>
        <div className="col-md-3">
          <button className="btn btn-success w-100">Agregar</button>
        </div>
      </form>

      <table className="table table-hover mt-4">
        <thead>
          <tr>
            <th>Insumo</th>
            <th>Cantidad</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {insumos.map((i) => (
            <tr key={i.id}>
              <td>{i.nombre}</td>
              <td>{i.cantidad}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => eliminar(i.id)}>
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
