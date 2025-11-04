import Pedido from "../models/Pedido.js";

// Crear pedido
export const crearPedido = async (req, res) => {
  try {
    const { cliente, mesa, platillo, cantidad, total, estado } = req.body;

    const nuevoPedido = await Pedido.create({
      cliente,
      mesa,
      platillo,
      cantidad,
      total,
      estado,
    });

    res.status(201).json(nuevoPedido);
  } catch (error) {
    console.error("❌ Error al registrar el pedido:", error);
    res.status(500).json({ error: "Error al registrar el pedido" });
  }
};

// Listar pedidos
export const obtenerPedidos = async (req, res) => {
  try {
    const pedidos = await Pedido.findAll();
    res.json(pedidos);
  } catch (error) {
    console.error("❌ Error al obtener pedidos:", error);
    res.status(500).json({ error: "Error al obtener los pedidos" });
  }
};

// Actualizar estado del pedido
export const actualizarEstadoPedido = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    const pedido = await Pedido.findByPk(id);
    if (!pedido) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }

    pedido.estado = estado;
    await pedido.save();

    res.json(pedido);
  } catch (error) {
    console.error("❌ Error al actualizar el estado del pedido:", error);
    res.status(500).json({ error: "Error al actualizar el estado del pedido" });
  }
};

// Eliminar pedido
export const eliminarPedido = async (req, res) => {
  try {
    const { id } = req.params;
    const pedido = await Pedido.findByPk(id);
    if (!pedido) return res.status(404).json({ error: "Pedido no encontrado" });

    await pedido.destroy();
    res.json({ message: "Pedido eliminado correctamente" });
  } catch (error) {
    console.error("❌ Error al eliminar el pedido:", error);
    res.status(500).json({ error: "Error al eliminar el pedido" });
  }
};

