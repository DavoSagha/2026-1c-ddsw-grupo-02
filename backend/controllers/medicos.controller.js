import { z } from "zod";
import { medicosService } from "../services/medicos.service.js";
import { catchError } from "../errors/api.error.js";

const medicoSchema = z.object({
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  especialidad: z.string().min(2, "La especialidad es obligatoria"),
});

export const obtenerMedicos = catchError((req, res) => {
  return medicosService.obtenerTodos()
    .then((medicos) => {
      res.json({ data: medicos });
    });
});

export const crearMedico = catchError((req, res) => {
  const validacion = medicoSchema.safeParse(req.body);
  if (!validacion.success) {
    res.status(400).json({ errores: validacion.error.errors });
    return Promise.resolve();
  }
  return medicosService.crear(validacion.data)
    .then((medico) => {
      res.status(201).json({ message: "Médico creado exitosamente", data: medico }); //Devuelve mensaje de exito y la data del medico (JSON)
    });
});
