// stores/admin.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  collection, query, where, getDocs, doc, getDoc,
  addDoc, updateDoc, deleteDoc, orderBy, limit,
  onSnapshot, serverTimestamp, startAfter
} from 'firebase/firestore'
import {
  signInWithEmailAndPassword, signOut,
  onAuthStateChanged
} from 'firebase/auth'
import { db, auth } from '@/firebase'

export const useAdminStore = defineStore('admin', () => {
  const router = useRouter()

  // Auth state
  const isAuthenticated = ref(false)
  const adminUser = ref(null)

  // Dashboard data
  const dashboardData = ref({
    totalSales: 0,
    newOrders: 0,
    totalProducts: 0
  })
  const recentOrders = ref([])

  // Products
  const products = ref([])
  const lastProduct = ref(null)
  const productsLoading = ref(false)

  // Orders
  const orders = ref([])
  const lastOrder = ref(null)
  const ordersLoading = ref(false)

  // Initialize Firebase auth state listener
  const init = () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        isAuthenticated.value = true
        adminUser.value = user
      } else {
        isAuthenticated.value = false
        adminUser.value = null
      }
    })
  }

  // Login function
  const login = async (credentials) => {
    try {
      await signInWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
      )
      router.push('/admin')
    } catch (error) {
      throw new Error(error.message)
    }
  }

  // Logout function
  const logout = async () => {
    try {
      await signOut(auth)
      router.push('/admin/login')
    } catch (error) {
      throw new Error(error.message)
    }
  }

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      // Get total sales (you might need to maintain this in a separate document)
      const salesDoc = await getDoc(doc(db, 'stats', 'sales'))
      dashboardData.value.totalSales = salesDoc.exists() ? salesDoc.data().total : 0

      // Get new orders (last 7 days)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)

      const ordersQuery = query(
        collection(db, 'orders'),
        where('createdAt', '>=', weekAgo)
      )
      const ordersSnapshot = await getDocs(ordersQuery)
      dashboardData.value.newOrders = ordersSnapshot.size

      // Get total products
      const productsQuery = query(collection(db, 'products'))
      const productsSnapshot = await getDocs(productsQuery)
      dashboardData.value.totalProducts = productsSnapshot.size

      // Get recent orders
      const recentOrdersQuery = query(
        collection(db, 'orders'),
        orderBy('createdAt', 'desc'),
        limit(5)
      )
      const recentOrdersSnapshot = await getDocs(recentOrdersQuery)
      recentOrders.value = recentOrdersSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
    } catch (error) {
      throw new Error('Failed to fetch dashboard data: ' + error.message)
    }
  }

  // Fetch products with pagination
  const fetchProducts = async (loadMore = false) => {
    try {
      productsLoading.value = true

      let productsQuery
      if (loadMore && lastProduct.value) {
        productsQuery = query(
          collection(db, 'products'),
          orderBy('createdAt', 'desc'),
          startAfter(lastProduct.value),
          limit(10)
        )
      } else {
        productsQuery = query(
          collection(db, 'products'),
          orderBy('createdAt', 'desc'),
          limit(10)
        )
      }

      const productsSnapshot = await getDocs(productsQuery)
      lastProduct.value = productsSnapshot.docs[productsSnapshot.docs.length - 1]

      const newProducts = productsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      if (loadMore) {
        products.value = [...products.value, ...newProducts]
      } else {
        products.value = newProducts
      }
    } catch (error) {
      throw new Error('Failed to fetch products: ' + error.message)
    } finally {
      productsLoading.value = false
    }
  }

  // Create product
  const createProduct = async (productData) => {
    try {
      // Remove any id field from productData before saving to prevent null ids
      const {  ...dataToSave } = productData

      console.log('Creating product in Firestore with data:', dataToSave)

      const docRef = await addDoc(collection(db, 'products'), {
        ...dataToSave,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })

      console.log('Product created successfully with ID:', docRef.id)
      return docRef.id
    } catch (error) {
      console.error('Create product error:', error)
      throw new Error('Failed to create product: ' + error.message)
    }
  }

  // Update product
  const updateProduct = async (productData) => {
    try {
      await updateDoc(doc(db, 'products', productData.id), {
        ...productData,
        updatedAt: serverTimestamp()
      })
    } catch (error) {
      throw new Error('Failed to update product: ' + error.message)
    }
  }

  // Delete product - Updated version
  const deleteProduct = async (productId) => {
    try {
      // Validate productId
      if (!productId) {
        throw new Error('Product ID is required')
      }

      // Delete from Firestore
      await deleteDoc(doc(db, 'products', productId))

      // Remove from local products array
      if (products.value && Array.isArray(products.value)) {
        products.value = products.value.filter(p => p && p.id !== productId)
      }

      // Update dashboard data
      if (dashboardData.value) {
        dashboardData.value.totalProducts = Math.max(0, dashboardData.value.totalProducts - 1)
      }

    } catch (error) {
      console.error('Delete product error:', error)
      throw new Error('Failed to delete product: ' + error.message)
    }
  }

  // Fetch orders with pagination
  const fetchOrders = async (loadMore = false) => {
    try {
      ordersLoading.value = true

      let ordersQuery
      if (loadMore && lastOrder.value) {
        ordersQuery = query(
          collection(db, 'orders'),
          orderBy('createdAt', 'desc'),
          startAfter(lastOrder.value),
          limit(10)
        )
      } else {
        ordersQuery = query(
          collection(db, 'orders'),
          orderBy('createdAt', 'desc'),
          limit(10)
        )
      }

      const ordersSnapshot = await getDocs(ordersQuery)
      lastOrder.value = ordersSnapshot.docs[ordersSnapshot.docs.length - 1]

      const newOrders = ordersSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      if (loadMore) {
        orders.value = [...orders.value, ...newOrders]
      } else {
        orders.value = newOrders
      }
    } catch (error) {
      throw new Error('Failed to fetch orders: ' + error.message)
    } finally {
      ordersLoading.value = false
    }
  }

  // Update order status
  const updateOrderStatus = async (orderId, status) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status,
        updatedAt: serverTimestamp()
      })
    } catch (error) {
      throw new Error('Failed to update order status: ' + error.message)
    }
  }

  // Real-time updates for dashboard
  const setupRealtimeUpdates = () => {
    // Products count
    onSnapshot(collection(db, 'products'), (snapshot) => {
      dashboardData.value.totalProducts = snapshot.size
    })

    // Orders count
    onSnapshot(collection(db, 'orders'), (snapshot) => {
      dashboardData.value.newOrders = snapshot.size
    })
  }

  init()
  setupRealtimeUpdates()

  return {
    isAuthenticated,
    adminUser,
    dashboardData,
    recentOrders,
    products,
    productsLoading,
    orders,
    ordersLoading,
    login,
    logout,
    fetchDashboardData,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    fetchOrders,
    updateOrderStatus
  }
})
