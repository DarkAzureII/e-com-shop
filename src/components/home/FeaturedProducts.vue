<template>
  <section class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <h2 class="text-4xl font-black text-black mb-4">NEW ARRIVALS</h2>
        <p class="text-gray-600 text-lg">Fresh drops, hottest trends</p>
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="product in featuredProducts"
          :key="product.id"
          @click="$emit('view-product', product)"
          class="product-card bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
        >
          <!-- Product Image -->
          <div class="relative overflow-hidden">
            <img
              :src="product.image"
              :alt="product.name"
              class="product-image w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            >
            <!-- Sale Badge -->
            <div
              v-if="product.sale"
              class="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 text-sm font-bold rounded-full animate-pulse"
            >
              SALE
            </div>
            <!-- Quick Add Button (appears on hover) -->
            <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
              <button
                @click.stop="quickAdd(product)"
                class="bg-white text-black px-6 py-3 font-bold rounded-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-gray-100"
              >
                QUICK ADD
              </button>
            </div>
          </div>

          <!-- Product Info -->
          <div class="p-6">
            <h3 class="text-xl font-bold text-black mb-2 group-hover:text-gray-700 transition-colors">
              {{ product.name }}
            </h3>
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <span class="text-2xl font-black text-black">R{{ product.price }}</span>
                <span
                  v-if="product.originalPrice"
                  class="text-lg text-gray-500 line-through"
                >
                  R{{ product.originalPrice }}
                </span>
              </div>
              <!-- Savings Badge -->
              <div
                v-if="product.originalPrice"
                class="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded"
              >
                SAVE R{{ product.originalPrice - product.price }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- View All Button -->
      <div class="text-center mt-12">
        <button
          @click="navigateToShop"
          class="bg-black text-white px-8 py-4 text-lg font-bold hover:bg-gray-800 transition-colors duration-300 rounded-sm"
        >
          VIEW ALL PRODUCTS
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const productsStore = useProductsStore()
const cartStore = useCartStore()

// Get featured products from store
const featuredProducts = computed(() => productsStore.featuredProducts)

// Emit product view event to parent
defineEmits(['view-product'])

// Quick add functionality
const quickAdd = (product) => {
  cartStore.addItem(product, 'M') // Default size M
  // Could add a toast notification here
}

// Navigate to shop page
const navigateToShop = () => {
  router.push('/shop')
}
</script>

<style scoped>
.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-image {
  transition: transform 0.5s ease;
}
</style>