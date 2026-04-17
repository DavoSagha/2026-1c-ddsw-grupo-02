import { z } from "zod";
import { disponibilidadService } from "../services/disponibilidad.service.js";
import { catchError } from "../errors/api.error.js";

const disponibilidadSchema = z.object({
  dia: z.string().min(1, "El día es obligatorio"),
  horaInicio: z.string().min(1, "La hora de inicio es obligatoria"),
  horaFin: z.string().min(1, "La hora de fin es obligatoria"),
});

export const obtenerDisponibilidad = catchError((req, res) => {
  const { id_medico } = req.params;
  return disponibilidadService.obtenerTodasPorMedico(id_medico)
    .then((data) => {
      res.json({ message: "Disponibilidad obtenida", data });
    });
});

export const crearDisponibilidad = catchError((req, res) => {
  const validacion = disponibilidadSchema.safeParse(req.body);
  if (!validacion.success) {
    res.status(400).json({ errores: validacion.error.errors });
    return Promise.resolve();
  }
  const { id_medico } = req.params;
  return disponibilidadService.crear(id_medico, validacion.data)
    .then((nuevaDisp) => {
      res.status(201).json({ message: "Disponibilidad creada", data: nuevaDisp });
    });
});

export const actualizarDisponibilidad = catchError((req, res) => {
  const validacion = disponibilidadSchema.safeParse(req.body);
  if (!validacion.success) {
    res.status(400).json({ errores: validacion.error.errors });
    return Promise.resolve();
  }
  const { id_medico, id_disp } = req.params;
  return disponibilidadService.actualizar(id_medico, id_disp, validacion.data)
    .then((actualizada) => {
      res.json({ message: "Disponibilidad actualizada", data: actualizada });
    });
});

export const eliminarDisponibilidad = catchError((req, res) => {
  const { id_medico, id_disp } = req.params;
  return disponibilidadService.eliminar(id_medico, id_disp)
    .then(() => {
      res.status(204).send();
    });
});
