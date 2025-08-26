// src/stores/cart.js
import { defineStore } from 'pinia'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { db, auth } from '@/firebase'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    isOpen: false
  }),

  getters: {
    cartTotal: (state) => {
      return state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
    },
    cartItemCount: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    }
  },

  actions: {
    async initializeCart() {
      // Load cart from Firebase if user is authenticated
      if (auth.currentUser) {
        try {
          const docRef = doc(db, 'carts', auth.currentUser.uid)
          const docSnap = await getDoc(docRef)

          if (docSnap.exists()) {
            this.items = docSnap.data().items || []
          }
        } catch (error) {
          console.error('Error loading cart from Firebase:', error)
        }
      } else {
        // Load cart from localStorage for guest users
        const savedCart = localStorage.getItem('freshsteps_cart')
        if (savedCart) {
          this.items = JSON.parse(savedCart)
        }
      }
    },

    async addItem(product, size = 'M', quantity = 1) {
      const existingItem = this.items.find(
        item => item.id === product.id && item.size === size
      )

      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        this.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.imageDefault,
          size,
          quantity,
          cartId: Date.now() + Math.random() // unique ID for cart item
        })
      }

      await this.saveCart()
    },

    removeItem(cartId) {
      this.items = this.items.filter(item => item.cartId !== cartId)
      this.saveCart()
    },

    updateQuantity(cartId, quantity) {
      const item = this.items.find(item => item.cartId === cartId)
      if (item) {
        item.quantity = quantity
        this.saveCart()
      }
    },

    toggleCart() {
      this.isOpen = !this.isOpen
    },

    async clearCart() {
      this.items = []
      await this.saveCart()
    },

    async saveCart() {
      // Save to Firebase if user is authenticated
      if (auth.currentUser) {
        try {
          const docRef = doc(db, 'carts', auth.currentUser.uid)
          await setDoc(docRef, {
            items: this.items,
            updatedAt: new Date()
          })
        } catch (error) {
          console.error('Error saving cart to Firebase:', error)
        }
      } else {
        // Save to localStorage for guest users
        localStorage.setItem('freshsteps_cart', JSON.stringify(this.items))
      }
    }
  }
})
