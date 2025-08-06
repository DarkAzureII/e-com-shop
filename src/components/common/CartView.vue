<!-- components/common/CartView.vue -->
<template>
  <div
    v-if="cartStore.isOpen"
    class="fixed right-0 top-0 w-full max-w-sm h-full bg-white shadow-lg z-50 flex flex-col"
  >
    <div class="p-4 border-b flex justify-between items-center">
      <h2 class="text-xl font-bold">Shopping Cart</h2>
      <button @click="cartStore.toggleCart">
        ✕
      </button>
    </div>

    <div class="flex-1 overflow-y-auto p-4">
      <div v-if="cartStore.items.length === 0" class="text-gray-500 text-center mt-20">
        Your cart is empty.
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="item in cartStore.items"
          :key="item.cartId"
          class="flex items-center justify-between border-b pb-4"
        >
          <div class="flex-1">
            <p class="font-semibold">{{ item.name }}</p>
            <p class="text-sm text-gray-500">Size: {{ item.size }}</p>
            <p class="text-sm text-gray-500">Qty: {{ item.quantity }}</p>
            <p class="font-bold">R{{ item.price * item.quantity }}</p>
          </div>
          <button
            class="text-red-500 text-sm"
            @click="cartStore.removeItem(item.cartId)"
          >
            Remove
          </button>
        </div>
      </div>
    </div>

    <div class="p-4 border-t">
      <div class="flex justify-between items-center mb-4">
        <span class="font-semibold">Total:</span>
        <span class="font-bold">R{{ cartStore.cartTotal }}</span>
      </div>
      <router-link to="/checkout">
        <button class="w-full bg-black text-white py-3 font-bold hover:bg-gray-900">
          Go to Checkout
        </button>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
const cartStore = useCartStore()
</script>
