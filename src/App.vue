<template>
  <div id="app" class="min-h-screen bg-white">
    <NavBar v-if="!isAdminRoute" />
    <main>
      <router-view />
    </main>
    <Footer v-if="!isAdminRoute" />
    <Cart v-if="!isAdminRoute" />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import NavBar from './components/common/NavBar.vue'
import Footer from './components/common/FooterView.vue'
import Cart from './components/common/CartView.vue'

const route = useRoute()
const isAdminRoute = computed(() => route.path.startsWith('/admin'))

const cartStore = useCartStore()

onMounted(() => {
  cartStore.initializeCart()
})
</script>
