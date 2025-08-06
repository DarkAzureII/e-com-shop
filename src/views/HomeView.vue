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

    <FeaturedProducts @view-product="viewProduct" />
    <CategorySection />

    <ProductModal
      v-if="selectedProduct"
      :product="selectedProduct"
      @close="selectedProduct = null"
      @add-to-cart="addToCart"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import HeroSection from '@/components/home/HeroSection.vue'
import FeaturedProducts from '@/components/home/FeaturedProducts.vue'
import CategorySection from '@/components/home/CategorySection.vue'
import ProductModal from '@/components/shop/ProductModal.vue'

const cartStore = useCartStore()
const selectedProduct = ref(null)

const viewProduct = (product) => {
  selectedProduct.value = product
}

const addToCart = (product, size) => {
  cartStore.addItem(product, size)
  selectedProduct.value = null
}
</script>