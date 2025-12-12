<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '../stores/user';
import { useCourseStore } from '../stores/courses';

const router = useRouter();
const userStore = useUserStore();
const courseStore = useCourseStore();

const courseData = ref({
  title: '',
  description: '',
  category: 'Programación',
  numExercises: 10
});

const questions = ref([
  { id: 1, title: 'Ejercicio 1', type: 'Selección única' },
  { id: 2, title: 'Ejercicio 2', type: 'Selección única' },
  { id: 3, title: 'Ejercicio 3', type: 'Verdadero/Falso' },
]);

const activeQuestionIndex = ref(0);

const saveCourse = () => {
  if (!courseData.value.title) return alert("¡Debes ponerle nombre al curso!");
  
  const newCourse = {
    ...courseData.value,
    questions: questions.value,
    image: null // Se autogenerará en el store
  };

  courseStore.addCourse(newCourse);
  router.push('/cursos');
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-24 md:pb-10 font-sans">
    
    <header class="bg-white shadow-sm sticky top-0 z-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button @click="router.back()" class="p-2 hover:bg-gray-100 rounded-full transition text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          </button>
          <span class="text-xl font-bold text-gray-800 tracking-tight">CreaTuCurso</span>
        </div>
        <img :src="userStore.avatar" class="w-10 h-10 rounded-full border border-gray-200" />
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        
        <div class="p-6 md:p-8 border-b border-gray-100 bg-white">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div class="md:col-span-4">
              <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">Nombre del curso</label>
              <input v-model="courseData.title" type="text" placeholder="Ej. Introducción a Vue" class="w-full pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
            </div>
            <div class="md:col-span-5">
              <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">Descripción</label>
              <input v-model="courseData.description" type="text" placeholder="¿De qué trata?" class="w-full pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
            </div>
            <div class="md:col-span-3">
               <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">Categoría</label>
               <select v-model="courseData.category" class="w-full pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none cursor-pointer">
                 <option>Programación</option>
                 <option>Ciencias</option>
                 <option>Física</option>
               </select>
            </div>
          </div>
        </div>

        <div class="flex flex-col md:flex-row h-auto md:min-h-[500px]">
          <aside class="w-full md:w-1/3 bg-gray-50 border-r border-gray-200 p-4">
            <h3 class="font-bold text-gray-700 mb-4 px-2">Ejercicios</h3>
            <div class="space-y-2 overflow-y-auto max-h-60 md:max-h-[450px]">
              <div v-for="(q, idx) in questions" :key="q.id" @click="activeQuestionIndex = idx"
                   :class="`p-4 rounded-xl cursor-pointer border transition-all ${activeQuestionIndex === idx ? 'bg-white border-blue-500 shadow-md ring-1 ring-blue-100' : 'bg-white border-transparent hover:border-gray-300 shadow-sm'}`">
                <div class="font-bold text-gray-800 text-sm">{{ q.title }}</div>
                <div class="text-xs text-gray-400">{{ q.type }}</div>
              </div>
            </div>
          </aside>

          <div class="w-full md:w-2/3 p-6 md:p-8 bg-white">
            <h3 class="text-lg font-extrabold text-gray-800 mb-6 flex items-center gap-2">
              <span class="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">{{ activeQuestionIndex + 1 }}</span>
              Editar Ejercicio
            </h3>
            <div class="space-y-5">
              <div>
                <label class="block text-xs uppercase font-bold text-gray-400 mb-1 ml-1">Pregunta</label>
                <input type="text" placeholder="Escribe la pregunta..." class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div class="relative">
                <label class="block text-xs font-bold text-green-600 mb-1 ml-1">Respuesta Correcta</label>
                <input type="text" class="w-full p-3 pl-4 border-2 border-green-100 bg-green-50 rounded-lg focus:border-green-500 outline-none" placeholder="Respuesta correcta" />
              </div>
              <div v-for="i in 3" :key="i">
                 <label class="block text-xs font-bold text-gray-400 mb-1 ml-1">Opción incorrecta {{ i }}</label>
                 <input type="text" class="w-full p-3 border border-gray-300 rounded-lg focus:border-red-300 outline-none" :placeholder="`Distractor ${i}`" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="hidden md:flex justify-end gap-4 mt-8 px-2">
        <button class="px-6 py-3 text-gray-500 font-bold hover:text-red-500">Cancelar</button>
        <button @click="saveCourse" class="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-0.5">
          Guardar curso
        </button>
      </div>
    </main>

    <div class="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 flex justify-between items-center z-30 pb-safe">
       <button class="p-3 text-gray-500 hover:bg-gray-100 rounded-full">✖</button>
       <button @click="saveCourse" class="flex-1 mx-4 bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg">Guardar</button>
    </div>
  </div>
</template>