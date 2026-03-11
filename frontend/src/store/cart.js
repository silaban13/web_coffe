import { defineStore } from 'pinia'
import axios from 'axios'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  getters: {
    totalQty: (state) =>
      state.items.reduce((sum, item) => sum + item.qty, 0),

    totalPrice: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.qty, 0)
  },

  actions: {
    addToCart(product) {
      const existing = this.items.find(i => i.id === product.id)

      if (existing) {
        existing.qty++
      } else {
        this.items.push({
          id: product.id,
          name: product.name,
          price: product.price, // UI ONLY
          image: product.image,
          qty: 1
        })
      }
    },

    removeFromCart(id) {
      this.items = this.items.filter(i => i.id !== id)
    },

    clearCart() {
      this.items = []
    },

    // 🔐 CHECKOUT (BARU)
    async checkout() {
      if (this.items.length === 0) return

      this.loading = true
      this.error = null

      try {
        const payload = {
          items: this.items.map(item => ({
            product_id: item.id,
            qty: item.qty
          }))
        }

        await axios.post('http://127.0.0.1:8000/api/checkouts', payload)

        this.clearCart()
      } catch (err) {
        this.error = 'Checkout gagal'
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
