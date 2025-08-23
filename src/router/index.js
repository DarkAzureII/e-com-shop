// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/HomeView.vue'
import Shop from '../views/ShopView.vue'
import Checkout from '../views/CheckoutView.vue'
import Success from '../views/OrderSuccess.vue'
import AdminLayout from '../layouts/AdminLayout.vue'  // Import the layout
import AdminDashboard from '../views/admin/DashboardView.vue'
import AdminProducts from '../views/admin/ProductView.vue'
import AdminOrders from '../views/admin/OrdersView.vue'
import AdminLogin from '../views/admin/LoginView.vue'
import { useAdminStore } from '@/stores/admin'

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
    },
    // Admin routes with nested structure
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'AdminDashboard',
          component: AdminDashboard
        },
        {
          path: 'products',
          name: 'AdminProducts',
          component: AdminProducts
        },
        {
          path: 'orders',
          name: 'AdminOrders',
          component: AdminOrders
        }
      ]
    },
    {
      path: '/admin/login',
      name: 'AdminLogin',
      component: AdminLogin
    }
  ]
})

// Navigation guard remains the same
router.beforeEach(async (to, from, next) => {
  const adminStore = useAdminStore()
  if (to.meta.requiresAuth) {
    if (adminStore.isAuthenticated) {
      next()
    } else {
      next('/admin/login')
    }
  } else {
    next()
  }
})

export default router
