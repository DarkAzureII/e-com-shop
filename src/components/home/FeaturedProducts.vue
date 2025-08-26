<template>
  <section class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <h2 class="text-4xl font-black text-black mb-4">FEATURED PRODUCTS</h2>
        <p class="text-gray-600 text-lg">Our top picks just for you</p>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center py-12">
        <svg class="animate-spin h-8 w-8 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>

      <!-- Products Grid -->
      <div v-else-if="products && products.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="product in products"
          :key="product.id"
          @click="$emit('view-product', product)"
          @mouseenter="startImageCycling(product)"
          @mouseleave="stopImageCycling(product)"
          class="product-card bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
        >
          <!-- Product Image -->
          <div class="relative h-80 w-full overflow-hidden bg-gray-200 group">
            <!-- Default Image -->
            <img
              v-if="getImageUrl(product)"
              :src="product.imageDefault || product.image"
              :alt="product.name"
              class="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
              :class="{ 'opacity-0': hoverImageId === product.id }"
              @mouseover="hoverImageId = product.id"
              @mouseleave="hoverImageId = null"
              @error="handleImageError($event, product)"
            />

            <!-- Hover Image -->
            <img
              v-if="product.imageHover"
              :src="product.imageHover"
              :alt="product.name"
              class="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
              :class="{ 'opacity-100': hoverImageId === product.id, 'opacity-0': hoverImageId !== product.id }"
              @mouseover="hoverImageId = product.id"
              @mouseleave="hoverImageId = null"
              @error="handleImageError($event, product)"
            />

            <!-- Fallback -->
            <div
              v-else-if="!getImageUrl(product)"
              class="absolute inset-0 flex items-center justify-center bg-gray-200"
            >
              <svg class="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd" />
              </svg>
            </div>
          </div>



          <!-- Product Info -->
          <div class="p-6">
            <h3 class="text-xl font-bold text-black mb-2 group-hover:text-gray-700 transition-colors">
              {{ product.name || 'Product Name' }}
            </h3>

            <!-- Product Description -->
            <p v-if="product.description" class="text-sm text-gray-600 mb-3 line-clamp-2">
              {{ product.description }}
            </p>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <span class="text-2xl font-black text-black">R{{ formatPrice(product.price) }}</span>
                <span
                  v-if="product.originalPrice && product.originalPrice > product.price"
                  class="text-lg text-gray-500 line-through"
                >
                  R{{ formatPrice(product.originalPrice) }}
                </span>
              </div>

              <!-- Savings Badge -->
              <div
                v-if="getSavingsAmount(product) > 0"
                class="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded"
              >
                SAVE R{{ formatPrice(getSavingsAmount(product)) }}
              </div>
            </div>

            <!-- Stock Status -->
            <div class="flex items-center space-x-2 mt-2">
              <div :class="[
                'w-2 h-2 rounded-full',
                getStockStatus(product) ? 'bg-green-500' : 'bg-red-500'
              ]"></div>
              <span :class="[
                'text-xs font-semibold',
                getStockStatus(product) ? 'text-green-600' : 'text-red-600'
              ]">
                {{ getStockStatus(product) ? 'In Stock' : 'Out of Stock' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <div class="mb-4">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-6a2 2 0 00-2 2v1a2 2 0 01-2 2H8a2 2 0 01-2-2v-1a2 2 0 00-2-2H4"/>
          </svg>
        </div>
        <p class="text-gray-500 text-lg mb-2">No featured products available</p>
        <p class="text-gray-400 text-sm">Check back later for new arrivals</p>
      </div>

      <!-- View All Button -->
      <div v-if="products && products.length > 0" class="text-center mt-12">
        <button
          @click="navigateToShop"
          class="bg-black text-white px-8 py-4 text-lg font-bold hover:bg-gray-800 transition-colors duration-300 rounded-sm transform hover:scale-105 active:scale-95"
        >
          VIEW ALL PRODUCTS
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { defineProps, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const hoverImageId = ref(null)

// Props
// eslint-disable-next-line no-unused-vars
const props = defineProps({
  products: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})

// State for image cycling
const imageState = reactive({})
const hoverIntervals = ref({})

// Get all images for a product - simplified based on your store structure
const getAllImages = (product) => {
  if (!product) return []

  const images = []

  // Based on your store, check these specific properties
  if (product.imageDefault) images.push(product.imageDefault)
  if (product.imageHover) images.push(product.imageHover)
  if (product.images && Array.isArray(product.images)) {
    images.push(...product.images)
  }

  // Remove duplicates and filter out falsy values
  return [...new Set(images)].filter(Boolean)
}
const getImageUrl = (product) => {
  return product.imageDefault || product.image || null
}

// Start cycling images on hover
const startImageCycling = (product) => {
  const allImages = getAllImages(product)
  if (allImages.length <= 1) return

  // Clear any existing interval
  if (hoverIntervals.value[product.id]) {
    clearInterval(hoverIntervals.value[product.id])
  }

  // Start cycling
  let currentIndex = 0
  imageState[product.id] = 0

  const interval = setInterval(() => {
    currentIndex = (currentIndex + 1) % allImages.length
    imageState[product.id] = currentIndex
  }, 1000)

  hoverIntervals.value[product.id] = interval
}

// Stop cycling and reset to first image
const stopImageCycling = (product) => {
  if (hoverIntervals.value[product.id]) {
    clearInterval(hoverIntervals.value[product.id])
    delete hoverIntervals.value[product.id]
  }

  // Reset to first image
  imageState[product.id] = 0
}


// Get savings amount
const getSavingsAmount = (product) => {
  if (product.originalPrice && product.originalPrice > product.price) {
    return product.originalPrice - product.price
  }
  return 0
}

// Get stock status
const getStockStatus = (product) => {
  if (product.stock !== undefined) {
    return product.stock > 0
  }
  return product.inStock !== false
}

// Format price
const formatPrice = (price) => {
  return typeof price === 'number' ? price.toFixed(2) : '0.00'
}

// Quick add functionality

// Navigate to shop
const navigateToShop = () => {
  router.push('/shop')
}

// Handle image errors
const handleImageError = (event, product) => {
  console.error(`Image failed to load for ${product.name}:`, event.target.src)

  const allImages = getAllImages(product)
  const failedUrl = event.target.src
  const currentIndex = imageState[product.id] || 0

  // Try next image in the array
  const nextIndex = (currentIndex + 1) % allImages.length
  const nextImage = allImages[nextIndex]

  if (nextImage && nextImage !== failedUrl) {
    imageState[product.id] = nextIndex
  } else {
    // Use placeholder
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='
  }
}
</script>

<style scoped>
.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-image {
  transition: transform 0.5s ease;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Loading skeleton for images */
.product-card img[loading="lazy"] {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Ensure proper z-indexing */
.product-card .absolute {
  z-index: 10;
}
</style>
