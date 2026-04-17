import express from "express";
import { obtenerMedicos, crearMedico } from "../controllers/medicos.controller.js";

const router = express.Router();

router.get("/medicos", obtenerMedicos);
router.post("/medicos", crearMedico);

export default router;
