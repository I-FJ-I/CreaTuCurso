<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
// 👇 CORRECCIÓN AQUÍ: Importamos solo lo necesario y desde el archivo correcto
import { useCourseStore } from '../stores/courses'; 

const route = useRoute();
const router = useRouter();
const courseStore = useCourseStore();

// Estado del Curso
const currentCourse = ref(null);
const loading = ref(true);

// Estado del Juego
const currentQIndex = ref(0);
const score = ref(0);
const mistakes = ref(0);
const quizFinished = ref(false);

// Estado de la Pregunta Actual
const answered = ref(false);
const selectedOption = ref(null);
const textInput = ref('');
const isTextCorrect = ref(null);

// Cargar datos
onMounted(() => {
  const courseId = route.params.id;
  const found = courseStore.getCourseById(courseId);
  
  if (found) {
    currentCourse.value = found;
  } else {
    router.push('/cursos');
  }
  loading.value = false;
});

// Computed para las preguntas (con seguridad por si están vacías)
const questions = computed(() => currentCourse.value?.questions || []);

const currentQuestion = computed(() => {
  if (!questions.value.length) return null;
  return questions.value[currentQIndex.value];
});

// --- LÓGICA DE RESPUESTA ---

const handleOptionClick = (index) => {
  if (answered.value) return;
  selectedOption.value = index;
  checkAnswer(index === currentQuestion.value.correct);
};

const handleBooleanClick = (boolValue) => {
  if (answered.value) return;
  selectedOption.value = boolValue;
  checkAnswer(boolValue === currentQuestion.value.correct);
};

const submitTextAnswer = () => {
  if (answered.value || !textInput.value.trim()) return;
  const userAnswer = textInput.value.trim().toLowerCase();
  const correctAnswer = currentQuestion.value.answer.toLowerCase();
  const correct = userAnswer === correctAnswer;
  isTextCorrect.value = correct;
  checkAnswer(correct);
};

const checkAnswer = (isCorrect) => {
  answered.value = true;
  if (isCorrect) {
    score.value++;
  } else {
    mistakes.value++;
  }
};

const nextQuestion = () => {
  if (currentQIndex.value < questions.value.length - 1) {
    currentQIndex.value++;
    answered.value = false;
    selectedOption.value = null;
    textInput.value = '';
    isTextCorrect.value = null;
  } else {
    quizFinished.value = true;
  }
};

