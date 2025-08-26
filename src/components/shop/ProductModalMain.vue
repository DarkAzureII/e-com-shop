<!-- src/components/shop/ProductModal.vue -->
<template>


  <!-- Background Overlay -->
  <div class="fixed inset-0 z-40 bg-gray-900/75" @click="$emit('close')"></div>

  <!-- Modal Wrapper -->
  <div class="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 sm:px-6">
    <!-- Modal Content -->
    <div
      class="relative w-full max-w-lg bg-white rounded-lg shadow-xl overflow-hidden transform transition-all"
      @click.stop
    >
      <!-- Close Button -->
      <button
        @click="$emit('close')"
        class="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Modal Body -->
      <div class="p-6">
        <h3 class="text-2xl font-bold text-gray-900 mb-4">
          {{ product.name }}
        </h3>

        <!-- Product Images with Hover -->
        <div class="relative h-80 w-full overflow-hidden rounded-lg">
          <img
            v-show="!hoverImage"
            :src="product.imageDefault"
            :alt="product.name"
            class="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            @mouseenter="hoverImage = true"
          />
          <img
            v-if="product.imageHover"
            v-show="hoverImage"
            :src="product.imageHover"
            :alt="product.name"
            class="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            @mouseleave="hoverImage = false"
          />
        </div>

        <!-- Product Details -->
        <div class="mt-6">
          <p class="text-gray-600 mb-4">{{ product.description }}</p>

          <div class="flex items-center justify-between mb-4">
            <div>
              <span class="text-2xl font-bold">R{{ product.price }}</span>
              <span v-if="product.originalPrice" class="ml-2 text-lg text-gray-500 line-through">
                R{{ product.originalPrice }}
              </span>
            </div>
            <span
              v-if="product.stock > 0"
              class="text-sm text-green-600"
            >
              In Stock ({{ product.stock }} available)
            </span>
            <span v-else class="text-sm text-red-600">
              Out of Stock
            </span>
          </div>
        </div>

        <!-- Size Selection -->
        <div class="mb-6" v-if="product.sizes?.length">
          <h4 class="text-sm font-medium text-gray-900 mb-3">Select Size</h4>
          <div class="grid grid-cols-4 gap-2">
            <button
              v-for="size in product.sizes"
              :key="size"
              @click="selectedSize = size"
              class="py-2 px-3 border rounded text-sm font-medium"
              :class="{
                'border-black': selectedSize === size,
                'border-gray-300 text-gray-900 hover:bg-gray-50': selectedSize !== size,
                'opacity-50 cursor-not-allowed': !isSizeAvailable()
              }"
              :disabled="!isSizeAvailable()"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <!-- Add to Cart -->
        <button
          @click="addToCart"
          :disabled="!selectedSize || product.stock === 0"
          class="w-full bg-black text-white py-3 px-4 rounded font-bold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ product.stock === 0 ? 'Out of Stock' : 'Add to Cart' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  product: { type: Object, required: true }
})

const emit = defineEmits(['close', 'add-to-cart'])

const hoverImage = ref(false)
const selectedSize = ref('')

// Default size selection
if (props.product.sizes?.length && props.product.stock > 0) {
  selectedSize.value = props.product.sizes[0]
}


const isSizeAvailable = () => props.product.stock > 0



const addToCart = () => {
  if (selectedSize.value && props.product.stock > 0) {
    emit('add-to-cart', props.product, selectedSize.value)
  }
}
</script>
