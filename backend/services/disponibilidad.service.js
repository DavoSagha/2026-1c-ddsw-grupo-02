import { disponibilidadRepository } from "../repositories/disponibilidad.repository.js";
import { medicosRepository } from "../repositories/medicos.repository.js";
import { NotFoundError } from "../errors/api.error.js";

export const disponibilidadService = {
  obtenerTodasPorMedico: (medicoId) => {
    return medicosRepository.obtenerPorId(medicoId).then((medico) => {
      if (!medico) {
        return Promise.reject(new NotFoundError("Médico no encontrado."));
      }
      return disponibilidadRepository.obtenerPorMedico(medicoId);
    });
  },

  crear: (medicoId, datos) => {
    return medicosRepository.obtenerPorId(medicoId).then((medico) => {
      if (!medico) {
        return Promise.reject(new NotFoundError("Médico no encontrado."));
      }
      return disponibilidadRepository.crear({ medicoId, ...datos });
    });
  },

  actualizar: (medicoId, dispId, datos) => {
    return disponibilidadRepository.obtenerPorId(dispId).then((disp) => {
      if (!disp || disp.medicoId !== medicoId) {
        return Promise.reject(new NotFoundError("Disponibilidad no encontrada."));
      }
      return disponibilidadRepository.actualizar(dispId, datos);
    });
  },

  eliminar: (medicoId, dispId) => {
    return disponibilidadRepository.obtenerPorId(dispId).then((disp) => {
      if (!disp || disp.medicoId !== medicoId) {
        return Promise.reject(new NotFoundError("Disponibilidad no encontrada."));
      }
      return disponibilidadRepository.eliminar(dispId);
    });
  },
};
