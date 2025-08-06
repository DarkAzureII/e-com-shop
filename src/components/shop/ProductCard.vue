<template>
  <div
    @click="$emit('view-product', product)"
    class="product-card bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
  >
    <div class="relative overflow-hidden">
      <img
        :src="product.image"
        :alt="product.name"
        class="product-image w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
      >
      <div
        v-if="product.sale"
        class="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 text-sm font-bold rounded"
      >
        SALE
      </div>
    </div>
    <div class="p-4">
      <h3 class="text-lg font-bold text-black mb-2">{{ product.name }}</h3>
      <div class="flex items-center space-x-2">
        <span class="text-xl font-black text-black">R{{ product.price }}</span>
        <span
          v-if="product.originalPrice"
          class="text-sm text-gray-500 line-through"
        >
          R{{ product.originalPrice }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})

defineEmits(['view-product'])
</script>