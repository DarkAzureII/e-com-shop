<!-- src/views/HomeView.vue -->
<template>
  <div class="fade-in">
    <HeroSection />

    <!-- Promotional Banners -->
    <div class="bg-black text-white py-3">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex justify-center items-center space-x-8 text-sm font-semibold">
          <span>🔥 FLASH SALE - UP TO 50% OFF</span>
          <span>🚚 FREE DELIVERY ON ORDERS OVER R500</span>
          <span>💳 BUY NOW, PAY LATER WITH PAYFLEX</span>
        </div>
      </div>
    </div>

    <FeaturedProducts
      :products="featuredProducts"
      :loading="productsLoading"
      @view-product="viewProduct"
    />

    <CategorySection
      :categories="dynamicCategories"
      :loading="productsLoading"
      @view-category="viewCategory"
    />

    <ProductModal
      v-if="selectedProduct"
      :product="selectedProduct"
      @close="selectedProduct = null"
      @add-to-cart="addToCart"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useProductsStore } from '@/stores/products'
import HeroSection from '@/components/home/HeroSection.vue'
import FeaturedProducts from '@/components/home/FeaturedProducts.vue'
import CategorySection from '@/components/home/CategorySection.vue'
import ProductModal from '@/components/shop/ProductModalMain.vue'

const router = useRouter()
const cartStore = useCartStore()
const productsStore = useProductsStore()
const selectedProduct = ref(null)

const featuredProducts = computed(() => productsStore.featuredProducts)
const productsLoading = computed(() => productsStore.loading)

// Dynamic categories based on actual products with images
const dynamicCategories = computed(() => {
  const categoryConfigs = [
    {
      key: 'hoodies',
      name: 'HOODIES',
      slug: 'hoodies',
      badge: 'TRENDING',
      fallbackImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      key: 'jackets',
      name: 'JACKETS',
      slug: 'jackets',
      badge: 'NEW',
      fallbackImage: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      key: 't-shirts',
      name: 'T-SHIRTS',
      slug: 't-shirts',
      badge: 'HOT',
      fallbackImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      key: 'pants',
      name: 'PANTS',
      slug: 'pants',
      badge: 'ESSENTIAL',
      fallbackImage: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      key: 'accessories',
      name: 'ACCESSORIES',
      slug: 'accessories',
      badge: 'NEW',
      fallbackImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    }
  ]

  return categoryConfigs.map((config, index) => {
    const categoryProducts = productsStore.categories[config.key] || []
    const itemCount = categoryProducts.length

    // Get the first product's image from this category, or use fallback
    const categoryImage = categoryProducts.length > 0 && categoryProducts[0].imageDefault
      ? categoryProducts[0].imageDefault
      : config.fallbackImage

    return {
      id: index + 1,
      name: config.name,
      slug: config.slug,
      image: categoryImage,
      itemCount,
      badge: config.badge
    }
  }).filter(category => category.itemCount > 0) // Only show categories with products
})

let unsubscribe = null

onMounted(async () => {
  await productsStore.fetchProducts()
  // Set up real-time listener and store the unsubscribe function
  unsubscribe = productsStore.setupRealTimeListener()
  cartStore.initializeCart()
})

// Clean up real-time listener when component unmounts
onUnmounted(() => {
  if (unsubscribe) {
    unsubscribe()
  }
})

const viewProduct = (product) => {
  selectedProduct.value = product
}

const viewCategory = (categorySlug) => {
  // Navigate to shop with category filter
  router.push(`/shop?category=${categorySlug}`)
}

const addToCart = (product, size) => {
  cartStore.addItem(product, size)
  selectedProduct.value = null
}
</script>

<style scoped>
.fade-in {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
