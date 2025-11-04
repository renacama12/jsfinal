import Insumo from "../models/Insumo.js";

// Obtener todos los insumos
export const listarInsumos = async (req, res) => {
  try {
    const insumos = await Insumo.findAll();
    res.json(insumos);
  } catch (error) {
    console.error("Error al listar insumos:", error);
    res.status(500).json({ error: "Error al obtener los insumos" });
  }
};

// Agregar insumo
export const agregarInsumo = async (req, res) => {
  try {
    const { nombre, cantidad } = req.body;
    const nuevo = await Insumo.create({ nombre, cantidad });
    res.status(201).json(nuevo);
  } catch (error) {
    console.error("Error al agregar insumo:", error);
    res.status(500).json({ error: "Error al agregar el insumo" });
  }
};

// Actualizar cantidad
export const actualizarInsumo = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, cantidad } = req.body;
    const insumo = await Insumo.findByPk(id);
    if (!insumo) return res.status(404).json({ error: "Insumo no encontrado" });

    insumo.nombre = nombre ?? insumo.nombre;
    insumo.cantidad = cantidad ?? insumo.cantidad;
    await insumo.save();
    res.json(insumo);
  } catch (error) {
    console.error("Error al actualizar insumo:", error);
    res.status(500).json({ error: "Error al actualizar el insumo" });
  }
};

// Eliminar insumo
export const eliminarInsumo = async (req, res) => {
  try {
    const { id } = req.params;
    const insumo = await Insumo.findByPk(id);
    if (!insumo) return res.status(404).json({ error: "Insumo no encontrado" });
    await insumo.destroy();
    res.json({ mensaje: "Insumo eliminado" });
  } catch (error) {
    console.error("Error al eliminar insumo:", error);
    res.status(500).json({ error: "Error al eliminar el insumo" });
  }
};
