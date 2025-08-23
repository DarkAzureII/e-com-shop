<template>
  <header class="bg-white shadow-sm">
    <div class="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
      <h1 class="text-xl font-bold text-gray-900">Fresh Steps</h1>
      <div class="flex items-center space-x-4">
        <button class="text-gray-500 hover:text-gray-700">
          <span class="sr-only">Notifications</span>
          <i class="fas fa-bell"></i>
        </button>
        <div class="relative">
          <button @click="toggleDropdown" class="flex items-center space-x-2">
            <span class="text-gray-700">{{ user.name }}</span>
            <img class="h-8 w-8 rounded-full" :src="user.avatar" alt="User avatar">
          </button>
          <div v-if="showDropdown" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</a>
            <a href="#" @click="logout" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</a>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'

const router = useRouter()
const adminStore = useAdminStore()
const showDropdown = ref(false)
const user = ref({
  name: 'Admin User',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
})

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}

const logout = () => {
  adminStore.logout()
  router.push('/admin/login')
}
</script>
