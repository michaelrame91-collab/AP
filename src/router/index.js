import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import AccueilView from '@/views/AccueilView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
  {
    path: '/',
    name: 'login',
    component: LoginView
  },
  {
    path: '/accueil',
    name: 'accueil',
    component: AccueilView
  }
]
})

export default router
