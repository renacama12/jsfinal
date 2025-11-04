import express from "express";
import { obtenerEstadisticas } from "../controllers/reportesController.js";

const router = express.Router();

// Ruta principal del dashboard
router.get("/", obtenerEstadisticas);

export default router;
