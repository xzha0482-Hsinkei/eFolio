// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// existing pages
import FirebaseSigninView from '@/views/FirebaseSigninView.vue'
import FirebaseRegisterView from '@/views/FirebaseRegisterView.vue'
import AddBookView from '@/views/AddBookView.vue'

// ✅ new page
import WeatherView from '@/views/WeatherView.vue'

const routes = [
  { path: '/', redirect: '/signin' },
  { path: '/signin', name: 'FireSignin', component: FirebaseSigninView },
  { path: '/register', name: 'FireRegister', component: FirebaseRegisterView },
  { path: '/addbook', name: 'AddBook', component: AddBookView },

  // ✅ Weather route
  { path: '/WeatherCheck', name: 'GetWeather', component: WeatherView },

  // fallback
  { path: '/:pathMatch(.*)*', redirect: '/signin' },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
