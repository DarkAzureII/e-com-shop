<template>
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <h2 class="text-4xl font-black text-black mb-4">SHOP BY CATEGORY</h2>
        <p class="text-gray-600 text-lg">Find your perfect style</p>
      </div>

      <!-- Categories Grid -->
      <div v-if="categories && categories.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="category in categories"
          :key="category.id"
          @click="navigateToCategory(category.slug)"
          class="relative h-80 rounded-lg overflow-hidden group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
        >
          <!-- Category Image -->
          <img
            :src="category.image"
            :alt="category.name"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            @error="handleImageError"
            loading="lazy"
          >

          <!-- Overlay -->
          <div class="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300">
            <!-- Category Content -->
            <div class="absolute bottom-6 left-6 text-white">
              <h3 class="text-3xl font-black mb-2 transform transition-transform duration-300 group-hover:translate-y-[-4px]">
                {{ category.name }}
              </h3>
              <p class="font-semibold text-lg opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                {{ category.itemCount }} {{ category.itemCount === 1 ? 'item' : 'items' }}
              </p>
              <div class="flex items-center mt-2 transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">
                <span class="font-bold">SHOP NOW</span>
                <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </div>
            </div>

            <!-- Category Badge -->
            <div class="absolute top-4 right-4">
              <span class="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold">
                {{ category.badge }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-else-if="loading" class="flex justify-center py-12">
        <svg class="animate-spin h-8 w-8 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <p class="text-gray-500 text-lg">No categories available at the moment.</p>
      </div>

      <!-- View All Categories Button -->
      <div class="text-center mt-12">
        <button
          @click="navigateToShop"
          class="bg-black text-white px-8 py-4 text-lg font-bold hover:bg-gray-800 transition-colors duration-300 transform hover:scale-105 active:scale-95 rounded-sm"
        >
          VIEW ALL PRODUCTS
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Props
// eslint-disable-next-line no-unused-vars
const props = defineProps({
  categories: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})

// Emits
const emit = defineEmits(['view-category'])

// Navigation methods
const navigateToCategory = (categorySlug) => {
  emit('view-category', categorySlug)
  router.push(`/shop?category=${categorySlug}`)
}

const navigateToShop = () => {
  router.push('/shop')
}

// Handle image loading errors
const handleImageError = (event) => {
  event.target.src = '/placeholder-category.jpg' // Fallback image
}
</script>

<style scoped>
/* Additional hover effects for category cards */
.group:hover h3 {
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7);
}

/* Smooth backdrop blur effect */
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}

/* Custom shadow for hover state */
.hover\:shadow-2xl:hover {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

/* Ensure consistent aspect ratio */
.group {
  aspect-ratio: 4/5;
}

@media (max-width: 768px) {
  .group {
    aspect-ratio: 16/9;
  }
}
</style>
