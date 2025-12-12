import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue' // Selector de cursos
import CreateCourseView from '../views/CreateCourseView.vue'
import CoursePlayerView from '../views/CoursePlayerView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView
    },
    {
      path: '/cursos',
      name: 'dashboard',
      component: DashboardView
    },
    {
      path: '/crear',
      name: 'create',
      component: CreateCourseView
    },
    {
      path: '/curso/:id',
      name: 'player',
      component: CoursePlayerView
    }
  ]
})

export default router