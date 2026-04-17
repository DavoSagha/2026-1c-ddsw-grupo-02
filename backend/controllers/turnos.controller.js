import { turnosService } from "../services/turnos.service.js";
import { z } from "zod";
import { catchError } from "../errors/api.error.js";

const crearTurnoSchema = z.object({
  pacienteId: z.number().int().positive(),
  disponibilidadId: z.number().int().positive(),
  fechaHora: z.string().datetime({ message: "El formato de fecha y hora es inválido." }),
});

export const crearTurno = catchError((req, res) => {
  const validacion = crearTurnoSchema.safeParse(req.body);
  if (!validacion.success) {
    res.status(400).json({ error: "Datos de entrada inválidos", detalles: validacion.error.errors });
    return Promise.resolve();
  }

  return turnosService.crearTurno(validacion.data)
    .then((nuevoTurno) => {
      res.status(201).json({ message: "Turno creado exitosamente.", data: nuevoTurno });
    });
});

export const cancelarTurno = catchError((req, res) => {
  const { id } = req.params;
  return turnosService.cancelarTurno(id)
    .then(() => {
      res.status(204).send();
    });
});

export const obtenerTurnos = catchError((req, res) => {
  return turnosService.obtenerTodos()
    .then((data) => {
      res.json({ message: "Lista de todos los turnos", data });
    });
});
