import Usuario from "../models/Usuario.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// LOGIN
export const login = async (req, res) => {
  const { usuario, password } = req.body;
  try {
    const user = await Usuario.findOne({ where: { usuario } });
    if (!user) return res.status(400).json({ message: "Usuario no encontrado" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ message: "Contraseña incorrecta" });

    const token = jwt.sign({ id: user.id, rol: user.rol }, "secretKey", { expiresIn: "1h" });
    res.json({ message: "Login exitoso", token, rol: user.rol });
  } catch (error) {
    res.status(500).json({ message: "Error en el servidor", error });
  }
};

// LISTAR TODOS LOS USUARIOS
export const getUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({ attributes: { exclude: ["password"] } });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener usuarios", error });
  }
};

// CREAR USUARIO
export const crearUsuario = async (req, res) => {
  const { usuario, password, rol } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const nuevoUsuario = await Usuario.create({ usuario, password: hashedPassword, rol });
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    res.status(500).json({ message: "Error al crear usuario", error });
  }
};

// ACTUALIZAR USUARIO
export const actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { usuario, rol, password } = req.body;
  try {
    const user = await Usuario.findByPk(id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }
    user.usuario = usuario;
    user.rol = rol;
    await user.save();
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar usuario", error });
  }
};

// ELIMINAR USUARIO
export const eliminarUsuario = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await Usuario.findByPk(id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    await user.destroy();
    res.json({ message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar usuario", error });
  }
};
