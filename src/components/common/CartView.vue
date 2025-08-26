<!-- src/components/common/CartView.vue -->
<template>
  <div
    v-if="cartStore.isOpen"
    class="fixed right-0 top-0 w-full max-w-sm h-full bg-white shadow-lg z-50 flex flex-col"
  >
    <div class="p-4 border-b flex justify-between items-center">
      <h2 class="text-xl font-bold">Shopping Cart ({{ cartStore.cartItemCount }})</h2>
      <button @click="cartStore.toggleCart" class="text-gray-500 hover:text-gray-700">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>

    <div class="flex-1 overflow-y-auto p-4">
      <div v-if="cartStore.items.length === 0" class="text-gray-500 text-center mt-20">
        <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
        <p>Your cart is empty.</p>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="item in cartStore.items"
          :key="item.cartId"
          class="flex items-center justify-between border-b pb-4"
        >
          <img :src="item.image" :alt="item.name" class="w-16 h-16 object-cover rounded">

          <div class="flex-1 ml-4">
            <p class="font-semibold">{{ item.name }}</p>
            <p class="text-sm text-gray-500">Size: {{ item.size }}</p>
            <div class="flex items-center mt-1">
              <button
                @click="decreaseQuantity(item)"
                class="w-6 h-6 bg-gray-200 rounded flex items-center justify-center"
              >-</button>
              <span class="mx-2">{{ item.quantity }}</span>
              <button
                @click="increaseQuantity(item)"
                class="w-6 h-6 bg-gray-200 rounded flex items-center justify-center"
              >+</button>
            </div>
          </div>

          <div class="text-right">
            <p class="font-bold">R{{ item.price * item.quantity }}</p>
            <button
              class="text-red-500 text-sm mt-2"
              @click="cartStore.removeItem(item.cartId)"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="p-4 border-t">
      <div class="flex justify-between items-center mb-4">
        <span class="font-semibold">Subtotal:</span>
        <span class="font-bold">R{{ cartStore.cartTotal }}</span>
      </div>

      <div class="flex justify-between items-center mb-4 text-sm text-gray-500">
        <span>Shipping:</span>
        <span>{{ cartStore.cartTotal >= 500 ? 'FREE' : 'R99' }}</span>
      </div>

      <div class="flex justify-between items-center mb-4 font-bold">
        <span>Total:</span>
        <span>R{{ cartStore.cartTotal >= 500 ? cartStore.cartTotal : cartStore.cartTotal + 99 }}</span>
      </div>

      <router-link to="/checkout" @click="cartStore.toggleCart">
        <button class="w-full bg-black text-white py-3 font-bold hover:bg-gray-900">
          Checkout
        </button>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

const increaseQuantity = (item) => {
  cartStore.updateQuantity(item.cartId, item.quantity + 1)
}

const decreaseQuantity = (item) => {
  if (item.quantity > 1) {
    cartStore.updateQuantity(item.cartId, item.quantity - 1)
  } else {
    cartStore.removeItem(item.cartId)
  }
}
</script>

<style scoped>
/* Add backdrop for cart overlay */
::v-before() {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 40;
}
</style>
