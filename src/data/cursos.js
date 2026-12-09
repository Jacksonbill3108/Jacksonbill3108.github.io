export const cursos = {
  control: {
    codigo: "ELN-360",
    titulo: "Control I",
    rutaBase: "/cursos/control",
    unidades: [
      { id: "temario", titulo: "Presentación y Temario", url: "/cursos/control" },
      { id: "u1", titulo: "1. Modelado de Sistemas Físicos", url: "/cursos/control/unidad-1" },
      { id: "u2", titulo: "2. Transformada de Laplace", url: "/cursos/control/unidad-2" },
      { id: "u3", titulo: "3. Respuesta Transitoria", url: "/cursos/control/unidad-3" },
    ],
  },
  // Ejemplo de cómo escalar a otra materia en el futuro:
  // ia: {
  //   codigo: "IA-101",
  //   titulo: "Redes Neuronales Aplicadas",
  //   rutaBase: "/cursos/ia",
  //   unidades: [
  //     { id: "temario", titulo: "Presentación y Temario", url: "/cursos/ia" },
  //     { id: "u1", titulo: "1. Perceptrón y Backpropagation", url: "/cursos/ia/unidad-1" },
  //   ],
  // },
};