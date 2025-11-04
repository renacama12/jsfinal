import express from "express";
import {
  listarInsumos,
  agregarInsumo,
  actualizarInsumo,
  eliminarInsumo,
} from "../controllers/insumoController.js";

const router = express.Router();

router.get("/", listarInsumos);
router.post("/", agregarInsumo);
router.put("/:id", actualizarInsumo);
router.delete("/:id", eliminarInsumo);

export default router;
