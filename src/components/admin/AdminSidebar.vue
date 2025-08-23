<template>
  <div class="w-64 bg-gray-800 text-white min-h-screen">
    <div class="p-4">
      <h2 class="text-xl font-bold">Admin Panel</h2>
    </div>
    <nav class="mt-6">
      <router-link
        to="/admin"
        class="flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white"
        active-class="bg-gray-900 text-white"
      >
        <i class="fas fa-tachometer-alt mr-3"></i>
        Dashboard
      </router-link>
      <router-link
        to="/admin/products"
        class="flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white"
        active-class="bg-gray-900 text-white"
      >
        <i class="fas fa-tshirt mr-3"></i>
        Products
      </router-link>
      <router-link
        to="/admin/orders"
        class="flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white"
        active-class="bg-gray-900 text-white"
      >
        <i class="fas fa-shopping-bag mr-3"></i>
        Orders
      </router-link>
    </nav>
  </div>
</template>

<script setup>
// No logic needed for basic sidebar
</script>
