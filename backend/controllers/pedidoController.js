import Pedido from "../models/Pedido.js";

// Crear pedido
export const crearPedido = async (req, res) => {
  try {
    const { cliente, mesa, productos } = req.body;

    if (!productos || productos.length === 0) {
      return res.status(400).json({ error: "Debe incluir al menos un producto en el pedido." });
    }

    // Crear pedidos individuales por cada producto
    const pedidosCreados = await Promise.all(
      productos.map(async (item) => {
        const total = item.cantidad * item.precio;

        return await Pedido.create({
          cliente,
          mesa,
          nombre: item.producto,
          cantidad: item.cantidad,
          total,
          estado: "Pendiente",
        });
      })
    );

    res.status(201).json({
      message: "Pedido registrado correctamente",
      pedidos: pedidosCreados,
    });
  } catch (error) {
    console.error("Error al registrar el pedido:", error);
    res.status(500).json({ error: "Error al registrar el pedido", details: error.message });
  }
};

// Listar pedidos
export const obtenerPedidos = async (req, res) => {
  try {
    const pedidos = await Pedido.findAll();
    res.json(pedidos);
  } catch (error) {
    console.error("Error al obtener pedidos:", error);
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
    console.error("Error al actualizar el estado del pedido:", error);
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
    console.error("Error al eliminar el pedido:", error);
    res.status(500).json({ error: "Error al eliminar el pedido" });
  }
};

