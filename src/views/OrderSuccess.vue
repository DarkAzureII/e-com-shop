<!-- src/views/OrderSuccess.vue -->
<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
      <div class="mb-6">
        <svg class="w-16 h-16 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
      </div>

      <h1 class="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
      <p class="text-gray-600 mb-2">Thank you for your purchase.</p>
      <p class="text-gray-600 mb-6">Your order ID is: <span class="font-semibold">{{ orderId }}</span></p>

      <p class="text-gray-600 mb-8">
        We've sent a confirmation email to your inbox with all the details.
        You'll receive another email when your order ships.
      </p>

      <div class="space-y-4">
        <router-link
          to="/shop"
          class="block w-full bg-black text-white py-3 px-4 rounded font-bold hover:bg-gray-800"
        >
          Continue Shopping
        </router-link>

        <router-link
          to="/"
          class="block w-full border border-gray-300 text-gray-900 py-3 px-4 rounded font-bold hover:bg-gray-50"
        >
          Back to Home
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const orderId = ref('')

onMounted(() => {
  orderId.value = route.query.orderId || 'N/A'
})
</script>
