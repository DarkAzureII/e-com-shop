import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    isOpen: false
  }),

  getters: {
    cartTotal: (state) => {
      return state.items.reduce((total, item) => total + item.price * item.quantity, 0)
    },
    cartItemCount: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    }
  },

  actions: {
    addItem(product, size = 'M', quantity = 1) {
      const existingItem = this.items.find(
        item => item._id === product._id && item.size === size
      )

      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        this.items.push({
          ...product,
          size,
          quantity,
          cartId: Date.now() + Math.random()
        })
      }
    },

    removeItem(cartId) {
      this.items = this.items.filter(item => item.cartId !== cartId)
    },

    toggleCart() {
      this.isOpen = !this.isOpen
    },

    clearCart() {
      this.items = []
    }
  }
})
