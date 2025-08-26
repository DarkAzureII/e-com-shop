<!-- src/views/CheckoutView.vue -->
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
          <div class="flex items-center">
            <img :src="item.image" :alt="item.name" class="w-16 h-16 object-cover rounded mr-4">
            <div>
              <h3 class="font-semibold">{{ item.name }}</h3>
              <p class="text-sm text-gray-500">Size: {{ item.size }}</p>
              <p class="text-sm text-gray-500">Qty: {{ item.quantity }}</p>
            </div>
          </div>
          <div class="font-bold">R{{ item.price * item.quantity }}</div>
        </div>
      </div>

      <div class="text-right mt-6">
        <p class="text-lg font-bold">Total: R{{ cartTotal }}</p>
      </div>
    </div>

    <!-- EMPTY CART -->
    <div v-else class="text-center text-gray-600 py-12">
      <p class="text-lg mb-4">Your cart is empty.</p>
      <router-link to="/shop" class="bg-black text-white px-6 py-3 rounded font-bold hover:bg-gray-800">
        Continue Shopping
      </router-link>
    </div>

    <!-- CHECKOUT FORM -->
    <form v-if="cartItems.length" @submit.prevent="placeOrder" class="mt-10 space-y-6">
      <h2 class="text-xl font-semibold">Shipping Information</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input v-model="form.name" type="text" class="input" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <input v-model="form.email" type="email" class="input" required />
        </div>
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Shipping Address *</label>
          <input v-model="form.address" type="text" class="input" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">City *</label>
          <input v-model="form.city" type="text" class="input" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ZIP Code *</label>
          <input v-model="form.zip" type="text" class="input" required />
        </div>
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input v-model="form.phone" type="tel" class="input" />
        </div>
      </div>

      <!-- PAYMENT METHOD -->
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
        :disabled="processing"
        class="w-full py-4 bg-black text-white font-bold text-lg rounded hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ processing ? 'Processing...' : 'Place Order' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from 'firebase/firestore'
import { db } from '@/firebase'

const cartStore = useCartStore()
const router = useRouter()

const cartItems = cartStore.items
const cartTotal = cartStore.cartTotal
const processing = ref(false)

const form = reactive({
  name: '',
  email: '',
  address: '',
  city: '',
  zip: '',
  phone: '',
  paymentMethod: ''
})

const placeOrder = async () => {
  processing.value = true

  try {
    // Create order in Firebase
    const orderData = {
      items: cartItems,
      total: cartTotal,
      customer: { ...form },
      status: 'pending',
      paymentMethod: form.paymentMethod,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }

    const docRef = await addDoc(collection(db, 'orders'), orderData)

    // Update product stock levels
    for (const item of cartItems) {
      const productRef = doc(db, 'products', item.id)
      const sizeField = `stock_${item.size.toLowerCase()}`

      await updateDoc(productRef, {
        [sizeField]: increment(-item.quantity),
        stock: increment(-item.quantity)
      })
    }

    // Clear cart
    cartStore.clearCart()

    // Redirect to success page
    router.push(`/order-success?orderId=${docRef.id}`)
  } catch (error) {
    console.error('Error placing order:', error)
    alert('There was an error placing your order. Please try again.')
  } finally {
    processing.value = false
  }
}
</script>

<style scoped>

</style>
