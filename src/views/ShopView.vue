<!-- src/views/ShopView.vue -->
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-black">SHOP ALL</h1>

        <!-- Filters -->
        <div class="flex space-x-4">
          <select v-model="selectedCategory" class="border rounded px-3 py-2">
            <option value="">All Categories</option>
            <option value="hoodies">Hoodies</option>
            <option value="jackets">Jackets</option>
            <option value="t-shirts">T-Shirts</option>
            <option value="pants">Pants</option>
            <option value="accessories">Accessories</option>
          </select>

          <select v-model="sortBy" class="border rounded px-3 py-2">
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="featured">Featured First</option>
          </select>
        </div>
      </div>

      <!-- Products Grid -->
      <div v-if="loading" class="flex justify-center py-12">
        <svg class="animate-spin h-8 w-8 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div
          v-for="product in filteredProducts"
          :key="product.id"
          @click="viewProduct(product)"
          class="product-card bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
        >
          <!-- Product Image with Hover Effect -->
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
          <div class="p-4">
            <h3 class="text-lg font-bold text-black mb-2">{{ product.name }}</h3>
            <p v-if="product.description" class="text-sm text-gray-600 mb-3 line-clamp-2">
              {{ product.description }}
            </p>
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <span class="text-xl font-black text-black">R{{ formatPrice(product.price) }}</span>
                <span
                  v-if="product.originalPrice && product.originalPrice > product.price"
                  class="text-lg text-gray-500 line-through"
                >
                  R{{ formatPrice(product.originalPrice) }}
                </span>
              </div>
              <!-- Stock Status -->
              <div v-if="product.stock !== undefined" class="text-sm">
                <span v-if="product.stock > 0" class="text-green-600">In Stock</span>
                <span v-else class="text-red-600">Out of Stock</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="!loading && filteredProducts.length === 0" class="text-center py-12">
        <div class="mb-4">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-6a2 2 0 00-2 2v1a2 2 0 01-2 2H8a2 2 0 01-2-2v-1a2 2 0 00-2-2H4"/>
          </svg>
        </div>
        <p class="text-gray-500 text-lg mb-2">No products found</p>
        <p class="text-gray-400 text-sm">Try adjusting your filters or check back later</p>
      </div>
    </div>

    <ProductModal
      v-if="selectedProduct"
      :product="selectedProduct"
      @close="selectedProduct = null"
      @add-to-cart="addToCart"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useProductsStore } from '@/stores/products'
import ProductModal from '@/components/shop/ProductModalMain.vue'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const productsStore = useProductsStore()
const selectedProduct = ref(null)
const selectedCategory = ref('')
const sortBy = ref('newest')
const loading = ref(true)

// Get category from URL query parameter
if (route.query.category) {
  selectedCategory.value = route.query.category
}

const filteredProducts = computed(() => {
  const publishedProducts = productsStore.publishedProducts || []
  let products = [...publishedProducts]

  // Filter by category
  if (selectedCategory.value) {
    products = products.filter(product => product.category === selectedCategory.value)
  }

  // Sort products
  switch (sortBy.value) {
    case 'price-low':
      products.sort((a, b) => a.price - b.price)
      break
    case 'price-high':
      products.sort((a, b) => b.price - a.price)
      break
    case 'featured':
      products.sort((a, b) => {
        if (a.featured && !b.featured) return -1
        if (!a.featured && b.featured) return 1
        return 0
      })
      break
    case 'newest':
    default:
      products.sort((a, b) => {
        if (a.createdAt && b.createdAt) {
          return b.createdAt.toDate() - a.createdAt.toDate()
        }
        return 0
      })
      break
  }

  return products
})

let unsubscribe = null

onMounted(async () => {
  if (productsStore.products.length === 0) {
    await productsStore.fetchProducts()
  }
  // Set up real-time listener
  unsubscribe = productsStore.setupRealTimeListener()
  loading.value = false
})
const getImageUrl = (product) => {
  return product.imageDefault || product.image || null
}
// Clean up real-time listener when component unmounts
onUnmounted(() => {
  if (unsubscribe) {
    unsubscribe()
  }
})

const viewProduct = (product) => {
  selectedProduct.value = product
}

const addToCart = (product, size) => {
  cartStore.addItem(product, size)
  selectedProduct.value = null
}

// Format price to show proper decimal places
const formatPrice = (price) => {
  return typeof price === 'number' ? price.toFixed(2) : '0.00'
}

// Handle image loading errors
const handleImageError = (event) => {
  event.target.src = '/placeholder-image.jpg' // Fallback image
}

// Watch for category changes in URL
watch(() => route.query.category, (newCategory) => {
  selectedCategory.value = newCategory || ''
})

// Watch for category changes and update URL
watch(selectedCategory, (newCategory) => {
  const query = { ...route.query }
  if (newCategory) {
    query.category = newCategory
  } else {
    delete query.category
  }
  router.replace({ query })
})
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
  -webkit-line-clamp: 2;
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
</style>
