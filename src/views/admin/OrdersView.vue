<!-- views/admin/OrdersView.vue -->
<template>
    <div class="p-6">
      <h1 class="text-2xl font-bold mb-6">Orders</h1>

      <div class="flex items-center mb-4 space-x-4">
        <div class="flex-1 max-w-md">
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Search orders..."
            class="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <select
          v-model="statusFilter"
          class="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div class="bg-white rounded-lg shadow overflow-hidden">
        <OrdersTable
          :orders="filteredOrders"
          :loading="ordersLoading"
          @view="viewOrder"
          @update-status="updateOrderStatus"
        />
      </div>

      <div class="mt-4 flex justify-center">
        <button
          v-if="orders.length > 0"
          @click="loadMoreOrders"
          :disabled="ordersLoading"
          class="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded transition"
        >
          {{ ordersLoading ? 'Loading...' : 'Load More' }}
        </button>
      </div>

      <OrderModal
        v-if="selectedOrder"
        :order="selectedOrder"
        @close="selectedOrder = null"
      />
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAdminStore } from '@/stores/admin'
import OrdersTable from '@/components/admin/OrdersTable.vue'
import OrderModal from '@/components/admin/OrderModal.vue'

const adminStore = useAdminStore()
const orders = ref([])
const searchQuery = ref('')
const statusFilter = ref('')
const selectedOrder = ref(null)
const ordersLoading = ref(false)

const filteredOrders = computed(() => {
  return orders.value.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (order.customer?.name?.toLowerCase().includes(searchQuery.value.toLowerCase()) || '') ||
      (order.customer?.email?.toLowerCase().includes(searchQuery.value.toLowerCase()) || '')

    const matchesStatus = statusFilter.value ? order.status === statusFilter.value : true

    return matchesSearch && matchesStatus
  })
})

onMounted(async () => {
  await adminStore.fetchOrders()
  orders.value = adminStore.orders
  ordersLoading.value = adminStore.ordersLoading
})

const loadMoreOrders = async () => {
  await adminStore.fetchOrders(true)
  orders.value = adminStore.orders
  ordersLoading.value = adminStore.ordersLoading
}

const viewOrder = (order) => {
  selectedOrder.value = order
}

const updateOrderStatus = async (orderId, newStatus) => {
  try {
    await adminStore.updateOrderStatus(orderId, newStatus)
    // Refresh orders list
    await adminStore.fetchOrders()
    orders.value = adminStore.orders
  } catch (error) {
    console.error('Error updating order status:', error)
  }
}
</script>
