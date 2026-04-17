const medicos = [];
let idCounter = 1;

export const medicosRepository = {
  obtenerTodos: () => {
    return Promise.resolve(medicos);
  },

  obtenerPorId: (id) => {
    const medico = medicos.find((m) => m.id == parseInt(id)) || null;
    return Promise.resolve(medico);
  },

  crear: (datos) => {
    const nuevoMedico = { id: idCounter++, ...datos };
    medicos.push(nuevoMedico);
    return Promise.resolve(nuevoMedico);
  },
};