const getOptionClass = (index) => {
  const base = "w-full p-6 text-left rounded-2xl border-2 transition-all duration-300 relative overflow-hidden font-semibold text-lg md:text-xl ";
  if (!answered.value) return base + "bg-white border-transparent shadow-md hover:border-blue-300 hover:shadow-lg text-gray-700";
  if (index === currentQuestion.value.correct) return base + "bg-green-600 border-green-600 text-white shadow-green-500/40 shadow-xl scale-[1.02] z-10"; 
  if (index === selectedOption.value) return base + "bg-red-600 border-red-600 text-white shadow-red-500/40 shadow-xl opacity-90"; 
  return base + "bg-gray-100 border-transparent text-gray-400 opacity-50"; 
};
</script>
<template>
  <div v-if="!loading && currentCourse" class="min-h-screen bg-gray-50 flex flex-col font-sans">
    
    <div class="bg-white shadow-sm sticky top-0 z-30 px-4 py-4 md:px-8 flex justify-between items-center">
      <div class="flex items-center gap-3">
        <button @click="router.back()" class="p-2 hover:bg-gray-100 rounded-full transition text-gray-600">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        </button>
        <div>
          <h1 class="font-bold text-gray-900 leading-tight truncate max-w-[200px] md:max-w-md">{{ currentCourse.title }}</h1>
          <p class="text-xs text-gray-500 font-medium uppercase tracking-wide">{{ currentCourse.category }}</p>
        </div>
      </div>
      <div v-if="!quizFinished" class="flex items-end flex-col text-sm font-medium">
        <div class="text-green-600">{{ score }} aciertos</div>
        <div class="text-red-500">{{ mistakes }} fallos</div>
      </div>
    </div>

    <div v-if="quizFinished" class="flex-1 flex flex-col items-center justify-center p-8 animate-fade-in-up">
      <div class="bg-white p-10 rounded-3xl shadow-xl text-center max-w-lg w-full">
        <div class="text-6xl mb-4">🏆</div>
        <h2 class="text-3xl font-extrabold text-gray-800 mb-2">¡Curso Completado!</h2>
        <p class="text-gray-500 mb-8">Has demostrado tus conocimientos en {{ currentCourse.title }}</p>
        
        <div class="flex justify-center gap-8 mb-8">
          <div class="text-center">
            <div class="text-4xl font-bold text-blue-600">{{ score }}</div>
            <div class="text-xs uppercase font-bold text-gray-400">Aciertos</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-red-500">{{ mistakes }}</div>
            <div class="text-xs uppercase font-bold text-gray-400">Fallos</div>
          </div>
        </div>

        <button @click="router.push('/cursos')" class="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition">
          Volver al catálogo
        </button>
      </div>
    </div>

    <div v-else-if="questions.length > 0" class="flex-1 flex flex-col items-center justify-center p-4 md:p-8 w-full max-w-5xl mx-auto">
      
      <div class="w-full bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-12 mb-8 text-center border border-gray-100 relative transition-all">
        <div class="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-bold shadow-sm">
          Pregunta {{ currentQIndex + 1 }}/{{ questions.length }}
        </div>
        
        <div class="mb-4 text-gray-400">
           <span v-if="currentQuestion.type === 'text'">✍️ Escribe tu respuesta</span>
           <span v-else-if="currentQuestion.type === 'boolean'">⚖️ Verdadero o Falso</span>
           <span v-else>👉 Selecciona una opción</span>
        </div>

        <h2 class="text-2xl md:text-3xl font-extrabold text-gray-800 leading-tight">
          {{ currentQuestion.title }}
        </h2>
      </div>

      <div v-if="currentQuestion.type === 'single'" class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
        <button v-for="(opt, index) in currentQuestion.options" :key="index" @click="handleOptionClick(index)" :class="getOptionClass(index)">
          <span class="relative z-10 flex justify-between items-center">
            {{ opt }}
            <svg v-if="answered && index === currentQuestion.correct" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
            <svg v-if="answered && index === selectedOption && index !== currentQuestion.correct" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12"></path></svg>
          </span>
        </button>
      </div>

      <div v-else-if="currentQuestion.type === 'boolean'" class="flex flex-col sm:flex-row gap-6 w-full max-w-3xl">
        <button @click="handleBooleanClick(true)" 
          :class="`flex-1 p-8 rounded-2xl border-2 font-bold text-xl transition-all ${
            !answered ? 'bg-white border-transparent shadow-md hover:border-blue-300' :
            (currentQuestion.correct === true ? 'bg-green-600 text-white border-green-600' : (selectedOption === true ? 'bg-red-600 text-white border-red-600' : 'bg-gray-100 text-gray-400 opacity-50'))
          }`">
          Verdadero
        </button>
        <button @click="handleBooleanClick(false)" 
          :class="`flex-1 p-8 rounded-2xl border-2 font-bold text-xl transition-all ${
            !answered ? 'bg-white border-transparent shadow-md hover:border-blue-300' :
            (currentQuestion.correct === false ? 'bg-green-600 text-white border-green-600' : (selectedOption === false ? 'bg-red-600 text-white border-red-600' : 'bg-gray-100 text-gray-400 opacity-50'))
          }`">
          Falso
        </button>
      </div>

      <div v-else-if="currentQuestion.type === 'text'" class="w-full max-w-2xl">
        <div class="relative">
          <input 
            v-model="textInput" 
            @keyup.enter="submitTextAnswer"
            :disabled="answered"
            type="text" 
            placeholder="Escribe aquí..." 
            :class="`w-full p-6 rounded-2xl border-2 text-xl outline-none transition-all shadow-sm ${
              !answered ? 'border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100' :
              (isTextCorrect ? 'border-green-500 bg-green-50 text-green-900' : 'border-red-500 bg-red-50 text-red-900')
            }`"
          />
          <button 
            v-if="!answered" 
            @click="submitTextAnswer"
            class="absolute right-3 top-3 bottom-3 bg-blue-600 text-white px-6 rounded-xl font-bold hover:bg-blue-700 transition">
            Comprobar
          </button>
          
          <div v-if="answered" class="mt-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100 text-center animate-fade-in-up">
            <span v-if="isTextCorrect" class="text-green-600 font-bold text-lg">¡Correcto! 🎉</span>
            <span v-else class="text-red-500 font-bold text-lg">
              Incorrecto. La respuesta era: <span class="text-gray-800 underline">{{ currentQuestion.answer }}</span>
            </span>
          </div>
        </div>
      </div>

    </div>

    <div v-else class="flex-1 flex flex-col items-center justify-center p-8 text-center">
      <div class="text-6xl mb-4">🚧</div>
      <h2 class="text-2xl font-bold text-gray-800">Este curso aún no tiene ejercicios.</h2>
      <p class="text-gray-500 mb-6">Estamos trabajando en ello. ¡Vuelve pronto!</p>
      <button @click="router.back()" class="text-blue-600 font-bold hover:underline">Volver atrás</button>
    </div>

    <div v-if="questions.length > 0 && !quizFinished" class="bg-white border-t border-gray-100 p-4 md:p-6 flex justify-end items-center sticky bottom-0 z-20 pb-safe">
      <button 
        v-if="answered" 
        @click="nextQuestion" 
        class="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-700 hover:shadow-blue-500/50 transition-all transform hover:-translate-y-1 flex items-center gap-2 animate-bounce-short">
        {{ currentQIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados' }}
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
      </button>
    </div>

  </div>
</template>

<style scoped>
@keyframes bounce-short {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}
.animate-bounce-short {
  animation: bounce-short 1s infinite;
}
</style>