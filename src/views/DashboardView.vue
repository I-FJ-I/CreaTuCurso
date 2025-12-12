<script setup>
import { ref, computed } from 'vue'; // Importamos 'computed'
import { storeToRefs } from 'pinia';
import { useUserStore } from '../stores/user';
import { useCourseStore } from '../stores/courses';

const userStore = useUserStore();
const courseStore = useCourseStore();
const { courses } = storeToRefs(courseStore);

// Estado para la categoría activa (Por defecto 'Todas')
const activeCategory = ref('Todas');

// Lista de categorías disponibles para el menú
const categories = ['Todas', 'Programación', 'Física', 'Matemáticas', 'Biología', 'Química'];

// Lógica de filtrado (COMPUTED PROPERTY)
// Si la categoría es 'Todas', devuelve todo. Si no, filtra por la propiedad category.
const filteredCourses = computed(() => {
  if (activeCategory.value === 'Todas') {
    return courses.value;
  }
  return courses.value.filter(course => course.category === activeCategory.value);
});

const showPopup = ref(false);
const selectedCourse = ref(null);

const openPopup = (c) => { selectedCourse.value = c; showPopup.value = true; };

// Función auxiliar para formatear precio
const formatPrice = (price) => {
  return price === 0 ? 'Gratis' : `${price.toFixed(2)} €`;
};

const getStars = (rating) => {
  return '★'.repeat(rating) + '☆'.repeat(5 - rating);
};

