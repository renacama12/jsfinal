import Pedido from "../models/Pedido.js";
import Producto from "../models/Producto.js";
import Usuario from "../models/Usuario.js";
import Insumo from "../models/Insumo.js";
import { Sequelize } from "sequelize";

export const obtenerEstadisticas = async (req, res) => {
  try {
    const totalPedidos = await Pedido.count();
    const totalProductos = await Producto.count();
    const totalUsuarios = await Usuario.count();
    const totalInsumos = await Insumo.count();

    // Ingresos reales
    const totalIngresos = (await Pedido.sum("total")) || 0;

    // Pedidos por estado
    const pedidosPorEstado = await Pedido.findAll({
      attributes: [
        "estado",
        [Sequelize.fn("COUNT", Sequelize.col("estado")), "total"],
      ],
      group: ["estado"],
    });

    
    // Pedidos por mes e ingresos
    const pedidosPorMes = await Pedido.findAll({
    attributes: [
        [
        Sequelize.fn("TO_CHAR", Sequelize.col('"createdAt"'), 'Mon YYYY'),
        "mes",
        ],
        [Sequelize.fn("COUNT", Sequelize.col("*")), "total"],
        [Sequelize.fn("SUM", Sequelize.col("total")), "ingresos"],
    ],
    group: [Sequelize.fn("TO_CHAR", Sequelize.col('"createdAt"'), 'Mon YYYY')],
    order: [[Sequelize.fn("MIN", Sequelize.col('"createdAt"')), "ASC"]],
    });


    res.json({
      totalPedidos,
      totalProductos,
      totalUsuarios,
      totalInsumos,
      totalIngresos,
      pedidosPorEstado,
      pedidosPorMes,
    });
  } catch (error) {
    console.error("❌ Error al generar reportes:", error);
    res.status(500).json({ error: error.message });
  }
};





