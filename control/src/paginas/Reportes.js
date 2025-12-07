import React, { useEffect, useState } from "react";

export default function Reportes() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [filtroTipo, setFiltroTipo] = useState("Todos");
  const [filtroAnio, setFiltroAnio] = useState(new Date().getFullYear());

  useEffect(() => {
    fetch("http://localhost:3001/api/reportes")
      .then((res) => res.json())
      .then((info) => setData(info))
      .catch((err) => {
        console.error("Error al cargar reportes:", err);
        setError("Error al conectar con el servidor");
      });
  }, []);

  if (error)
    return <div className="alert alert-danger text-center mt-5">{error}</div>;
  if (!data)
    return <div className="text-center mt-5">Cargando reportes...</div>;

  // === CONTROL DE INSUMOS (usa insumosCriticos del backend) ===
  const controlInsumos = Array.isArray(data.insumosCriticos)
    ? data.insumosCriticos
    : [];

  // === PRODUCTOS MÁS VENDIDOS ===
  let productosMasVendidos = Array.isArray(data.productosMasVendidos)
    ? data.productosMasVendidos
    : [];

  if (filtroTipo !== "Todos") {
    productosMasVendidos = productosMasVendidos.filter(
      (p) => p.tipo === filtroTipo
    );
  }

  // === VENTAS POR MES ===
  const ventasPorMes = Array.isArray(data.ventasPorMes)
    ? data.ventasPorMes
    : [];

  const aniosDisponibles = [...new Set(ventasPorMes.map(() => new Date().getFullYear()))];

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Reportes del Sistema</h2>
      <p className="text-muted">
        Visualiza el estado actual de insumos, productos y ventas generales.
      </p>

      {/* TARJETAS DE RESUMEN */}
      <div className="row mt-4">
        {[
          { label: "Pedidos", value: data.totalPedidos, color: "primary" },
          { label: "Productos", value: data.totalProductos, color: "success" },
          { label: "Usuarios", value: data.totalUsuarios, color: "warning" },
          { label: "Insumos", value: data.totalInsumos, color: "danger" },
        ].map((card, i) => (
          <div className="col-md-3 mb-3" key={i}>
            <div className={`card text-center border-${card.color} shadow-sm`}>
              <div className="card-body">
                <h6 className="text-muted">{card.label}</h6>
                <h3 className={`text-${card.color}`}>{card.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Ingresos totales */}
      <div className="mt-4 text-center">
        <h5 className="text-success">
          Ingresos Totales:{" "}
          <strong>S/ {parseFloat(data.totalIngresos || 0).toFixed(2)}</strong>
        </h5>
      </div>

      {/* === CONTROL DE INSUMOS === */}
      <div className="mt-5">
        <h4 className="text-primary">📦 Control de Insumos</h4>
        <p className="text-muted">
          Muestra el estado actual del inventario. Los valores críticos deben
          reponerse inmediatamente.
        </p>
        <div className="table-responsive">
          <table className="table table-striped table-bordered text-center">
            <thead className="table-dark">
              <tr>
                <th>Insumo</th>
                <th>Cantidad</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {controlInsumos.length > 0 ? (
                controlInsumos.map((i, idx) => (
                  <tr key={idx}>
                    <td>{i.nombre}</td>
                    <td>{parseFloat(i.cantidad).toFixed(2)}</td>
                    <td>{i.estado || "Sin estado"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="text-muted">
                    No hay insumos registrados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* === PRODUCTOS MÁS VENDIDOS === */}
      <div className="mt-5">
        <div className="d-flex justify-content-between align-items-center">
          <h4 className="text-success">🍽️ Productos más Vendidos</h4>
          <select
            className="form-select w-auto"
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
          >
            <option value="Todos">Todos</option>
            <option value="Plato">Platos</option>
            <option value="Bebida">Bebidas</option>
          </select>
        </div>

        <div className="table-responsive mt-3">
          <table className="table table-striped table-bordered text-center">
            <thead className="table-dark">
              <tr>
                <th>Producto</th>
                <th>Cantidad Vendida</th>
                <th>Total Recaudado (S/)</th>
              </tr>
            </thead>
            <tbody>
              {productosMasVendidos.length > 0 ? (
                productosMasVendidos.map((p, idx) => (
                  <tr key={idx}>
                    <td>{p.nombre}</td>
                    <td>{p.cantidadVendida}</td>
                    <td>{parseFloat(p.totalVendido).toFixed(2)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-muted">
                    No hay registros disponibles.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* === VENTAS POR MES === */}
      <div className="mt-5">
        <div className="d-flex justify-content-between align-items-center">
          <h4 className="text-info">📆 Ventas por Mes</h4>
          <select
            className="form-select w-auto"
            value={filtroAnio}
            onChange={(e) => setFiltroAnio(e.target.value)}
          >
            {aniosDisponibles.map((anio, idx) => (
              <option key={idx} value={anio}>
                {anio}
              </option>
            ))}
          </select>
        </div>

        <div className="table-responsive mt-3">
          <table className="table table-striped table-bordered text-center">
            <thead className="table-dark">
              <tr>
                <th>Mes</th>
                <th>N° de Pedidos</th>
                <th>Total de Ventas (S/)</th>
              </tr>
            </thead>
            <tbody>
              {ventasPorMes.length > 0 ? (
                ventasPorMes.map((v, idx) => (
                  <tr key={idx}>
                    <td>{v.mes}</td>
                    <td>{v.total}</td>
                    <td>{parseFloat(v.ingresos).toFixed(2)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-muted">
                    No hay ventas registradas para este año.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

