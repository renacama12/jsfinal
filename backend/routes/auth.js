import express from "express";
import {
  getUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from "../controllers/authController.js";

const router = express.Router();

router.get("/", getUsuarios);           // Listar todos los usuarios
router.post("/", crearUsuario);         // Crear nuevo usuario
router.put("/:id", actualizarUsuario);  // Actualizar usuario
router.delete("/:id", eliminarUsuario); // Eliminar usuario

export default router;
