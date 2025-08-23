<template>
  <div class="fixed inset-0 overflow-y-auto z-50">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <div class="fixed inset-0 transition-opacity" aria-hidden="true">
        <div class="absolute inset-0 bg-gray-500 opacity-75" @click="$emit('close')"></div>
      </div>

      <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

      <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div class="sm:flex sm:items-start">
            <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
              <div class="flex justify-between items-start">
                <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">
                  Order #{{ order.id.slice(0, 8) }}
                </h3>
                <span
                  class="px-3 py-1 rounded-full text-sm font-medium"
                  :class="statusClasses[order.status]"
                >
                  {{ order.status }}
                </span>
              </div>

              <div class="grid grid-cols-1 gap-8 mt-4 sm:grid-cols-2">
                <!-- Order Details -->
                <div>
                  <h4 class="text-md font-medium text-gray-900 mb-3">Order Details</h4>
                  <div class="space-y-2">
                    <p class="text-sm text-gray-600">
                      <span class="font-medium">Date:</span> {{ formatDate(order.createdAt) }}
                    </p>
                    <p class="text-sm text-gray-600">
                      <span class="font-medium">Total:</span> R{{ order.total }}
                    </p>
                    <p class="text-sm text-gray-600">
                      <span class="font-medium">Payment Method:</span> {{ order.payment?.method || 'N/A' }}
                    </p>
                    <p class="text-sm text-gray-600">
                      <span class="font-medium">Payment Status:</span> {{ order.payment?.status || 'N/A' }}
                    </p>
                  </div>
                </div>

                <!-- Customer Information -->
                <div>
                  <h4 class="text-md font-medium text-gray-900 mb-3">Customer Information</h4>
                  <div class="space-y-2">
                    <p class="text-sm text-gray-600">
                      <span class="font-medium">Name:</span> {{ order.customer?.name }}
                    </p>
                    <p class="text-sm text-gray-600">
                      <span class="font-medium">Email:</span> {{ order.customer?.email }}
                    </p>
                    <p class="text-sm text-gray-600">
                      <span class="font-medium">Phone:</span> {{ order.customer?.phone || 'N/A' }}
                    </p>
                  </div>
                </div>

                <!-- Shipping Address -->
                <div v-if="order.shipping">
                  <h4 class="text-md font-medium text-gray-900 mb-3">Shipping Address</h4>
                  <div class="text-sm text-gray-600 space-y-1">
                    <p>{{ order.shipping?.address1 }}</p>
                    <p v-if="order.shipping?.address2">{{ order.shipping.address2 }}</p>
                    <p>{{ order.shipping?.city }}, {{ order.shipping?.province }}</p>
                    <p>{{ order.shipping?.postalCode }}</p>
                    <p>{{ order.shipping?.country }}</p>
                  </div>
                </div>

                <!-- Order Items -->
                <div class="sm:col-span-2">
                  <h4 class="text-md font-medium text-gray-900 mb-3">Items</h4>
                  <div class="border-t border-gray-200">
                    <div v-for="item in order.items" :key="item.id" class="py-4 border-b border-gray-200">
                      <div class="flex items-center">
                        <div class="flex-shrink-0 h-16 w-16">
                          <img :src="item.image || '/placeholder-product.jpg'" :alt="item.name" class="h-full w-full object-cover rounded">
                        </div>
                        <div class="ml-4 flex-1">
                          <div class="flex justify-between">
                            <h5 class="text-sm font-medium text-gray-900">{{ item.name }}</h5>
                            <p class="text-sm text-gray-900">R{{ item.price }}</p>
                          </div>
                          <p class="text-sm text-gray-500">Size: {{ item.size }}</p>
                          <p class="text-sm text-gray-500">Qty: {{ item.quantity }}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="mt-5 sm:mt-6">
                <button
                  type="button"
                  @click="$emit('close')"
                  class="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black sm:text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  order: {
    type: Object,
    required: true
  }
})

defineEmits(['close'])

const statusClasses = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800'
}

const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A'
  const date = timestamp.toDate()
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
