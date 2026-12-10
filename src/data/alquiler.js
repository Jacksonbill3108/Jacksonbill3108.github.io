export const categoriasAlquiler = [
  { id: 'todos', label: 'Todo el Instrumental', icon: 'fa-border-all' },
  { id: 'laboratorio', label: 'Banco y Laboratorio', icon: 'fa-wave-square' },
  { id: 'diagnostico', label: 'Diagnóstico Avanzado', icon: 'fa-temperature-half' },
  // { id: 'certificacion', label: 'Certificadores de Red', icon: 'fa-network-wired' },
];

export const equiposAlquiler = [
  {
    activo: true,
    categoriaId: 'laboratorio',
    categoriaLabel: 'Laboratorio',
    nombre: 'Osciloscopio Digital Portátil',
    img: '/assets/images/rent/OSCILOSCOPIO_1.JPEG',
    alt: 'Osciloscopio Digital Portátil',
    fallback: 'Osciloscopio+Digital+1',
    specs: [
      'Ancho de Banda: 50 MHz',
      'Sample Rate: 250 MSa/s',
      'Impedancia: 1 MΩ',
      'Voltaje Máximo: ±400 V',
    ],
    precio: 100,
    waItem: 'el Osciloscopio Digital Portátil',
  },
  {
    activo: false, // Cambia a true cuando esté listo para publicar
    categoriaId: 'diagnostico',
    categoriaLabel: 'Diagnóstico',
    nombre: 'Cámara Termográfica Infrarroja',
    img: '/img/termografica_rent.jpg',
    alt: 'Cámara Termográfica',
    fallback: 'Camara+Termografica',
    descripcion:
      'Instrumento indispensable para mantenimiento predictivo. Detecte puntos calientes en tableros eléctricos, sobrecargas en líneas y fugas térmicas críticas sin contacto.',
    precio: 200,
    waItem: 'la Cámara Termográfica Infrarroja',
  },
  {
    activo: false, // Cambia a true cuando esté listo para publicar
    categoriaId: 'certificacion',
    categoriaLabel: 'Certificación',
    nombre: 'Certificador de Redes e Infraestructura',
    img: '/img/tester_rent.jpg',
    alt: 'Analizador de Redes',
    fallback: 'Analizador+de+Redes',
    descripcion:
      'Validación profesional de cableado estructurado categoría 6/6A. Emita reportes de certificación para sus clientes finales con total validez de ingeniería.',
    precio: 250,
    waItem: 'el Certificador de Redes e Infraestructura',
  },
];