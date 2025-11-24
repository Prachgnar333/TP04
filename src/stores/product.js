import { defineStore } from 'pinia'
import axios from 'axios'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [],
    categories: [],
    groups: [],
    promotions: [],
  }),
  actions: {
    async fetchCategories() {
      const response = await axios.get('http://localhost:3000/api/categories').then((res) => {
        this.categories = res.data
        console.log('Fetched categories:', this.categories)
      })
      return response
    },
    async fetchPromotion() {
      const response = await axios.get('http://localhost:3000/api/promotions').then((res) => {
        this.promotions = res.data
        console.log('Fetched promotions:', this.promotions)
      })
      return response
    },
    async fetchProducts() {
      try {
        const response = await axios.get('http://localhost:3000/api/products')
        this.products = response.data
        console.log('Fetched products:', this.products)
        return response
      } catch (error) {
        console.error('Error fetching products:', error)
        throw error
      }
    },
  },
})