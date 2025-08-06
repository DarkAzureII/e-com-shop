import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/HomeView.vue'
import Shop from '../views/ShopView.vue'
import Checkout from '../views/CheckoutView.vue'
import Success from '../views/OrderSuccess.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/shop',
      name: 'shop',
      component: Shop
    },
    {
      path: '/checkout',
      name: 'Checkout',
      component: Checkout
    },
    {
      path: '/order-success',
      name: 'OrderSuccess',
      component: Success
    }
  ]
})

export default router
