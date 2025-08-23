<template>
  <footer class="bg-black text-white px-6 py-12">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

      <!-- BRAND -->
      <div>
        <h2 class="text-2xl font-black mb-2">Fresh Steps</h2>
        <p class="text-gray-400 text-sm">
          Streetwear for the bold. Designed for expression and comfort.
        </p>
      </div>

      <!-- LINKS -->
      <div>
        <h3 class="font-bold mb-3">Shop</h3>
        <ul class="space-y-2 text-gray-400 text-sm">
          <li><router-link to="/" class="hover:text-white transition">Home</router-link></li>
          <li><router-link to="/shop" class="hover:text-white transition">All Products</router-link></li>
          <li><router-link to="/categories/hoodies" class="hover:text-white transition">Hoodies</router-link></li>
          <li><router-link to="/categories/jackets" class="hover:text-white transition">Jackets</router-link></li>
        </ul>
      </div>

      <!-- COMPANY -->
      <div>
        <h3 class="font-bold mb-3">Company</h3>
        <ul class="space-y-2 text-gray-400 text-sm">
          <li><router-link to="/about" class="hover:text-white transition">About Us</router-link></li>
          <li><router-link to="/contact" class="hover:text-white transition">Contact</router-link></li>
          <li><router-link to="/returns" class="hover:text-white transition">Returns</router-link></li>
          <li><router-link to="/privacy" class="hover:text-white transition">Privacy Policy</router-link></li>
        </ul>
      </div>

      <!-- SOCIAL + NEWSLETTER -->
      <div>
        <h3 class="font-bold mb-3">Stay Connected</h3>
        <div class="flex space-x-4 mb-4">
          <a href="#" class="hover:text-gray-300" aria-label="Instagram">
            <i class="fab fa-instagram text-xl"></i>
          </a>
          <a href="#" class="hover:text-gray-300" aria-label="Twitter">
            <i class="fab fa-twitter text-xl"></i>
          </a>
          <a href="#" class="hover:text-gray-300" aria-label="Facebook">
            <i class="fab fa-facebook text-xl"></i>
          </a>
        </div>
        <form @submit.prevent class="flex">
          <input
            type="email"
            placeholder="Your email"
            class="w-full px-3 py-2 rounded-l bg-gray-800 border-none placeholder-gray-400 text-white text-sm focus:outline-none"
          />
          <button
            type="submit"
            class="bg-white text-black px-4 py-2 rounded-r text-sm font-bold hover:bg-gray-200 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>

    <!-- COPYRIGHT -->
    <div class="mt-12 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
      &copy; {{ new Date().getFullYear() }} UrbanFit. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
// no logic needed unless you handle the newsletter
</script>

<!-- Make sure Font Awesome or icons are loaded globally in main.js or via CDN -->
