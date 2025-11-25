import { createRouter, createWebHistory } from 'vue-router'
const routes = [
  {
    name: 'Home',
    path: '/',
    component: () => import('../views/HomeView.vue'),
  },
  {
    name: 'ProductDetails',
    path: '/products/:productId',
    component: () => import('../views/ProductView.vue'),
  },
  {
    name: 'CategoryDetails',
    path: '/categories/:categoryId',
    component: () => import('../views/CategoryView.vue'),
  },
]
const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
