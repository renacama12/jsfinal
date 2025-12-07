import Producto from "../models/Producto.js";

// Obtener todos los productos
export const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.findAll();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos", error });
  }
};

// Obtener productos por tipo (Plato o Bebida)
export const obtenerProductosPorTipo = async (req, res) => {
  try {
    const { tipo } = req.params;
    const productos = await Producto.findAll({ where: { tipo } });
    res.json(productos);
  } catch (error) {
    res.status(500).json({ message: "Error al filtrar productos", error });
  }
};

// Crear un nuevo producto
export const crearProducto = async (req, res) => {
  try {
    const { nombre, precio, tipo, disponible } = req.body;

    if (!nombre || !precio || !tipo) {
      return res.status(400).json({ message: "Faltan campos requeridos" });
    }

    const nuevo = await Producto.create({ nombre, precio, tipo, disponible });
    res.json(nuevo);
  } catch (error) {
    res.status(500).json({ message: "Error al crear producto", error });
  }
};

// Actualizar producto 
export const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, precio, tipo, disponible } = req.body;

    const producto = await Producto.findByPk(id);
    if (!producto)
      return res.status(404).json({ message: "Producto no encontrado" });

    await producto.update({ nombre, precio, tipo, disponible });
    res.json(producto);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar producto", error });
  }
};

// Eliminar producto
export const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    await Producto.destroy({ where: { id } });
    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar producto", error });
  }
};

