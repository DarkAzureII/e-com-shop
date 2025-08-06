<template>
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <h2 class="text-4xl font-black text-black mb-4">SHOP BY CATEGORY</h2>
        <p class="text-gray-600 text-lg">Find your perfect style</p>
      </div>

      <!-- Categories Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
          >

          <!-- Overlay -->
          <div class="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300">
            <!-- Category Content -->
            <div class="absolute bottom-6 left-6 text-white">
              <h3 class="text-3xl font-black mb-2 transform transition-transform duration-300 group-hover:translate-y-[-4px]">
                {{ category.name }}
              </h3>
              <p class="font-semibold text-lg opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                {{ category.itemCount }} items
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

      <!-- View All Categories Button -->
      <div class="text-center mt-12">
        <button
          @click="navigateToShop"
          class="bg-black text-white px-8 py-4 text-lg font-bold hover:bg-gray-800 transition-colors duration-300 transform hover:scale-105 active:scale-95"
        >
          VIEW ALL PRODUCTS
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Categories data
const categories = ref([
  {
    id: 1,
    name: "MEN'S",
    slug: 'mens',
    image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    itemCount: 156,
    badge: 'TRENDING'
  },
  {
    id: 2,
    name: "WOMEN'S",
    slug: 'womens',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    itemCount: 203,
    badge: 'NEW'
  },
  {
    id: 3,
    name: 'ACCESSORIES',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    itemCount: 89,
    badge: 'HOT'
  }
])

// Navigation methods
const navigateToCategory = (categorySlug) => {
  // You can implement category filtering here
  router.push(`/shop?category=${categorySlug}`)
}

const navigateToShop = () => {
  router.push('/shop')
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