import { Router } from "express";
import { crearTurno, cancelarTurno, obtenerTurnos } from "../controllers/turnos.controller.js";

const router = Router();

// CRUD de Turnos
router.get("/turnos", obtenerTurnos);
router.post("/turnos", crearTurno);
router.delete("/turnos/:id", cancelarTurno);

export default router;