<script>
import CategoryComponent from '@/components/CategoryComponent.vue'
import PromotionComponent from '@/components/PromotionComponent.vue'
import ProductsListComponent from '@/components/ProductsListComponent.vue'
import HeaderComponent from '@/components/HeaderComponent.vue'
import SearchBoxComponent from '@/components/SearchBoxComponent.vue'
import MenuItemComponent from '@/components/MenuItemComponent.vue'
import { useProductStore } from '@/stores/product'
export default {
  name: 'HomeView',
  components: {
    CategoryComponent,
    PromotionComponent,
    ProductsListComponent,
    HeaderComponent,
    SearchBoxComponent,
    MenuItemComponent,
  },
  setup() {
    const productStore = useProductStore()
    return {
      productStore,
    }
  },
  async mounted() {
    await this.productStore.fetchCategories()
    await this.productStore.fetchPromotion()
    await this.productStore.fetchProducts()
  },
}
</script>

<template>
  <div>
    <HeaderComponent />
    <SearchBoxComponent />
    <MenuItemComponent />
    <div class="category-wrapper">
      <CategoryComponent
        v-for="category in productStore.categories"
        :key="category['id']"
        :title="category['name']"
        :product-count="category['productCount']"
        :color="category['color']"
        :image="'http://localhost:3000/' + category['image']"
      />
    </div>
    <div class="promotion-wrapper">
      <PromotionComponent
        v-for="promotion in productStore.promotions"
        :key="promotion['id']"
        :title="promotion['title']"
        :image="'http://localhost:3000/' + promotion['image']"
        :container-color="promotion['color']"
        :button-color="promotion['buttonColor']"
      />
    </div>
    <ProductsListComponent />
  </div>
</template>

<style scoped>
.category-wrapper {
  display: flex;
  flex-direction: row;
  gap: 15px;
}
.promotion-wrapper {
  margin-top: 70px;
  display: flex;
  flex-direction: row;
  gap: 24px;
}
</style>
