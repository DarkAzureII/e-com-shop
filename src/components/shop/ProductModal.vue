<template>
  <!-- Modal Overlay -->
  <div
    @click="closeModal"
    class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in"
  >
    <!-- Modal Content -->
    <div
      @click.stop
      class="bg-white rounded-lg max-w-4xl w-full max-h-screen overflow-y-auto animate-scale-in"
    >
      <!-- Close Button -->
      <div class="relative">
        <button
          @click="closeModal"
          class="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors duration-200"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <!-- Product Content Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2">
          <!-- Product Images -->
          <div class="p-6 md:p-8">
            <div class="space-y-4">
              <!-- Main Product Image -->
              <div class="aspect-square rounded-lg overflow-hidden bg-gray-100">
                <img
                  :src="currentImage"
                  :alt="product.name"
                  class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                >
              </div>

              <!-- Image Thumbnails -->
              <div class="flex space-x-2" v-if="productImages.length > 1">
                <button
                  v-for="(image, index) in productImages"
                  :key="index"
                  @click="setCurrentImage(image)"
                  :class="[
                    'w-16 h-16 rounded-md overflow-hidden border-2 transition-all duration-200',
                    currentImage === image ? 'border-black' : 'border-gray-200 hover:border-gray-400'
                  ]"
                >
                  <img :src="image" :alt="`${product.name} view ${index + 1}`" class="w-full h-full object-cover">
                </button>
              </div>
            </div>
          </div>

          <!-- Product Details -->
          <div class="p-6 md:p-8 flex flex-col">
            <!-- Product Title & Price -->
            <div class="mb-6">
              <h1 class="text-3xl font-black text-black mb-4">{{ product.name }}</h1>
              <div class="flex items-center space-x-4 mb-4">
                <span class="text-3xl font-black text-black">R{{ product.price }}</span>
                <span
                  v-if="product.originalPrice"
                  class="text-xl text-gray-500 line-through"
                >
                  R{{ product.originalPrice }}
                </span>
                <span
                  v-if="product.sale"
                  class="bg-red-500 text-white px-3 py-1 text-sm font-bold rounded"
                >
                  {{ salePercentage }}% OFF
                </span>
              </div>

              <!-- Stock Status -->
              <div class="flex items-center space-x-2 mb-4">
                <div :class="[
                  'w-3 h-3 rounded-full',
                  inStock ? 'bg-green-500' : 'bg-red-500'
                ]"></div>
                <span :class="[
                  'text-sm font-semibold',
                  inStock ? 'text-green-600' : 'text-red-600'
                ]">
                  {{ inStock ? 'In Stock' : 'Out of Stock' }}
                </span>
              </div>
            </div>

            <!-- Product Description -->
            <div class="mb-6">
              <p class="text-gray-600 leading-relaxed">
                {{ productDescription }}
              </p>
            </div>

            <!-- Size Selection -->
            <div class="mb-6">
              <div class="flex items-center justify-between mb-3">
                <h3 class="text-lg font-bold">SIZE</h3>
                <button class="text-sm text-gray-600 hover:text-black underline">
                  Size Guide
                </button>
              </div>
              <div class="grid grid-cols-4 gap-3">
                <button
                  v-for="size in availableSizes"
                  :key="size.name"
                  @click="selectSize(size.name)"
                  :disabled="!size.available"
                  :class="[
                    'py-3 px-4 border-2 font-bold transition-all duration-200 text-center',
                    selectedSize === size.name
                      ? 'border-black bg-black text-white'
                      : size.available
                        ? 'border-gray-300 hover:border-black hover:bg-gray-50'
                        : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                  ]"
                >
                  {{ size.name }}
                </button>
              </div>
              <p v-if="!selectedSize" class="text-red-500 text-sm mt-2">Please select a size</p>
            </div>

            <!-- Quantity Selection -->
            <div class="mb-6">
              <h3 class="text-lg font-bold mb-3">QUANTITY</h3>
              <div class="flex items-center space-x-4">
                <button
                  @click="decreaseQuantity"
                  :disabled="quantity <= 1"
                  class="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  -
                </button>
                <span class="text-lg font-semibold min-w-[2rem] text-center">{{ quantity }}</span>
                <button
                  @click="increaseQuantity"
                  :disabled="quantity >= maxQuantity"
                  class="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Add to Cart Button -->
            <button
              @click="addToCart"
              :disabled="!selectedSize || !inStock"
              class="w-full bg-black text-white py-4 text-lg font-bold hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 mb-4"
            >
              {{ !inStock ? 'OUT OF STOCK' : 'ADD TO CART' }}
            </button>

            <!-- Buy Now Button -->
            <button
              @click="buyNow"
              :disabled="!selectedSize || !inStock"
              class="w-full border-2 border-black text-black py-4 text-lg font-bold hover:bg-black hover:text-white disabled:border-gray-400 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors duration-200 mb-6"
            >
              BUY NOW
            </button>

            <!-- Product Info -->
            <div class="text-sm text-gray-600 space-y-3 mt-auto">
              <div class="flex items-center">
                <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                </svg>
                <span>Free delivery on orders over R500</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
                <span>30-day return policy</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 0h.01M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
                <span>Pay with Payflex, Ozow, or card</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
                <span>Secure checkout guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// Props
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

// Emits
const emit = defineEmits(['close', 'add-to-cart', 'buy-now'])

// Reactive data
const selectedSize = ref('')
const quantity = ref(1)
const currentImage = ref('')
const maxQuantity = ref(10)
const inStock = ref(true)

// Product images (in real app, this would come from product data)
const productImages = ref([
  props.product.image,
  // Add more images here in real implementation
])

// Available sizes
const availableSizes = ref([
  { name: 'XS', available: true },
  { name: 'S', available: true },
  { name: 'M', available: true },
  { name: 'L', available: true },
  { name: 'XL', available: false },
  { name: 'XXL', available: true }
])

// Product description
const productDescription = computed(() => {
  return `Premium quality streetwear piece crafted from high-grade materials. Features modern cut and contemporary styling perfect for urban fashion enthusiasts. Comfortable fit with attention to detail in every stitch.`
})

// Computed properties
const salePercentage = computed(() => {
  if (props.product.originalPrice && props.product.sale) {
    const discount = props.product.originalPrice - props.product.price
    return Math.round((discount / props.product.originalPrice) * 100)
  }
  return 0
})

// Methods
const closeModal = () => {
  emit('close')
}

const setCurrentImage = (image) => {
  currentImage.value = image
}

const selectSize = (size) => {
  selectedSize.value = size
}

const increaseQuantity = () => {
  if (quantity.value < maxQuantity.value) {
    quantity.value++
  }
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const addToCart = () => {
  if (selectedSize.value && inStock.value) {
    emit('add-to-cart', {
      product: props.product,
      size: selectedSize.value,
      quantity: quantity.value
    })
  }
}

const buyNow = () => {
  if (selectedSize.value && inStock.value) {
    emit('buy-now', {
      product: props.product,
      size: selectedSize.value,
      quantity: quantity.value
    })
  }
}

// Initialize current image
onMounted(() => {
  currentImage.value = productImages.value[0]
})
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}

.animate-scale-in {
  animation: scaleIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

</style>