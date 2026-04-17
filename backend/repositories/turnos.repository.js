const turnos = [];
let idCounter = 1;

export const turnosRepository = {
  obtenerTodos: () => {
    return Promise.resolve(turnos);
  },

  obtenerPorId: (id) => {
    const turno = turnos.find((t) => t.id === parseInt(id)) || null;
    return Promise.resolve(turno);
  },

  buscarPorDisponibilidad: (disponibilidadId) => {
    const turno = turnos.find((t) => t.disponibilidadId === disponibilidadId) || null;
    return Promise.resolve(turno);
  },

  crear: (datos) => {
    const nuevo = { id: idCounter++, ...datos };
    turnos.push(nuevo);
    return Promise.resolve(nuevo);
  },

  eliminar: (id) => {
    const index = turnos.findIndex((t) => t.id === parseInt(id));
    if (index === -1) return Promise.resolve(false);
    turnos.splice(index, 1);
    return Promise.resolve(true);
  },
};
