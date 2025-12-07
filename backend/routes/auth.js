import express from "express";
import {
  login,
  getUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from "../controllers/authController.js";

const router = express.Router();

// LOGIN
router.post("/login", login);

// CRUD USUARIOS
router.get("/usuario", getUsuarios);
router.post("/usuario", crearUsuario);
router.put("/usuario/:id", actualizarUsuario);
router.delete("/usuario/:id", eliminarUsuario);

export default router;
