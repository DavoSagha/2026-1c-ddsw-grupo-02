import { turnosRepository } from "../repositories/turnos.repository.js";
import { disponibilidadRepository } from "../repositories/disponibilidad.repository.js";
import { NotFoundError, ConflictError, BadRequestError } from "../errors/api.error.js";

export const turnosService = {
  crearTurno: (datosTurno) => {
    return disponibilidadRepository.obtenerPorId(datosTurno.disponibilidadId).then((disponibilidad) => {
      if (!disponibilidad) {
        return Promise.reject(new NotFoundError("La disponibilidad indicada no existe."));
      }
      return turnosRepository.buscarPorDisponibilidad(datosTurno.disponibilidadId);
    }).then((turnoExistente) => {
      if (turnoExistente) {
        return Promise.reject(new ConflictError("El horario de disponibilidad ya ha sido reservado."));
      }
      return turnosRepository.crear({
        ...datosTurno,
        estado: "reservado",
        fechaCreacion: new Date(),
      });
    });
  },

  cancelarTurno: (turnoId) => {
    return turnosRepository.obtenerPorId(turnoId).then((turno) => {
      if (!turno) {
        return Promise.reject(new NotFoundError("Turno no encontrado."));
      }

      const ahora = new Date();
      const fechaTurno = new Date(turno.fechaHora);
      const diferenciaHoras = (fechaTurno - ahora) / (1000 * 60 * 60);

      if (diferenciaHoras < 1) {
        return Promise.reject(new BadRequestError("No se puede cancelar el turno con menos de una hora de antelación."));
      }

      return turnosRepository.eliminar(turnoId);
    });
  },

  obtenerTodos: () => {
    return turnosRepository.obtenerTodos();
  },
};
