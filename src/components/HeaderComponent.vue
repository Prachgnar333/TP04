<template>
  <div class="header">
    <div class="header-container">
      <!-- Logo Section -->
      <div class="logo-section">
        <div class="logo">
          <img :src="logoImage" alt="Melon" class="logo-icon" />
          <span class="logo-text">Melon</span>
        </div>
        <button class="browse-btn">
          <span class="browse-icon">☰</span>
          Browse All Categories
        </button>
      </div>

      <!-- Right Section: Account, Compare, Wishlist, Cart -->
      <div class="right-section">
        <div class="contact-info">
          <span class="phone-icon">📞</span>
          <div class="contact-text">
            <p class="phone">1900 - 8888</p>
            <p class="support">24/7 Support Center</p>
          </div>
        </div>
        <div class="icons-group">
          <button class="icon-btn" title="Account">
            <span class="icon">👤</span>
            <span class="label">Account</span>
          </button>
          <button class="icon-btn" title="Compare">
            <span class="icon">⚖️</span>
            <span class="label">Compare</span>
          </button>
          <button class="icon-btn" title="Wishlist">
            <span class="icon">❤️</span>
            <span class="label">Wishlist</span>
          </button>
          <button class="icon-btn cart-btn" title="Cart">
            <span class="icon">🛒</span>
            <span class="label">Cart</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import logoImage from '../assets/logo.png'
export default {
  name: 'HeaderComponent',
  methods: {
    browseCategories() {
      this.$emit('browse-categories')
    },
  },
  data() {
    return {
      logoImage,
    }
  },
}
</script>

<style scoped>
.header {
  background: white;
  border-bottom: 1px solid #e0e0e0;
  padding: 12px 0;
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: bold;
  font-size: 24px;
  color: #3bb77e;
  cursor: pointer;
}

.logo-icon {
  width: 40px;
  height: 40px;
}

.logo-text {
  color: #3bb77e;
  font-weight: 700;
}

.browse-btn {
  background: #3bb77e;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.3s ease;
}

.browse-btn:hover {
  background: #2a9b63;
}

.browse-icon {
  font-size: 16px;
}

.right-section {
  display: flex;
  align-items: center;
  gap: 30px;
}

.contact-info {
  display: flex;
  align-items: center;
  gap: 12px;
  text-align: right;
}

.phone-icon {
  font-size: 24px;
}

.contact-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.phone {
  font-size: 16px;
  font-weight: 700;
  color: #253d4e;
  margin: 0;
}

.support {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.icons-group {
  display: flex;
  gap: 16px;
  align-items: center;
}

.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  transition: opacity 0.3s ease;
}

.icon-btn:hover {
  opacity: 0.7;
}

.icon {
  font-size: 20px;
}

.label {
  font-size: 11px;
  color: #253d4e;
  font-weight: 600;
}

.cart-btn .icon {
  position: relative;
}

.cart-btn .icon::after {
  content: '0';
  position: absolute;
  top: -8px;
  right: -8px;
  background: #ff6b6b;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: bold;
}

@media (max-width: 1024px) {
  .header-container {
    flex-wrap: wrap;
    gap: 10px;
  }

  .right-section {
    width: 100%;
    justify-content: space-between;
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .logo-text {
    display: none;
  }

  .contact-info {
    display: none;
  }

  .browse-btn {
    padding: 6px 12px;
    font-size: 12px;
  }
}
</style>
