import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

export default function Reportes() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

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

  const COLORS = ["#007bff", "#28a745", "#ffc107", "#dc3545", "#6f42c1"];

  // Datos de pedidos por estado
  const pedidosPorEstado = Array.isArray(data.pedidosPorEstado)
    ? data.pedidosPorEstado.map((p) => ({
        estado: p.estado,
        total: parseInt(p.total) || 0,
      }))
    : [];

  // 🔹 Datos de pedidos por mes
  const pedidosPorMes = Array.isArray(data.pedidosPorMes)
    ? data.pedidosPorMes.map((p) => ({
        mes: p.mes,
        total: parseInt(p.total) || 0,
        ingresos: parseFloat(p.ingresos) || 0,
      }))
    : [];

  return (
    <div className="container mt-4">
      <h2 className="mb-3">📊 Dashboard de Reportes</h2>
      <p className="text-muted">
        Visualiza las estadísticas generales y la evolución del sistema.
      </p>

      {/* Tarjetas de resumen */}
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
          💰 Ingresos Totales:{" "}
          <strong>S/ {data.totalIngresos?.toFixed(2) || "0.00"}</strong>
        </h5>
      </div>

      {/* Gráficos */}
      <div className="row mt-5">
        {/* Pedidos por Estado */}
        <div className="col-md-6 text-center">
          <h5>Pedidos por Estado</h5>
          {pedidosPorEstado.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pedidosPorEstado}
                  dataKey="total"
                  nameKey="estado"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pedidosPorEstado.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted">No hay pedidos registrados aún.</p>
          )}
        </div>

        {/* Evolución mensual de pedidos */}
        <div className="col-md-6 text-center">
          <h5>Evolución Mensual de Pedidos</h5>
          {pedidosPorMes.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={pedidosPorMes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#007bff"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted">Aún no hay pedidos en el historial.</p>
          )}
        </div>
      </div>

      {/* Comparativa de ingresos por mes */}
      <div className="mt-5 text-center">
        <h5>Ingresos por Mes</h5>
        {pedidosPorMes.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={pedidosPorMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="ingresos" fill="#17a2b8" name="Ingresos (S/)" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-muted">Sin datos de ingresos disponibles.</p>
        )}
      </div>
    </div>
  );
}