</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col md:flex-row pb-24 md:pb-0 font-sans">
    
    <aside class="hidden lg:flex flex-col w-72 bg-white h-screen sticky top-0 border-r border-gray-100 p-6 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20">
      <div class="flex items-center gap-3 mb-10 text-blue-600">
        <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5a12.083 12.083 0 01-6.16-7.422L12 14z" />
        </svg>
        <span class="text-xl font-extrabold tracking-tight text-gray-800">CreaTuCurso</span>
      </div>
      
      <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Categorías</h3>
      <nav class="space-y-2">
        <button v-for="cat in categories" :key="cat" 
          @click="activeCategory = cat"
          :class="`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 font-medium ${activeCategory === cat ? 'bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-100' : 'text-gray-600 hover:bg-gray-50'}`">
          {{ cat }}
        </button>
      </nav>
    </aside>

    <main class="flex-1 p-4 md:p-8 lg:p-10 max-w-7xl mx-auto w-full">
      
      <header class="lg:hidden flex justify-between items-center mb-6">
        <span class="font-bold text-lg text-gray-800">CreaTuCurso</span>
        <img :src="userStore.avatar" class="w-10 h-10 rounded-full border border-gray-200 shadow-sm" />
      </header>

      <div class="bg-white rounded-2xl shadow-sm p-2 mb-8 flex flex-col md:flex-row gap-3 items-center sticky top-4 z-10 md:static">
        
        <div class="relative flex-1 w-full">
          <svg class="absolute left-4 top-3.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input type="text" placeholder="Buscar cursos..." class="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
        </div>

        <div class="flex gap-2 w-full md:w-auto px-2 md:px-0">
          <select class="px-4 py-3 bg-gray-50 rounded-xl text-sm font-medium text-gray-600 border-none outline-none cursor-pointer hover:bg-gray-100"><option>Precio</option></select>
          <select class="px-4 py-3 bg-gray-50 rounded-xl text-sm font-medium text-gray-600 border-none outline-none cursor-pointer hover:bg-gray-100"><option>Nivel</option></select>
        </div>

        <div class="hidden lg:flex items-center gap-3 pl-3 border-l border-gray-100 ml-1 pr-2">
          <div class="text-right hidden xl:block">
            <div class="text-sm font-bold text-gray-800">{{ userStore.username || 'Invitado' }}</div>
            <div class="text-xs text-gray-500">Estudiante</div>
          </div>
          <img :src="userStore.avatar" class="w-10 h-10 rounded-full border border-gray-200 cursor-pointer hover:ring-2 hover:ring-blue-100 transition" />
        </div>
      </div>

      <h2 class="text-2xl font-bold text-gray-800 mb-6">
        {{ activeCategory === 'Todas' ? 'Todos los cursos' : activeCategory }}
      </h2>

      <div v-if="filteredCourses.length > 0" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        <div v-for="curso in filteredCourses" :key="curso.id" @click="openPopup(curso)" 
             class="group bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 transform hover:-translate-y-1">
          <div class="h-48 overflow-hidden relative">
            <div class="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all z-10"></div>
            <img :src="curso.image" class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
            
            <span class="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gray-800 z-20 shadow-sm border border-gray-100">
              {{ formatPrice(curso.price) }}
            </span>

          </div>
          <div class="p-6">
            <div class="text-xs font-bold text-blue-600 uppercase tracking-wide mb-1">{{ curso.category }}</div>
            <h3 class="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">{{ curso.title }}</h3>
            <p class="text-sm text-gray-500 line-clamp-2">{{ curso.description }}</p>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-20">
        <div class="text-6xl mb-4">🔍</div>
        <h3 class="text-xl font-bold text-gray-800">No hay cursos en esta categoría</h3>
        <p class="text-gray-500">Prueba a seleccionar otra categoría del menú.</p>
      </div>

    </main>

    <router-link to="/crear" class="hidden md:flex fixed bottom-10 right-10 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-full shadow-lg hover:shadow-blue-500/50 transition-all items-center gap-3 z-30 transform hover:scale-105">
      <span class="text-lg font-bold">Crear tu propio curso</span>
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
    </router-link>

    <nav class="md:hidden fixed bottom-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-200 flex justify-around p-4 z-40 pb-safe">
      <button class="text-blue-600"><svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg></button>
      <router-link to="/crear" class="bg-black text-white rounded-2xl w-12 h-12 flex items-center justify-center -mt-8 shadow-lg shadow-black/30 border-4 border-gray-50">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
      </router-link>
      <button class="text-gray-400"><svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg></button>
    </nav>

    <div v-if="showPopup" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" @click="showPopup = false"></div>
      
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh] animate-fade-in-up">
        
        <div class="h-48 sm:h-56 bg-gray-200 relative flex-shrink-0">
          <img :src="selectedCourse.image" class="w-full h-full object-cover" />
          
          <button @click="showPopup = false" class="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition backdrop-blur-md">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>

          <div class="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
            <h2 class="text-2xl sm:text-3xl font-bold text-white">{{ selectedCourse.title }}</h2>
            <p class="text-white/90 text-sm font-medium">{{ selectedCourse.category }}</p>
          </div>
        </div>

        <div class="p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1">
          
          <div class="flex flex-wrap gap-4 mb-6 text-sm">
            <div class="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-lg font-bold">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              {{ selectedCourse.level || 'Todos los niveles' }}
            </div>
            <div class="flex items-center gap-1 bg-purple-50 text-purple-700 px-3 py-1 rounded-lg font-bold">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              {{ selectedCourse.duration || 'Flexible' }}
            </div>
            <div class="flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 rounded-lg font-bold">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              {{ formatPrice(selectedCourse.price) }}
            </div>
          </div>

          <div class="mb-8">
            <h3 class="text-lg font-bold text-gray-800 mb-2">Acerca de este curso</h3>
            <p class="text-gray-600 leading-relaxed">{{ selectedCourse.description }}</p>
          </div>

          <div class="border-t border-gray-100 pt-6">
            <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center justify-between">
              Opiniones de estudiantes
              <span class="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">{{ selectedCourse.reviews?.length || 0 }}</span>
            </h3>

            <div v-if="selectedCourse.reviews && selectedCourse.reviews.length > 0" class="space-y-4">
              <div v-for="(review, idx) in selectedCourse.reviews" :key="idx" class="bg-gray-50 p-4 rounded-xl">
                <div class="flex justify-between items-start mb-1">
                  <span class="font-bold text-gray-800 text-sm">{{ review.user }}</span>
                  <span class="text-yellow-400 text-sm tracking-widest">{{ getStars(review.rating) }}</span>
                </div>
                <p class="text-gray-600 text-sm italic">"{{ review.text }}"</p>
              </div>
            </div>

            <div v-else class="text-center py-6 text-gray-400 text-sm">
              Sé el primero en opinar sobre este curso.
            </div>
          </div>
        </div>

        <div class="bg-white border-t border-gray-100 p-4 sm:p-6 flex flex-col gap-4">
          
          <div class="relative">
            <input type="text" placeholder="Envía tu comentario..." class="w-full pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
            <button class="absolute right-2 top-2 p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
            </button>
          </div>

          <div class="flex gap-3">
             <button @click="showPopup = false" class="flex-1 py-3 text-gray-500 font-bold hover:bg-gray-50 rounded-xl transition">
               Salir
             </button>
             <router-link :to="`/curso/${selectedCourse.id}`" class="flex-[2] bg-blue-600 text-white text-center py-3 rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
               Comenzar curso
               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
             </router-link>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>