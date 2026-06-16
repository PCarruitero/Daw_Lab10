import { createRouter, createWebHistory } from 'vue-router'

import MatriculaView from '../views/MatriculaView.vue'
import ConstanciaView from '../views/ConstanciaView.vue'

const routes = [
  {
    path: '/',
    component: MatriculaView
  },
  {
  path: '/constancia/:cui',
  component: ConstanciaView
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})