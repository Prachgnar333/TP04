<template>
  <div class="searchbox">
    <div class="searchbox-container">
      <div class="search-wrapper">
        <!-- Category Dropdown -->
        <div class="category-select">
          <select v-model="selectedCategory" class="category-dropdown">
            <option value="">All Categories</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
          <span class="dropdown-icon">▼</span>
        </div>

        <!-- Search Input -->
        <input
          v-model="searchQuery"
          type="text"
          class="search-input"
          placeholder="Search Products"
          @keyup.enter="performSearch"
        />

        <!-- Search Button -->
        <button class="search-btn" @click="performSearch">
          <span class="search-icon">🔍</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { useProductStore } from '../stores/product'

export default {
  name: 'SearchBoxComponent',
  data() {
    return {
      searchQuery: '',
      selectedCategory: '',
      productStore: useProductStore(),
    }
  },
  computed: {
    categories() {
      return this.productStore.categories
    },
  },
  methods: {
    performSearch() {
      this.$emit('search', {
        query: this.searchQuery,
        category: this.selectedCategory,
      })
    },
  },
}
</script>

<style scoped>
.searchbox {
  background: white;
  border-bottom: 1px solid #e0e0e0;
  padding: 12px 0;
}

.searchbox-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

.search-wrapper {
  display: flex;
  gap: 0;
  border: 2px solid #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
}

.category-select {
  position: relative;
  display: flex;
  align-items: center;
  background: white;
  border-right: 2px solid #e0e0e0;
  padding: 0 12px;
  min-width: 140px;
}

.category-dropdown {
  border: none;
  background: transparent;
  padding: 10px 0;
  font-size: 13px;
  font-weight: 600;
  color: #253d4e;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  width: 100%;
}

.category-dropdown:focus {
  outline: none;
}

.dropdown-icon {
  position: absolute;
  right: 8px;
  font-size: 10px;
  color: #999;
  pointer-events: none;
}

.search-input {
  flex: 1;
  border: none;
  padding: 10px 16px;
  font-size: 14px;
  color: #253d4e;
}

.search-input::placeholder {
  color: #ccc;
}

.search-input:focus {
  outline: none;
}

.search-btn {
  background: white;
  border: none;
  padding: 10px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s ease;
}

.search-btn:hover {
  background: #f5f5f5;
}

.search-icon {
  font-size: 16px;
}

@media (max-width: 768px) {
  .search-wrapper {
    flex-direction: column;
  }

  .category-select {
    border-right: none;
    border-bottom: 2px solid #e0e0e0;
    min-width: auto;
  }

  .search-input {
    padding: 12px 16px;
  }
}
</style>
