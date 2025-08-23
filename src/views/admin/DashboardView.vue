<template>
    <div class="p-6">
      <h1 class="text-2xl font-bold mb-6">Dashboard</h1>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <DashboardCard
          title="Total Sales"
          :value="`R${dashboardData.totalSales}`"
          icon="💰"
          trend="up"
        />
        <DashboardCard
          title="New Orders"
          :value="dashboardData.newOrders"
          icon="📦"
          trend="up"
        />
        <DashboardCard
          title="Products"
          :value="dashboardData.totalProducts"
          icon="👕"
          trend="neutral"
        />
      </div>

      <div class="bg-white rounded-lg shadow p-6 mb-6">
        <h2 class="text-xl font-semibold mb-4">Recent Orders</h2>
        <OrdersTable :orders="recentOrders" />
      </div>
    </div>
</template>

<script setup>
import DashboardCard from '@/components/admin/DashboardCard.vue'
import OrdersTable from '@/components/admin/OrdersTable.vue'
import { ref, onMounted } from 'vue'
import { useAdminStore } from '@/stores/admin'

const adminStore = useAdminStore()
const dashboardData = ref({
  totalSales: 0,
  newOrders: 0,
  totalProducts: 0
})
const recentOrders = ref([])

onMounted(async () => {
  console.log("connected")
  await adminStore.fetchDashboardData()
  dashboardData.value = adminStore.dashboardData
  recentOrders.value = adminStore.recentOrders
})
</script>
