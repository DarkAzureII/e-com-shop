<template>
    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold">Products</h1>
        <button
          @click="showAddModal"
          class="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition flex items-center"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Add Product
        </button>
      </div>
      <!-- Search and Filter -->
      <div class="mb-6 flex items-center space-x-4">
        <div class="relative flex-1 max-w-md">
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Search products..."
            class="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          >
          <svg class="w-5 h-5 absolute left-3 top-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <select
          v-model="categoryFilter"
          class="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="">All Categories</option>
          <option value="hoodies">Hoodies</option>
          <option value="jackets">Jackets</option>
          <option value="t-shirts">T-Shirts</option>
          <option value="pants">Pants</option>
          <option value="accessories">Accessories</option>
        </select>
        <select
          v-model="statusFilter"
          class="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>
      <!-- Products Table -->
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <ProductsTable
          :products="filteredProducts"
          :loading="productsLoading"
          @edit="editProduct"
          @delete="confirmDelete"
        />
      </div>
      <!-- Load More Button -->
      <div class="mt-4 flex justify-center">
        <button
          v-if="hasMoreProducts && !productsLoading"
          @click="loadMoreProducts"
          class="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded transition flex items-center"
        >
          Load More
          <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>
        <div v-else-if="productsLoading" class="py-4">
          <svg class="animate-spin h-5 w-5 text-black mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      </div>
      <!-- Add/Edit Product Modal -->
      <ProductModal
        v-if="showModal"
        :product="selectedProduct"
        @close="closeModal"
        @save="saveProduct"
      />
      <!-- Delete Confirmation Modal -->
      <ConfirmationModal
        v-if="showDeleteModal"
        title="Delete Product"
        :message='`Are you sure you want to delete "${productToDeleteName}"? This action cannot be undone.`'
        @confirm="deleteProduct"
        @cancel="showDeleteModal = false"
      />
    </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAdminStore } from '@/stores/admin'
import ProductsTable from '@/components/admin/ProductsTable.vue'
import ProductModal from '@/components/admin/ProductModal.vue'
import ConfirmationModal from '@/components/admin/ConfirmationModal.vue'

const adminStore = useAdminStore()
const products = ref([])
const showModal = ref(false)
const selectedProduct = ref(null)
const showDeleteModal = ref(false)
const productToDelete = ref(null)
const productToDeleteName = ref('')
const productsLoading = ref(false)
const searchQuery = ref('')
const categoryFilter = ref('')
const statusFilter = ref('')
const hasMoreProducts = ref(true)

// Filter products based on search and filters
const filteredProducts = computed(() => {
  return products.value.filter(product => {
    if (!product) return false

    const matchesSearch = (product.name && product.name.toLowerCase().includes(searchQuery.value.toLowerCase())) ||
      (product.description && product.description.toLowerCase().includes(searchQuery.value.toLowerCase())) ||
      (product.sku && product.sku.toLowerCase().includes(searchQuery.value.toLowerCase()))

    const matchesCategory = categoryFilter.value ? product.category === categoryFilter.value : true
    const matchesStatus = statusFilter.value ?
      (statusFilter.value === 'published' ? product.published : !product.published) : true

    return matchesSearch && matchesCategory && matchesStatus
  })
})

onMounted(async () => {
  await loadProducts()
})

const loadProducts = async () => {
  productsLoading.value = true
  try {
    await adminStore.fetchProducts()
    products.value = adminStore.products

    // Debug log to check loaded products
    console.log('=== LOADED PRODUCTS DEBUG ===')
    console.log('Total products:', products.value.length)
    console.log('Sample products:', products.value.slice(0, 3).map(p => ({ name: p.name, id: p.id })))
    console.log('============================')

    hasMoreProducts.value = adminStore.hasMoreProducts
  } catch (error) {
    console.error('Error loading products:', error)
  } finally {
    productsLoading.value = false
  }
}

const loadMoreProducts = async () => {
  productsLoading.value = true
  try {
    await adminStore.fetchProducts(true)
    products.value = adminStore.products
    hasMoreProducts.value = adminStore.hasMoreProducts
  } catch (error) {
    console.error('Error loading more products:', error)
  } finally {
    productsLoading.value = false
  }
}

const showAddModal = () => {
  selectedProduct.value = null
  showModal.value = true
}

const editProduct = (product) => {
  selectedProduct.value = { ...product }
  showModal.value = true
}

const confirmDelete = (product) => {
  console.log('=== CONFIRM DELETE DEBUG ===')
  console.log('Product to delete:', product)
  console.log('Product ID:', product?.id)
  console.log('============================')

  if (!product || !product.id) {
    console.error('Invalid product for deletion:', product)
    alert('Cannot delete product: Invalid product data')
    return
  }

  productToDelete.value = product.id
  productToDeleteName.value = product.name || 'Unknown Product'
  showDeleteModal.value = true
}

const deleteProduct = async () => {
  try {
    console.log('=== DELETE PRODUCT DEBUG ===')
    console.log('Deleting product ID:', productToDelete.value)
    console.log('============================')

    if (!productToDelete.value) {
      console.error('No product ID to delete')
      showDeleteModal.value = false
      return
    }

    await adminStore.deleteProduct(productToDelete.value)

    // Remove from local list
    products.value = products.value.filter(p => p && p.id !== productToDelete.value)

    // Clean up
    showDeleteModal.value = false
    productToDelete.value = null
    productToDeleteName.value = ''

  } catch (error) {
    console.error('Error deleting product:', error)
    alert('Failed to delete product: ' + error.message)
  }
}

const closeModal = () => {
  showModal.value = false
  selectedProduct.value = null
}

const saveProduct = async (productData) => {
  try {
    console.log('=== SAVE PRODUCT DEBUG ===')
    console.log('Product data received:', productData)
    console.log('Has ID?', !!productData.id)
    console.log('==========================')

    if (productData.id) {
      // Update existing product
      await adminStore.updateProduct(productData)

      // Update local list
      const index = products.value.findIndex(p => p.id === productData.id)
      if (index !== -1) {
        products.value[index] = { ...productData }
      }
    } else {
      // Create new product - remove any null/undefined id field
      const {  ...cleanProductData } = productData

      console.log('Creating product with data:', cleanProductData)
      const newProductId = await adminStore.createProduct(cleanProductData)
      console.log('New product created with ID:', newProductId)

      // Add to local list with the proper Firestore document ID
      products.value.unshift({
        ...cleanProductData,
        id: newProductId
      })
    }
    closeModal()
  } catch (error) {
    console.error('Error saving product:', error)
    alert('Failed to save product: ' + error.message)
  }
}
</script>

<style scoped>
/* Custom styles for the admin products view */
</style>
