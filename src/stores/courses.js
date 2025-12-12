import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([
    // --- PROGRAMACIÓN ---
    { 
      id: 1, 
      title: 'Trabajo en equipo', 
      category: 'Programación',
      price: 0,
      level: 'Principiante',
      duration: '2h 30m',
      description: 'Mejora tus habilidades sociales y dinámicas de grupo.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=60',
      reviews: [
        { user: 'Fran', text: 'Este curso me ha ayudado mucho.', rating: 5 },
        { user: 'Iván', text: 'Podrían mejorar las preguntas.', rating: 3 }
      ],
      questions: [
        { id: 101, type: 'single', title: 'Si tu compañero se retrasa, ¿qué haces?', options: ['Ignorarlo', 'Ofrecer ayuda', 'Quejarte al jefe', 'Hacer su trabajo'], correct: 1 },
        { id: 102, type: 'boolean', title: 'La escucha activa implica interrumpir para opinar rápido.', correct: false },
        { id: 103, type: 'text', title: 'Completa: La capacidad de ponerse en el lugar del otro es la...', answer: 'empatía' }
      ]
    },
    { 
      id: 2, 
      title: 'Vue 3 desde Cero', 
      category: 'Programación',
      price: 29.90,
      level: 'Intermedio',
      duration: '12h 15m',
      description: 'Domina el framework progresivo de JavaScript.',
      image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=500&q=60',
      reviews: [{ user: 'Maria', text: 'Genial para empezar.', rating: 5 }],
      questions: [
        { id: 201, type: 'single', title: '¿Qué función define estado reactivo en Composition API?', options: ['reactive()', 'ref()', 'state()', 'Las dos primeras'], correct: 3 },
        { id: 202, type: 'text', title: '¿Cómo se llama el gestor de estado oficial de Vue?', answer: 'pinia' },
        { id: 203, type: 'boolean', title: '¿Vue 3 permite múltiples nodos raíz en el template?', correct: true }
      ]
    },
    { 
      id: 3, 
      title: 'Python para Data Science', 
      category: 'Programación',
      price: 49.99,
      level: 'Avanzado',
      duration: '20h 00m',
      description: 'Analiza datos complejos con Pandas y NumPy.',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=500&q=60',
      reviews: [],
      questions: [
        { id: 301, type: 'single', title: '¿Qué librería se usa para estructuras de datos y análisis?', options: ['Pandas', 'Requests', 'Flask', 'Django'], correct: 0 },
        { id: 302, type: 'boolean', title: 'Matplotlib sirve principalmente para crear servidores web.', correct: false },
        { id: 303, type: 'text', title: 'Escribe el nombre del IDE interactivo popular en Data Science (Notebook):', answer: 'jupyter' }
      ]
    },

    // --- BIOLOGÍA ---
    { 
      id: 4, 
      title: 'Biología Marina', 
      category: 'Biología',
      price: 19.99,
      level: 'Intermedio',
      duration: '5h 15m',
      description: 'Explora la biodiversidad de los océanos.',
      image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=500&q=60',
      reviews: [{ user: 'Ana', text: 'Imágenes increíbles.', rating: 5 }],
      questions: [
        { id: 401, type: 'text', title: '¿Cuál es el animal más grande del océano?', answer: 'ballena azul' },
        { id: 402, type: 'single', title: '¿Qué estructura forman los corales?', options: ['Bosques', 'Arrecifes', 'Tundras', 'Desiertos'], correct: 1 },
        { id: 403, type: 'boolean', title: 'Los tiburones son mamíferos.', correct: false }
      ]
    },
    { 
      id: 5, 
      title: 'Genética Moderna', 
      category: 'Biología',
      price: 15.00,
      level: 'Avanzado',
      duration: '8h 30m',
      description: 'Del ADN a la edición genética con CRISPR.',
      image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=500&q=60',
      reviews: [],
      questions: [
        { id: 501, type: 'single', title: '¿Cuál NO es una base nitrogenada del ADN?', options: ['Adenina', 'Uracilo', 'Guanina', 'Timina'], correct: 1 },
        { id: 502, type: 'boolean', title: 'CRISPR es una tecnología de edición genética.', correct: true },
        { id: 503, type: 'text', title: '¿Cómo se llama la forma de doble hélice del material genético?', answer: 'adn' }
      ]
    },
    { 
      id: 6, 
      title: 'Botánica: Plantas Medicinales', 
      category: 'Biología',
      price: 0,
      level: 'Principiante',
      duration: '3h 45m',
      description: 'Identificación y usos de plantas comunes.',
      image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=500&q=60',
      reviews: [],
      questions: [
        { id: 601, type: 'single', title: '¿Qué parte de la planta suele absorber nutrientes?', options: ['Hojas', 'Raíz', 'Flor', 'Tallo'], correct: 1 },
        { id: 602, type: 'text', title: 'Planta conocida por aliviar quemaduras (gel):', answer: 'aloe vera' },
        { id: 603, type: 'boolean', title: 'La fotosíntesis se realiza principalmente de noche.', correct: false }
      ]
    },

    // --- FÍSICA ---
    { 
      id: 7, 
      title: 'Física Cuántica Básica', 
      category: 'Física',
      price: 0,
      level: 'Avanzado',
      duration: '8h 00m',
      description: 'Introducción al mundo subatómico.',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=500&q=60',
      reviews: [{ user: 'Penny', text: '¡Lo entiendo!', rating: 5 }],
      questions: [
        { id: 701, type: 'single', title: '¿Qué animal usó Schrödinger para su experimento mental?', options: ['Perro', 'Ratón', 'Gato', 'Loro'], correct: 2 },
        { id: 702, type: 'boolean', title: 'La luz puede comportarse como onda y como partícula a la vez.', correct: true },
        { id: 703, type: 'text', title: 'Partícula elemental portadora de la luz:', answer: 'foton' }
      ]
    },
    { 
      id: 8, 
      title: 'Astrofísica: Agujeros Negros', 
      category: 'Física',
      price: 12.99,
      level: 'Intermedio',
      duration: '6h 20m',
      description: 'Viaje al centro de la galaxia y la gravedad.',
      image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=500&q=60',
      reviews: [],
      questions: [
        { id: 801, type: 'text', title: '¿Cómo se llama el límite de no retorno de un agujero negro?', answer: 'horizonte de sucesos' },
        { id: 802, type: 'single', title: '¿Qué ocurre con el tiempo cerca de un agujero negro?', options: ['Se acelera', 'Se detiene', 'Se ralentiza', 'Va marcha atrás'], correct: 2 },
        { id: 803, type: 'boolean', title: 'Nada, ni siquiera la luz, puede escapar de un agujero negro.', correct: true }
      ]
    },

    // --- MATEMÁTICAS ---
    { 
      id: 9, 
      title: 'Álgebra Lineal', 
      category: 'Matemáticas',
      price: 12.50,
      level: 'Universitario',
      duration: '15h 00m',
      description: 'Matrices y vectores explicados sencillamente.',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=500&q=60',
      reviews: [],
      questions: [
        { id: 901, type: 'single', title: '¿Cómo se llama una matriz con 1 en la diagonal y 0 en el resto?', options: ['Nula', 'Identidad', 'Inversa', 'Transpuesta'], correct: 1 },
        { id: 902, type: 'boolean', title: 'Un vector tiene magnitud y dirección.', correct: true },
        { id: 903, type: 'text', title: 'Resultado de multiplicar cualquier matriz por la matriz nula:', answer: 'matriz nula' }
      ]
    },
    { 
      id: 10, 
      title: 'Cálculo Diferencial', 
      category: 'Matemáticas',
      price: 0,
      level: 'Intermedio',
      duration: '10h 00m',
      description: 'Aprende a derivar e integrar funciones.',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=500&q=60',
      reviews: [{ user: 'Alex', text: 'Muy útil.', rating: 4 }],
      questions: [
        { id: 1001, type: 'text', title: '¿Cuál es la derivada de x^2?', answer: '2x' },
        { id: 1002, type: 'single', title: 'La operación inversa a la derivada es la...', options: ['Suma', 'Integral', 'Potencia', 'Límite'], correct: 1 },
        { id: 1003, type: 'boolean', title: 'La derivada de una constante siempre es 1.', correct: false }
      ]
    },

    // --- QUÍMICA ---
    { 
      id: 11, 
      title: 'Química Orgánica', 
      category: 'Química',
      price: 0,
      level: 'Intermedio',
      duration: '9h 30m',
      description: 'Estructura y reactividad del carbono.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=500&q=60',
      reviews: [],
      questions: [
        { id: 1101, type: 'single', title: '¿Cuántos enlaces puede formar el Carbono?', options: ['2', '3', '4', '6'], correct: 2 },
        { id: 1102, type: 'text', title: 'Fórmula química del metano:', answer: 'ch4' },
        { id: 1103, type: 'boolean', title: 'El benceno es un compuesto aromático.', correct: true }
      ]
    },
    { 
      id: 12, 
      title: 'Laboratorio en Casa', 
      category: 'Química',
      price: 9.99,
      level: 'Principiante',
      duration: '4h 00m',
      description: 'Experimentos seguros con materiales caseros.',
      image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=500&q=60',
      reviews: [{ user: 'Marta', text: 'Divertido.', rating: 5 }],
      questions: [
        { id: 1201, type: 'single', title: '¿Qué gas se produce al mezclar vinagre y bicarbonato?', options: ['Oxígeno', 'Dióxido de Carbono', 'Helio', 'Nitrógeno'], correct: 1 },
        { id: 1202, type: 'boolean', title: 'Siempre debes usar gafas de protección, incluso en casa.', correct: true },
        { id: 1203, type: 'text', title: 'Nombre común del ácido acético diluido que tienes en la cocina:', answer: 'vinagre' }
      ]
    }
  ])
  
  function addCourse(newCourse) {
    newCourse.id = Date.now()
    if (!newCourse.image) {
      newCourse.image = `https://placehold.co/600x400/2563eb/ffffff?text=${encodeURIComponent(newCourse.title)}`
    }
    if (newCourse.price === undefined) newCourse.price = 0;
    // Datos por defecto para nuevos cursos
    newCourse.reviews = [];
    newCourse.level = 'Principiante';
    newCourse.duration = '1h 00m';
    
    courses.value.push(newCourse)
  }

  const getCourseById = (id) => {
    return courses.value.find(c => c.id == id)
  }

  return { courses, addCourse, getCourseById }
})