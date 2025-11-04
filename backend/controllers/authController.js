// controllers/usuarioController.js
import Usuario from "../models/Usuario.js";
import bcrypt from "bcryptjs";

export const getUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({ attributes: { exclude: ['password'] } });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const crearUsuario = async (req, res) => {
  const { usuario, password, rol } = req.body;
  try {
    const hash = await bcrypt.hash(password || "123456", 10);
    const nuevo = await Usuario.create({ usuario, password: hash, rol });
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { usuario, rol } = req.body;
  try {
    const user = await Usuario.findByPk(id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
    user.usuario = usuario;
    user.rol = rol;
    await user.save();
    res.json(user);
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const eliminarUsuario = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await Usuario.findByPk(id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
    await user.destroy();
    res.json({ message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).json({ error });
  }
};
