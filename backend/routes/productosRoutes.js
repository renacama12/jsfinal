import express from "express";
import {
  obtenerProductos,
  obtenerProductosPorTipo,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../controllers/productosController.js";

const router = express.Router();

router.get("/", obtenerProductos);
router.get("/:tipo", obtenerProductosPorTipo);
router.post("/", crearProducto);
router.put("/:id", actualizarProducto);
router.delete("/:id", eliminarProducto);

export default router;

