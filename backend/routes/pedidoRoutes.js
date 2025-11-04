import express from "express";
import { crearPedido, obtenerPedidos, actualizarEstadoPedido, eliminarPedido } from "../controllers/pedidoController.js";

const router = express.Router();

router.post("/", crearPedido);
router.get("/", obtenerPedidos);
router.put("/:id", actualizarEstadoPedido);
router.delete("/:id", eliminarPedido);

export default router;

