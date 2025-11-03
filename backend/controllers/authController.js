import Usuario from "../models/Usuario.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  const { usuario, password } = req.body;

  try {
    const user = await Usuario.findOne({ where: { usuario } });
    if (!user) return res.status(400).json({ message: "Usuario no encontrado" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword)
      return res.status(400).json({ message: "Contraseña incorrecta" });

    const token = jwt.sign(
      { id: user.id, rol: user.rol },
      "secretKey", // cambia por variable de entorno
      { expiresIn: "1h" }
    );

    res.json({ message: "Login exitoso", token, rol: user.rol });
  } catch (error) {
    res.status(500).json({ message: "Error en el servidor", error });
  }
};
