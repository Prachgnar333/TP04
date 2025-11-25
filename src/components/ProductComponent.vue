<template>
  <div class="product-card">
    <div class="product-image-wrapper">
      <img class="product-image" :src="image" :alt="name" />
      <span v-if="badge" class="badge" :style="{ backgroundColor: badgeColor }">{{ badge }}</span>
    </div>
    <div class="product-info">
      <p class="product-source">{{ productSource }}</p>
      <h4 class="product-name">{{ name }}</h4>
      <div class="rating">
        <span
          v-for="i in 5"
          :key="i"
          class="star"
          :style="{ color: i <= Math.round(rating) ? '#FFC107' : '#E0E0E0' }"
          >★</span
        >
        <span class="rating-text">({{ reviewCount }})</span>
      </div>
      <div class="product-footer">
        <div class="price-info">
          <span class="price">${{ price }}</span>
          <span v-if="originalPrice" class="original-price">${{ originalPrice }}</span>
        </div>
        <button class="add-btn" @click="addToCart">
          <span class="add-text">ADD</span>
          <span class="add-icon">+</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductComponent',
  props: {
    id: {
      type: [String, Number],
      required: true,
    },
    name: {
      type: String,
      default: 'Unknown Product',
    },
    image: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      default: 0,
    },
    originalPrice: {
      type: Number,
      default: null,
    },
    rating: {
      type: Number,
      default: 0,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    badge: {
      type: String,
      default: null,
    },
    badgeColor: {
      type: String,
      default: '#FF6B6B',
    },
    productSource: {
      type: String,
      default: 'Hala Foods',
    },
  },
  methods: {
    addToCart() {
      this.$emit('add-to-cart', {
        id: this.id,
        name: this.name,
        price: this.price,
        image: this.image,
      })
    },
  },
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.product-image-wrapper {
  position: relative;
  width: 100%;
  height: 200px;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
}

.product-info {
  padding: 12px;
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: space-between;
}

.product-source {
  font-size: 12px;
  color: #999;
  margin: 0 0 6px 0;
  text-transform: capitalize;
}

.product-name {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: #253d4e;
  font-weight: 600;
  line-height: 1.4;
  min-height: 28px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-bottom: 8px;
  font-size: 12px;
}

.star {
  font-size: 12px;
}

.rating-text {
  color: #999;
  margin-left: 4px;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.price-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.price {
  font-size: 16px;
  font-weight: bold;
  color: #253d4e;
}

.original-price {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
}

.add-btn {
  background: #3bb77e;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 6px 10px;
  cursor: pointer;
  font-size: 12px;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: background 0.3s ease;
}

.add-btn:hover {
  background: #2a9b63;
}

.add-icon {
  font-size: 14px;
}
</style>
