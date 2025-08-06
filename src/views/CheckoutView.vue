<template>
  <div class="max-w-4xl mx-auto py-12 px-4">
    <h1 class="text-3xl font-bold mb-8">Checkout</h1>

    <!-- CART SUMMARY -->
    <div v-if="cartItems.length" class="mb-8">
      <h2 class="text-xl font-semibold mb-4">Your Cart</h2>
      <div class="space-y-4">
        <div
          v-for="item in cartItems"
          :key="item.cartId"
          class="border p-4 rounded-md flex justify-between items-center"
        >
          <div>
            <h3 class="font-semibold">{{ item.name }}</h3>
            <p class="text-sm text-gray-500">Size: {{ item.size }}</p>
            <p class="text-sm text-gray-500">Qty: {{ item.quantity }}</p>
          </div>
          <div class="font-bold">R{{ item.price * item.quantity }}</div>
        </div>
      </div>

      <div class="text-right mt-6">
        <p class="text-lg font-bold">Total: R{{ cartTotal }}</p>
      </div>
    </div>

    <!-- EMPTY CART -->
    <div v-else class="text-center text-gray-600">
      <p>Your cart is empty.</p>
    </div>

    <!-- USER INFO FORM -->
    <form @submit.prevent="placeOrder" class="mt-10 space-y-6">
      <h2 class="text-xl font-semibold">Shipping Information</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input v-model="form.name" type="text" placeholder="Full Name" class="input" required />
        <input v-model="form.email" type="email" placeholder="Email" class="input" required />
        <input v-model="form.address" type="text" placeholder="Shipping Address" class="input col-span-2" required />
        <input v-model="form.city" type="text" placeholder="City" class="input" required />
        <input v-model="form.zip" type="text" placeholder="ZIP Code" class="input" required />
      </div>

      <!-- PAYMENT (placeholder) -->
      <div>
        <h2 class="text-xl font-semibold mt-6 mb-2">Payment Method</h2>
        <select v-model="form.paymentMethod" class="input w-full" required>
          <option value="" disabled>Select payment method</option>
          <option value="card">Credit/Debit Card</option>
          <option value="payflex">Payflex</option>
          <option value="ozow">Ozow</option>
        </select>
      </div>

      <!-- SUBMIT -->
      <button
        type="submit"
        :disabled="!cartItems.length"
        class="w-full py-4 bg-black text-white font-bold text-lg rounded hover:bg-gray-800 transition"
      >
        Place Order
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'

const cartStore = useCartStore()
const router = useRouter()

const cartItems = cartStore.items
const cartTotal = cartStore.cartTotal

const form = reactive({
  name: '',
  email: '',
  address: '',
  city: '',
  zip: '',
  paymentMethod: ''
})

const placeOrder = () => {
  if (!cartItems.length) return

  // Simulate order submission
  console.log('Order placed:', {
    items: cartItems,
    total: cartTotal,
    user: { ...form }
  })

  cartStore.clearCart()

  // Redirect to order success
  router.push('/order-success')
}
</script>

<style scoped>

</style>
