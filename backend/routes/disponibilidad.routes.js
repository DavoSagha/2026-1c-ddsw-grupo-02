import { Router } from "express";
import {
  obtenerDisponibilidad,
  crearDisponibilidad,
  actualizarDisponibilidad,
  eliminarDisponibilidad,
} from "../controllers/disponibilidad.controller.js";

const router = Router();

router.get("/medicos/:id_medico/disponibilidad", obtenerDisponibilidad);
router.post("/medicos/:id_medico/disponibilidad", crearDisponibilidad);
router.put("/medicos/:id_medico/disponibilidad/:id_disp", actualizarDisponibilidad);
router.delete("/medicos/:id_medico/disponibilidad/:id_disp", eliminarDisponibilidad);

export default router;
