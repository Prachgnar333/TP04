<template>
  <div class="products-section">
    <div class="section-header">
      <h2 class="section-title">Popular Products</h2>
      <div class="category-filter">
        <button
          v-for="category in categories"
          :key="category"
          class="filter-btn"
          :class="{ active: activeCategory === category }"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>
    </div>
    <div class="products-grid">
      <ProductComponent
        v-for="product in filteredProducts"
        :key="product.id"
        :id="product.id"
        :name="product.name"
        :image="'http://localhost:3000/' + parseImages(product.image)[0]"
        :price="product.price"
        :original-price="product.originalPrice"
        :rating="product.rating"
        :review-count="product.reviewCount"
        :badge="product.badge"
        :badge-color="product.badgeColor"
        :product-source="product.productSource"
        @add-to-cart="handleAddToCart"
      />
    </div>
  </div>
</template>

<script>
import ProductComponent from './ProductComponent.vue'
import { useProductStore } from '../stores/product'

export default {
  name: 'ProductsListComponent',
  components: {
    ProductComponent,
  },
  data() {
    return {
      activeCategory: 'All',
      productStore: useProductStore(),
    }
  },
  computed: {
    categories() {
      const cats = new Set(this.productStore.products.map((p) => p.category || 'All'))
      return ['All', ...Array.from(cats).filter((c) => c !== 'All')]
    },
    filteredProducts() {
      let products = []
      if (this.activeCategory === 'All') {
        products = this.productStore.products
      } else {
        products = this.productStore.products.filter((p) => p.category === this.activeCategory)
      }
      console.log(products)

      return products
    },
  },
  methods: {
    handleAddToCart(product) {
      console.log('Added to cart:', product)
      this.$emit('add-to-cart', product)
    },
    parseImages(imageString) {
      try {
        const images = JSON.parse(imageString)
        return Array.isArray(images) ? images : []
      } catch (e) {
        console.error('Error parsing images:', e)
      }
    },
  },
}
</script>

<style scoped>
.products-section {
  margin-top: 50px;
  margin-bottom: 50px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  border-bottom: 3px solid #3bb77e;
  padding-bottom: 15px;
}

.section-title {
  font-size: 28px;
  font-weight: bold;
  color: #253d4e;
  margin: 0;
}

.category-filter {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.filter-btn {
  background: transparent;
  border: none;
  color: #253d4e;
  font-size: 14px;
  font-weight: 600;
  padding: 8px 16px;
  cursor: pointer;
  transition: color 0.3s ease;
  border-bottom: 2px solid transparent;
  margin-bottom: -15px;
}

.filter-btn:hover {
  color: #3bb77e;
}

.filter-btn.active {
  color: #3bb77e;
  border-bottom-color: #3bb77e;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 20px;
}

@media (min-width: 768px) {
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  }
}

@media (min-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(5, 1fr);
  }
}
</style>
