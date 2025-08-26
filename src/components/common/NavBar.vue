<template>
  <nav class="bg-white sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <router-link to="/" class="flex items-center">
            <img
              src="/logo.svg"
              alt="Fresh Steps Logo"
              class="h-24 sm:h-36 md:h-48 lg:h-60 xl:h-96 w-auto mt-4 sm:mt-6 md:mt-8 lg:mt-10"
            />
          </router-link>
        </div>


        <!-- Desktop Menu -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-8">
            <router-link
              to="/"
              class="text-gray-600 hover:text-black transition-colors font-medium"
              active-class="text-black font-semibold"
            >
              HOME
            </router-link>
            <router-link
              to="/shop"
              class="text-gray-600 hover:text-black transition-colors font-medium"
              active-class="text-black font-semibold"
            >
              SHOP ALL
            </router-link>
            <a href="#" class="text-gray-600 hover:text-black transition-colors font-medium">MEN</a>
            <a href="#" class="text-gray-600 hover:text-black transition-colors font-medium">WOMEN</a>
            <a href="#" class="text-gray-600 hover:text-black transition-colors font-medium">ACCESSORIES</a>
            <a href="#" class="text-gray-600 hover:text-black transition-colors font-medium">SALE</a>
          </div>
        </div>

        <!-- Cart and Mobile Menu -->
        <div class="flex items-center space-x-4">
          <button
            @click="cartStore.toggleCart()"
            class="relative p-2 text-gray-600 hover:text-black transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6m0 0h17M13 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6"></path>
            </svg>
            <span
              v-if="cartStore.cartItemCount > 0"
              class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
            >
              {{ cartStore.cartItemCount }}
            </span>
          </button>

          <button
            @click="toggleMobileMenu"
            class="md:hidden p-2 text-gray-600 hover:text-black"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-show="mobileMenuOpen" class="md:hidden bg-white border-t">
      <div class="px-2 pt-2 pb-3 space-y-1">
        <router-link to="/" @click="mobileMenuOpen = false" class="block px-3 py-2 text-gray-600 hover:text-black">HOME</router-link>
        <router-link to="/shop" @click="mobileMenuOpen = false" class="block px-3 py-2 text-gray-600 hover:text-black">SHOP ALL</router-link>
        <a href="#" class="block px-3 py-2 text-gray-600 hover:text-black">MEN</a>
        <a href="#" class="block px-3 py-2 text-gray-600 hover:text-black">WOMEN</a>
        <a href="#" class="block px-3 py-2 text-gray-600 hover:text-black">ACCESSORIES</a>
        <a href="#" class="block px-3 py-2 text-gray-600 hover:text-black">SALE</a>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const mobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}
</script>
