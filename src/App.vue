<template>
  <div id="app" class="min-h-screen bg-white">
    <NavBar />
    <main>
      <router-view />
    </main>
    <Footer />
    <Cart />
  </div>
</template>

<script setup>
import NavBar from './components/common/NavBar.vue'
import Footer from './components/common/FooterView.vue'
import Cart from './components/common/CartView.vue'
</script>
