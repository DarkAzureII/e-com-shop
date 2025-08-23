<template>
  <div class="fixed inset-0 overflow-y-auto z-50">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Backdrop overlay -->
      <div class="fixed inset-0 transition-opacity z-40" aria-hidden="true">
        <div class="absolute inset-0 bg-gray-500 opacity-75" @click="closeModal"></div>
      </div>

      <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

      <!-- Modal content -->
      <div class="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full z-50">
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div class="sm:flex sm:items-start">
            <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
              <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">
                {{ product?.id ? 'Edit Product' : 'Add New Product' }}
              </h3>

              <form @submit.prevent="handleSubmit" class="space-y-6">
                <!-- Basic Information -->
                <div class="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                  <div class="sm:col-span-6">
                    <label for="name" class="block text-sm font-medium text-gray-700">Product Name *</label>
                    <input
                      type="text"
                      id="name"
                      v-model="formData.name"
                      required
                      class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black"
                    >
                  </div>

                  <div class="sm:col-span-6">
                    <label for="description" class="block text-sm font-medium text-gray-700">Description *</label>
                    <textarea
                      id="description"
                      v-model="formData.description"
                      rows="3"
                      required
                      class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black"
                    ></textarea>
                  </div>

                  <div class="sm:col-span-3">
                    <label for="price" class="block text-sm font-medium text-gray-700">Price (R) *</label>
                    <input
                      type="number"
                      id="price"
                      v-model="formData.price"
                      min="0"
                      step="0.01"
                      required
                      class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black"
                    >
                  </div>

                  <div class="sm:col-span-3">
                    <label for="stock" class="block text-sm font-medium text-gray-700">Stock *</label>
                    <input
                      type="number"
                      id="stock"
                      v-model="formData.stock"
                      min="0"
                      required
                      class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black"
                    >
                  </div>

                  <div class="sm:col-span-3">
                    <label for="category" class="block text-sm font-medium text-gray-700">Category *</label>
                    <select
                      id="category"
                      v-model="formData.category"
                      required
                      class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black"
                    >
                      <option value="hoodies">Hoodies</option>
                      <option value="jackets">Jackets</option>
                      <option value="t-shirts">T-Shirts</option>
                      <option value="pants">Pants</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>

                  <div class="sm:col-span-3">
                    <label for="sku" class="block text-sm font-medium text-gray-700">SKU</label>
                    <input
                      type="text"
                      id="sku"
                      v-model="formData.sku"
                      class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black"
                    >
                  </div>

                  <div class="sm:col-span-3">
                    <label class="block text-sm font-medium text-gray-700">Status</label>
                    <div class="mt-2 flex items-center">
                      <input
                        id="published"
                        type="checkbox"
                        v-model="formData.published"
                        class="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
                      >
                      <label for="published" class="ml-2 block text-sm text-gray-700">Published</label>
                    </div>
                  </div>

                  <!-- Sizes -->
                  <div class="sm:col-span-6">
                    <label class="block text-sm font-medium text-gray-700">Available Sizes</label>
                    <div class="mt-2 flex flex-wrap gap-2">
                      <label v-for="size in ['XS', 'S', 'M', 'L', 'XL', 'XXL']" :key="size" class="inline-flex items-center">
                        <input
                          type="checkbox"
                          :value="size"
                          v-model="formData.sizes"
                          class="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
                        >
                        <span class="ml-2 text-sm text-gray-700">{{ size }}</span>
                      </label>
                    </div>
                  </div>

                  <!-- Colors -->
                  <div class="sm:col-span-6">
                    <label class="block text-sm font-medium text-gray-700">Available Colors</label>
                    <div class="mt-2 flex flex-wrap gap-2">
                      <label v-for="color in ['Black', 'White', 'Gray', 'Navy', 'Red', 'Green', 'Blue']" :key="color" class="inline-flex items-center">
                        <input
                          type="checkbox"
                          :value="color"
                          v-model="formData.colors"
                          class="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
                        >
                        <span class="ml-2 text-sm text-gray-700">{{ color }}</span>
                      </label>
                    </div>
                  </div>

                  <!-- Image Upload - Default Image -->
                  <div class="sm:col-span-6">
                    <label class="block text-sm font-medium text-gray-700">Default Product Image</label>
                    <div class="mt-1 flex items-center space-x-2">
                      <div v-if="formData.imageDefault" class="relative">
                        <img :src="formData.imageDefault" class="h-20 w-20 object-cover rounded border">
                        <button
                          type="button"
                          @click="removeImage('default')"
                          class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs"
                        >
                          &times;
                        </button>
                      </div>
                      <label
                        for="default-image-upload"
                        class="h-20 w-20 border-2 border-dashed border-gray-300 rounded flex items-center justify-center cursor-pointer"
                      >
                        <input
                          id="default-image-upload"
                          type="file"
                          accept="image/*"
                          class="hidden"
                          @change="handleImageUpload($event, 'default')"
                        >
                        <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                        </svg>
                      </label>
                    </div>
                    <p class="mt-1 text-xs text-gray-500">This image will be shown by default</p>
                  </div>

                  <!-- Image Upload - Hover Image -->
                  <div class="sm:col-span-6">
                    <label class="block text-sm font-medium text-gray-700">Hover Product Image</label>
                    <div class="mt-1 flex items-center space-x-2">
                      <div v-if="formData.imageHover" class="relative">
                        <img :src="formData.imageHover" class="h-20 w-20 object-cover rounded border">
                        <button
                          type="button"
                          @click="removeImage('hover')"
                          class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs"
                        >
                          &times;
                        </button>
                      </div>
                      <label
                        for="hover-image-upload"
                        class="h-20 w-20 border-2 border-dashed border-gray-300 rounded flex items-center justify-center cursor-pointer"
                      >
                        <input
                          id="hover-image-upload"
                          type="file"
                          accept="image/*"
                          class="hidden"
                          @change="handleImageUpload($event, 'hover')"
                        >
                        <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                        </svg>
                      </label>
                    </div>
                    <p class="mt-1 text-xs text-gray-500">This image will appear when customers hover over the product</p>
                  </div>
                </div>

                <div class="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
                  <button
                    type="submit"
                    :disabled="saving"
                    class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-black text-base font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black sm:col-start-2 sm:text-sm disabled:opacity-50"
                  >
                    <svg v-if="saving" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {{ saving ? 'Saving...' : 'Save Product' }}
                  </button>
                  <button
                    type="button"
                    @click="closeModal"
                    class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black sm:mt-0 sm:col-start-1 sm:text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'

