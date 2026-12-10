export const cursos = {
  control: {
    slug: 'control',
    codigo: 'ELN-360',
    titulo: 'Teoría de Control I',
    categoria: 'control',
    categoriaLabel: 'Control & Sistemas',
    accent: 'sky', // Identidad visual Cian/Azul
    icono: 'fa-wave-square',
    nivel: 'Intermedio · Ingeniería',
    rutaBase: '/cursos/control',
    descripcion:
      'Modelado matemático de sistemas físicos, análisis en el dominio de Laplace, respuesta transitoria y estabilidad en lazo cerrado.',
    herramientas: ['Calculadora Laplace', 'Simulador 2do Orden', 'Python Control'],
    unidades: [
      {
        id: 'temario',
        titulo: 'Presentación y Temario',
        url: '/cursos/control',
        esIndice: true,
      },
      {
        id: 'u1',
        titulo: '1. Modelado de Sistemas Físicos',
        url: '/cursos/control/unidad-1',
        duracion: '15 min lectura + video',
        resumen:
          'Representación matemática de sistemas eléctricos, mecánicos y electromecánicos mediante ecuaciones diferenciales.',
        temas: [
          '1.1. Conceptos básicos: planta, sensor, actuador y perturbaciones',
          '1.2. Sistemas de lazo abierto vs. lazo cerrado',
          '1.3. Analogías físico-matemáticas y linealización',
        ],
      },
      {
        id: 'u2',
        titulo: '2. Transformada de Laplace y Función de Transferencia',
        url: '/cursos/control/unidad-2',
        duracion: '20 min lectura + herramienta',
        resumen:
          'Paso del dominio del tiempo al dominio complejo s, álgebra de bloques y obtención de G(s).',
        temas: [
          '2.1. Transformada directa e inversa de Laplace',
          '2.2. Polos, ceros y estabilidad en el plano complejo',
          '2.3. Reducción de diagramas de bloques y flujo de señal',
        ],
      },
      {
        id: 'u3',
        titulo: '3. Análisis de Respuesta Transitoria',
        url: '/cursos/control/unidad-3',
        duracion: '25 min lectura + simulación',
        resumen:
          'Evaluación temporal de sistemas de primer y segundo orden ante entradas escalón, rampa e impulso.',
        temas: [
          '3.1. Constante de tiempo τ en sistemas de primer orden',
          '3.2. Factor de amortiguamiento ζ y frecuencia natural ωn',
          '3.3. Cálculo de sobreimpulso (%OS), tiempo pico y establecimiento',
        ],
      },
    ],
  },

  programacion: {
    slug: 'programacion',
    codigo: 'PRG-101',
    titulo: 'Programación Aplicada con Python',
    categoria: 'software',
    categoriaLabel: 'Software & Algoritmos',
    accent: 'emerald', // Identidad visual Esmeralda/Terminal
    icono: 'fa-brands fa-python',
    nivel: 'Fundamental · Práctico',
    rutaBase: '/cursos/programacion',
    descripcion:
      'Lógica algorítmica, estructuras de datos, automatización de cálculos técnicos y fundamentos de procesamiento científico en Python.',
    herramientas: ['Scripts Ejecutables', 'NumPy / SciPy', 'Ejercicios Guiados'],
    unidades: [
      {
        id: 'temario',
        titulo: 'Presentación y Temario',
        url: '/cursos/programacion',
        esIndice: true,
      },
      {
        id: 'u1',
        titulo: '1. Fundamentos, Variables y Tipado',
        url: '/cursos/programacion/unidad-1',
        duracion: '12 min lectura + práctica',
        resumen:
          'Sintaxis base de Python, tipos de datos primitivos, operadores aritméticos y entrada/salida por consola.',
        temas: [
          '1.1. Entorno de trabajo y ejecución de scripts',
          '1.2. Variables dinámicas: int, float, str y bool',
          '1.3. Operadores matemáticos y expresiones lógicas',
        ],
      },
      {
        id: 'u2',
        titulo: '2. Estructuras de Control y Funciones',
        url: '/cursos/programacion/unidad-2',
        duracion: '18 min lectura + ejercicios',
        resumen:
          'Toma de decisiones con condicionales, iteración con bucles y modularización mediante funciones reutilizables.',
        temas: [
          '2.1. Condicionales compuestos (if / elif / else)',
          '2.2. Ciclos for y while aplicados a series numéricas',
          '2.3. Definición de funciones, parámetros y retorno de valores',
        ],
      },
    ],
  },
};