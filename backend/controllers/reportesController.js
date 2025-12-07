import Pedido from "../models/Pedido.js";
import Producto from "../models/Producto.js";
import Usuario from "../models/Usuario.js";
import Insumo from "../models/Insumo.js";
import { Sequelize } from "sequelize";

export const obtenerEstadisticas = async (req, res) => {
  try {
    // ======== MÉTRICAS PRINCIPALES ========
    const totalPedidos = await Pedido.count();
    const totalProductos = await Producto.count();
    const totalUsuarios = await Usuario.count();
    const totalInsumos = await Insumo.count();
    const totalIngresos = (await Pedido.sum("total")) || 0;

    // ======== PEDIDOS POR ESTADO ========
    const pedidosPorEstado = await Pedido.findAll({
      attributes: [
        "estado",
        [Sequelize.fn("COUNT", Sequelize.col("estado")), "total"],
      ],
      group: ["estado"],
    });

    // ======== PEDIDOS POR MES ========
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

    // ======== INSUMOS (CON ESTADO CALCULADO) ========
    const insumos = await Insumo.findAll({
      attributes: ["nombre", "cantidad"],
      order: [["cantidad", "ASC"]],
    });

    const insumosCriticos = insumos.map((insumo) => {
      const cantidad = parseFloat(insumo.cantidad) || 0;
      let estado = "Normal";
      if (cantidad < 2) estado = "Crítico";
      else if (cantidad <= 5) estado = "Bajo";

      return {
        nombre: insumo.nombre,
        cantidad,
        estado,
      };
    });

    // ======== PRODUCTOS MÁS VENDIDOS ========
    const productosMasVendidos = await Pedido.findAll({
      attributes: [
        "nombre",
        [Sequelize.fn("SUM", Sequelize.col("cantidad")), "cantidadVendida"],
        [Sequelize.fn("SUM", Sequelize.col("total")), "totalVendido"],
      ],
      group: ["nombre"],
      order: [[Sequelize.literal('"cantidadVendida"'), "DESC"]],
    });

    // Enlazamos tipo de producto (Plato/Bebida)
    const productosConTipo = await Promise.all(
      productosMasVendidos.map(async (p) => {
        const producto = await Producto.findOne({
          where: { nombre: p.nombre },
          attributes: ["tipo"],
        });
        return {
          nombre: p.nombre,
          tipo: producto ? producto.tipo : "Desconocido",
          cantidadVendida: p.dataValues.cantidadVendida,
          totalVendido: p.dataValues.totalVendido,
        };
      })
    );

    // ======== FILTRAR VENTAS POR AÑO ACTUAL ========
    const anioActual = new Date().getFullYear();
    const ventasPorMes = pedidosPorMes.filter((p) =>
      p.dataValues.mes.includes(anioActual.toString())
    );

    // ======== RESPUESTA FINAL ========
    res.json({
      totalPedidos,
      totalProductos,
      totalUsuarios,
      totalInsumos,
      totalIngresos,
      pedidosPorEstado,
      pedidosPorMes,
      insumosCriticos,
      productosMasVendidos: productosConTipo,
      ventasPorMes,
    });
  } catch (error) {
    console.error("Error al generar reportes:", error);
    res.status(500).json({ error: error.message });
  }
};
