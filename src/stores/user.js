import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const username = ref('')
  const avatar = ref('https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff') // Avatar por defecto

  function login(name) {
    username.value = name
    // Genera un avatar basado en el nombre
    avatar.value = `https://ui-avatars.com/api/?name=${name}&background=0D8ABC&color=fff`
  }

  return { username, avatar, login }
})