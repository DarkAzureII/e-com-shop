<!-- layouts/AdminLayout.vue -->
<template>
  <div class="min-h-screen bg-gray-100">
    <AdminNavbar />
    <div class="flex">
      <AdminSidebar />
      <main class="flex-1 p-4">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import AdminNavbar from '@/components/admin/AdminNavbar.vue'
import AdminSidebar from '@/components/admin/AdminSidebar.vue'
</script>