const props = defineProps({
  product: {
    type: Object,
    default: () => null
  }
})

const emit = defineEmits(['close', 'save'])

const storage = getStorage()
const formData = ref({
  name: '',
  description: '',
  price: 0,
  stock: 0,
  category: 'hoodies',
  sku: '',
  published: true,
  sizes: ['S', 'M', 'L'],
  colors: ['Black'],
  imageDefault: '',
  imageHover: ''
})
const saving = ref(false)

watch(() => props.product, (product) => {
  if (product?.id) {
    formData.value = {
      name: product.name || '',
      description: product.description || '',
      price: product.price || 0,
      stock: product.stock || 0,
      category: product.category || 'hoodies',
      sku: product.sku || '',
      published: product.published !== undefined ? product.published : true,
      sizes: product.sizes || ['S', 'M', 'L'],
      colors: product.colors || ['Black'],
      imageDefault: product.imageDefault || '',
      imageHover: product.imageHover || ''
    }
  } else {
    formData.value = {
      name: '',
      description: '',
      price: 0,
      stock: 0,
      category: 'hoodies',
      sku: '',
      published: true,
      sizes: ['S', 'M', 'L'],
      colors: ['Black'],
      imageDefault: '',
      imageHover: ''
    }
  }
}, { immediate: true });

const handleSubmit = () => {
  saving.value = true

  // Create clean product data
  const productToSave = { ...formData.value }

  // For updates, include the existing ID
  if (props.product?.id) {
    productToSave.id = props.product.id
  }
  // For new products, don't include an id field at all

  emit('save', productToSave)

  setTimeout(() => {
    saving.value = false
  }, 1000)
}

const removeImage = (type) => {
  if (type === 'default') {
    formData.value.imageDefault = ''
  } else if (type === 'hover') {
    formData.value.imageHover = ''
  }
}

const handleImageUpload = async (e, type) => {
  const file = e.target.files[0]
  if (!file) return

  try {
    // Upload to Firebase Storage
    const fileRef = storageRef(storage, `products/${type}_${Date.now()}_${file.name}`)
    await uploadBytes(fileRef, file)
    const downloadURL = await getDownloadURL(fileRef)

    // Set the appropriate image field
    if (type === 'default') {
      formData.value.imageDefault = downloadURL
    } else if (type === 'hover') {
      formData.value.imageHover = downloadURL
    }
  } catch (error) {
    console.error('Error uploading image:', error)
  }

  // Reset file input
  e.target.value = null
}

const closeModal = () => {
  emit('close')
}
</script>
