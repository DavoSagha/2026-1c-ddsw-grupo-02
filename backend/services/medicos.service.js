import { medicosRepository } from "../repositories/medicos.repository.js";

export const medicosService = {
  obtenerTodos: () => {
    return medicosRepository.obtenerTodos();
  },

  obtenerPorId: (id) => {
    return medicosRepository.obtenerPorId(id);
  },

  crear: (datos) => {
    return medicosRepository.crear(datos);
  },
};
