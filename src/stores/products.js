// src/stores/products.js
import { defineStore } from 'pinia'
import { collection, getDocs, doc, getDoc, query, where, onSnapshot } from 'firebase/firestore'
import { db } from '@/firebase'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
    featuredProducts: [],
    categories: {
      'hoodies': [],
      'jackets': [],
      't-shirts': [],
      'pants': [],
      'accessories': []
    },
    loading: false
  }),

  actions: {
    async fetchProducts() {
      this.loading = true
      try {
        const querySnapshot = await getDocs(collection(db, 'products'))
        this.products = querySnapshot.docs.map(doc => {
          const data = doc.data()
          return {
            id: doc.id,
            ...data,
            // Ensure image properties are properly mapped
            imageDefault: data.imageDefault || data.mainImage || data.image || '/placeholder-image.jpg',
            imageHover: data.imageHover || data.hoverImage || null,
            images: data.images || [data.imageDefault || data.mainImage || data.image].filter(Boolean),
            // Ensure price is a number
            price: typeof data.price === 'number' ? data.price : parseFloat(data.price) || 0,
            originalPrice: data.originalPrice ? (typeof data.originalPrice === 'number' ? data.originalPrice : parseFloat(data.originalPrice)) : null,
            // Ensure boolean fields
            published: data.published === true,
            featured: data.featured === true,
            onSale: data.onSale === true || (data.originalPrice && data.originalPrice > data.price)
          }
        })

        // Update featured products (products marked as featured)
        this.featuredProducts = this.products.filter(product => product.featured && product.published).slice(0, 6)

        // Update categories
        this.updateCategories()
      } catch (error) {
        console.error('Error fetching products:', error)
        // You might want to show a user-friendly error message here
      } finally {
        this.loading = false
      }
    },

    async fetchProductById(id) {
      try {
        const docRef = doc(db, 'products', id)
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
          const data = docSnap.data()
          return {
            id: docSnap.id,
            ...data,
            // Ensure image properties are properly mapped
            imageDefault: data.imageDefault || data.mainImage || data.image || '/placeholder-image.jpg',
            imageHover: data.imageHover || data.hoverImage || null,
            images: data.images || [data.imageDefault || data.mainImage || data.image].filter(Boolean),
            // Ensure price is a number
            price: typeof data.price === 'number' ? data.price : parseFloat(data.price) || 0,
            originalPrice: data.originalPrice ? (typeof data.originalPrice === 'number' ? data.originalPrice : parseFloat(data.originalPrice)) : null,
            // Ensure boolean fields
            published: data.published === true,
            featured: data.featured === true,
            onSale: data.onSale === true || (data.originalPrice && data.originalPrice > data.price)
          }
        } else {
          console.log('No such product!')
          return null
        }
      } catch (error) {
        console.error('Error fetching product:', error)
        return null
      }
    },

    async fetchProductsByCategory(category) {
      try {
        const q = query(
          collection(db, 'products'),
          where('category', '==', category),
          where('published', '==', true)
        )
        const querySnapshot = await getDocs(q)

        return querySnapshot.docs.map(doc => {
          const data = doc.data()
          return {
            id: doc.id,
            ...data,
            // Ensure image properties are properly mapped
            imageDefault: data.imageDefault || data.mainImage || data.image || '/placeholder-image.jpg',
            imageHover: data.imageHover || data.hoverImage || null,
            images: data.images || [data.imageDefault || data.mainImage || data.image].filter(Boolean),
            // Ensure price is a number
            price: typeof data.price === 'number' ? data.price : parseFloat(data.price) || 0,
            originalPrice: data.originalPrice ? (typeof data.originalPrice === 'number' ? data.originalPrice : parseFloat(data.originalPrice)) : null,
            // Ensure boolean fields
            published: data.published === true,
            featured: data.featured === true,
            onSale: data.onSale === true || (data.originalPrice && data.originalPrice > data.price)
          }
        })
      } catch (error) {
        console.error('Error fetching products by category:', error)
        return []
      }
    },

    updateCategories() {
      // Reset categories
      this.categories = {
        'hoodies': [],
        'jackets': [],
        't-shirts': [],
        'pants': [],
        'accessories': []
      }

      // Populate categories with published products only
      this.products.forEach(product => {
        if (product.published && this.categories[product.category]) {
          this.categories[product.category].push(product)
        }
      })
    },

    setupRealTimeListener() {
      // Set up real-time listener for products
      const q = query(collection(db, 'products'), where('published', '==', true))

      return onSnapshot(q, (querySnapshot) => {
        this.products = querySnapshot.docs.map(doc => {
          const data = doc.data()
          return {
            id: doc.id,
            ...data,
            // Ensure image properties are properly mapped
            imageDefault: data.imageDefault || data.mainImage || data.image || '/placeholder-image.jpg',
            imageHover: data.imageHover || data.hoverImage || null,
            images: data.images || [data.imageDefault || data.mainImage || data.image].filter(Boolean),
            // Ensure price is a number
            price: typeof data.price === 'number' ? data.price : parseFloat(data.price) || 0,
            originalPrice: data.originalPrice ? (typeof data.originalPrice === 'number' ? data.originalPrice : parseFloat(data.originalPrice)) : null,
            // Ensure boolean fields
            published: data.published === true,
            featured: data.featured === true,
            onSale: data.onSale === true || (data.originalPrice && data.originalPrice > data.price)
          }
        })

        // Update featured products
        this.featuredProducts = this.products.filter(product => product.featured && product.published).slice(0, 6)

        // Update categories
        this.updateCategories()
      }, (error) => {
        console.error('Error in real-time listener:', error)
      })
    }
  },

  getters: {
    allProducts: (state) => state.products || [],
    publishedProducts: (state) => (state.products || []).filter(product => product.published),
    getProductById: (state) => (id) => (state.products || []).find(p => p.id === id),
    getProductsByCategory: (state) => (category) => {
      return (state.products || []).filter(product => product.category === category && product.published)
    }
  }
})
