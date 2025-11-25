<template>
  <div class="menuitem">
    <div class="menuitem-container">
      <!-- Hot Deals Badge -->
      <div class="hot-deals">
        <span class="fire-icon">🔥</span>
        <span class="hot-deals-text">Hot Deals</span>
      </div>

      <!-- Navigation Menu -->
      <nav class="menu">
        <router-link to="/" class="menu-link" active-class="active"> Home </router-link>
        <button class="menu-link" @click="selectCategory('Food')">Food</button>
        <button class="menu-link" @click="selectCategory('Vegetables')">Vegetables</button>
        <button class="menu-link" @click="selectCategory('Drinks')">Drinks</button>
        <button class="menu-link" @click="selectCategory('Cookies')">Cookies</button>
        <button class="menu-link" @click="selectCategory('Meat & Seafood')">Meat & Seafood</button>
        <button class="menu-link" @click="selectCategory('Bakery')">Bakery</button>
      </nav>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MenuItemComponent',
  methods: {
    selectCategory(category) {
      this.$emit('category-selected', category)
      this.$router.push({ name: 'CategoryDetails', params: { categoryId: category } })
    },
  },
}
</script>

<style scoped>
.menuitem {
  background: white;
  border-bottom: 1px solid #e0e0e0;
  padding: 12px 0;
}

.menuitem-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  gap: 30px;
}

.hot-deals {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fff3cd;
  padding: 8px 12px;
  border-radius: 4px;
  white-space: nowrap;
}

.fire-icon {
  font-size: 16px;
}

.hot-deals-text {
  font-size: 14px;
  font-weight: 600;
  color: #253d4e;
}

.menu {
  display: flex;
  gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
  flex: 1;
}

.menu-link {
  background: none;
  border: none;
  font-size: 14px;
  font-weight: 600;
  color: #253d4e;
  cursor: pointer;
  text-decoration: none;
  padding: 8px 0;
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
}

.menu-link:hover {
  color: #3bb77e;
  border-bottom-color: #3bb77e;
}

.menu-link.active {
  color: #3bb77e;
  border-bottom-color: #3bb77e;
}

@media (max-width: 1024px) {
  .menuitem-container {
    gap: 16px;
  }

  .menu {
    gap: 16px;
    font-size: 13px;
  }
}

@media (max-width: 768px) {
  .menuitem-container {
    flex-wrap: wrap;
    gap: 12px;
  }

  .hot-deals {
    width: 100%;
  }

  .menu {
    width: 100%;
    gap: 12px;
    font-size: 12px;
  }

  .menu-link {
    padding: 6px 0;
  }
}
</style>
