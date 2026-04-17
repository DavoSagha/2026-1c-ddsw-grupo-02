const disponibilidades = [];
let idCounter = 1;

export const disponibilidadRepository = {
  obtenerPorMedico: (medicoId) => {
    const resultado = disponibilidades.filter((d) => d.medicoId === medicoId);
    return Promise.resolve(resultado);
  },

  obtenerPorId: (dispId) => {
    const disp = disponibilidades.find((d) => d.id === parseInt(dispId)) || null;
    return Promise.resolve(disp);
  },

  crear: (datos) => {
    const nueva = { id: idCounter++, ...datos };
    disponibilidades.push(nueva);
    return Promise.resolve(nueva);
  },

  actualizar: (dispId, datos) => {
    const index = disponibilidades.findIndex((d) => d.id === parseInt(dispId));
    if (index === -1) return Promise.resolve(null);
    disponibilidades[index] = { ...disponibilidades[index], ...datos };
    return Promise.resolve(disponibilidades[index]);
  },

  eliminar: (dispId) => {
    const index = disponibilidades.findIndex((d) => d.id === parseInt(dispId));
    if (index === -1) return Promise.resolve(false);
    disponibilidades.splice(index, 1);
    return Promise.resolve(true);
  },
};
