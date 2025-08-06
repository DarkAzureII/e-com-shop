import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [
      {
        id: 1,
        name: 'Urban Streetwear Hoodie',
        price: 899,
        originalPrice: 1299,
        sale: true,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        category: 'hoodies'
      },
      {
        id: 2,
        name: 'Classic Denim Jacket',
        price: 1299,
        image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        category: 'jackets'
      },
      {
        id: 3,
        name: 'Vintage Graphic Tee',
        price: 399,
        originalPrice: 599,
        sale: true,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        category: 'tshirts'
      },
      {
        id: 4,
        name: 'Cargo Pants',
        price: 799,
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        category: 'pants'
      },
      {
        id: 5,
        name: 'Oversized Bomber',
        price: 1599,
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        category: 'jackets'
      },
      {
        id: 6,
        name: 'Street Cap',
        price: 299,
        image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        category: 'accessories'
      }
    ]
  }),

  getters: {
    featuredProducts: (state) => state.products.slice(0, 3),
    allProducts: (state) => state.products,
    getProductById: (state) => (id) => state.products.find(p => p.id === id)
  }
})