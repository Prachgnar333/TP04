# Integration Architecture Diagram

## Complete Flow Visualization

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER BROWSER (Port 5173)                      │
└─────────────────────────────────────────────────────────────────┘
                              ▲
                              │ HTTP Request
                              │ GET /api/products
                              │
                              ▼
        ┌──────────────────────────────────────┐
        │   App.vue (Main Component)           │
        │  mounted() calls fetchProducts()     │
        └──────────────────────────────────────┘
                     │
                     │ imports
                     ▼
        ┌──────────────────────────────────────────────────────┐
        │         Pinia Store (product.js)                     │
        │  ┌────────────────────────────────────────────────┐ │
        │  │  state: {                                      │ │
        │  │    products: [...],                            │ │
        │  │    categories: [...],                          │ │
        │  │    promotions: [...]                           │ │
        │  │  }                                             │ │
        │  │                                                │ │
        │  │  actions: {                                    │ │
        │  │    fetchProducts() ───────┐                   │ │
        │  │    fetchCategories()      │ Uses axios        │ │
        │  │    fetchPromotion()    ───┼──────►            │ │
        │  │  }                        │   ↓               │ │
        │  └────────────────────────────────────────────────┘ │
        └────────────────┬──────────────────────────────────────┘
                         │
                         │ Reads state
                         ▼
        ┌──────────────────────────────────────────────────────┐
        │     ProductsListComponent (NEW)                      │
        │  ┌──────────────────────────────────────────────┐   │
        │  │ ✓ Popular Products Title                     │   │
        │  │ ✓ Category Filter Buttons (All, Fruits...)   │   │
        │  │ ✓ Product Grid (5 columns)                   │   │
        │  │ ✓ Renders ProductComponent x10               │   │
        │  └──────────────────────────────────────────────┘   │
        │            │                                         │
        │            │ Loop v-for                              │
        │            ▼                                         │
        │  ┌──────────────────────────────────────────────┐   │
        │  │   ProductComponent (NEW) x10 cards           │   │
        │  │  ┌────────────────────────────────────────┐  │   │
        │  │  │ Product Image                          │  │   │
        │  │  │ [Badge if exists]                      │  │   │
        │  │  │ Name: "Seeds of Orange..."             │  │   │
        │  │  │ ★★★★☆ (324 reviews)                    │  │   │
        │  │  │ Price: $2.51 [Original: $5.00]         │  │   │
        │  │  │ [ADD +] Button                         │  │   │
        │  │  └────────────────────────────────────────┘  │   │
        │  └──────────────────────────────────────────────┘   │
        └──────────────────────────────────────────────────────┘
```

---

## API Call Sequence

```
Timeline:
─────────

T0: User opens http://localhost:5173/
    └─ App component mounts

T1: mounted() hook executes
    ├─ fetchCategories() ──► GET /api/categories
    │  └─ Response: [{id: 1, name: "Fruits", ...}]
    │
    ├─ fetchPromotion() ──► GET /api/promotions
    │  └─ Response: [{id: 1, title: "Fresh & Clean", ...}]
    │
    └─ fetchProducts() ──► GET /api/products ◄─── YOU SETUP THIS!
       └─ Response: [{id: 1, name: "Seeds of Orange", ...}]

T2: Data stored in Pinia store

T3: Components read from store and render:
    ├─ CategoryComponent (already working)
    ├─ PromotionComponent (already working)
    └─ ProductsListComponent ◄─── NEW!
       └─ ProductComponent x10 ◄─── NEW!

T4: Page fully rendered
    ✓ User sees categories
    ✓ User sees promotions
    ✓ User sees products ◄─── What you're adding!
```

---

## File Dependency Tree

```
App.vue (UPDATED)
│
├─ ProductsListComponent.vue (NEW)
│  │
│  ├─ ProductComponent.vue (NEW)
│  │  └─ Uses props: id, name, price, image, rating, etc.
│  │
│  └─ product.js (store - UPDATED)
│     └─ fetchProducts() action
│
├─ CategoryComponent.vue (existing)
│  └─ product.js (store - existing)
│     └─ fetchCategories() action
│
└─ PromotionComponent.vue (existing)
   └─ product.js (store - existing)
      └─ fetchPromotion() action
```

---

## State Management Flow

```
Product Store (product.js)
│
├─ State:
│  ├─ products: []          ◄─── Filled by fetchProducts()
│  ├─ categories: []        ◄─── Filled by fetchCategories()
│  └─ promotions: []        ◄─── Filled by fetchPromotion()
│
└─ Actions:
   ├─ fetchProducts()
   │  └─ axios.get('/api/products')
   │     └─ this.products = response.data
   │
   ├─ fetchCategories()
   │  └─ axios.get('/api/categories')
   │     └─ this.categories = response.data
   │
   └─ fetchPromotion()
      └─ axios.get('/api/promotions')
         └─ this.promotions = response.data


Components Read:
├─ CategoryComponent reads: store.categories
├─ PromotionComponent reads: store.promotions
└─ ProductsListComponent reads: store.products
   └─ ProductComponent reads: individual product from loop
```

---

## API Response Shape

```
GET http://localhost:3000/api/products

Returns:
─────────

[
  {                           ◄─ Product Object
    "id": 1,                  ◄─ Unique identifier
    "name": "Product Name",   ◄─ Display in ProductComponent
    "image": "url/path",      ◄─ Display as <img>
    "price": 2.51,            ◄─ Display price
    "originalPrice": 5.0,     ◄─ Display as strikethrough
    "rating": 4,              ◄─ Display as ★★★★☆
    "reviewCount": 324,       ◄─ Display count
    "category": "Fruits",     ◄─ Used for filtering
    "badge": "Hot",           ◄─ Show badge if not null
    "badgeColor": "#FF6B6B",  ◄─ Badge background color
    "productSource": "Store"  ◄─ Small text above name
  },
  ...                         ◄─ More products
]
```

---

## Component Props Flow

```
ProductsListComponent
│
└─ v-for="product in filteredProducts"
   │
   └─ ProductComponent
      │
      ├─ :id="product.id"
      ├─ :name="product.name"
      ├─ :image="product.image"
      ├─ :price="product.price"
      ├─ :originalPrice="product.originalPrice"
      ├─ :rating="product.rating"
      ├─ :reviewCount="product.reviewCount"
      ├─ :badge="product.badge"
      ├─ :badgeColor="product.badgeColor"
      └─ :productSource="product.productSource"
         │
         └─ @add-to-cart="handleAddToCart"
            └─ Emits back to parent
               └─ Currently just logs to console
```

---

## Category Filtering Logic

```
ProductsListComponent Data:
─────────────────────────

data() {
  return {
    activeCategory: 'All'  ◄─ Which filter is active
  }
}

computed: {
  categories() {
    ◄─ Reads all unique "category" values from products
    ◄─ Creates list like: ['All', 'Fruits', 'Meats', 'Fish', ...]
  }

  filteredProducts() {
    if (activeCategory === 'All') {
      return all products
    } else {
      return products.filter(p => p.category === activeCategory)
    }
  }
}

Rendering:
  ├─ <button> for each category
  │  └─ @click="activeCategory = category"
  │     └─ Changes which products show
  │
  └─ <ProductComponent> for each filteredProducts
     └─ Only renders matching category
```

---

## Current Page Sections

```
Your Page Structure:
──────────────────

┌────────────────────────────────────┐
│  CATEGORY SECTION                  │  ◄─ Image 2 (Working)
│  [Cake&Milk] [Peach] [Kiwi] [...]  │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│  PROMOTIONS SECTION                │  ◄─ Image 3-4 (Working)
│  [Fresh & Clean]  [Healthy Breakfast] [Organic Products]
│  with images and shop buttons       │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│  POPULAR PRODUCTS SECTION           │  ◄─ Image 1 (NEW!)
│  [All] [Fruits] [Meats] [...]       │     Category filters
│                                     │
│  [Product] [Product] [Product] ...  │     Product grid (5 cols)
│  Cards with images, prices, ratings │     with badges & ratings
└────────────────────────────────────┘
```

---

## API Endpoints Summary

```
Endpoint 1: Get Categories (EXISTING)
──────────────────────────────────────
GET http://localhost:3000/api/categories
Response: Array of category objects
Used by: CategoryComponent

Endpoint 2: Get Promotions (EXISTING)
──────────────────────────────────────
GET http://localhost:3000/api/promotions
Response: Array of promotion objects
Used by: PromotionComponent

Endpoint 3: Get Products (NEW - YOU SETUP IN APIDOG)
──────────────────────────────────────────────────────
GET http://localhost:3000/api/products
Response: Array of product objects
Used by: ProductsListComponent → ProductComponent
```

---

## What Happens When User Clicks "Add to Cart"

```
User clicks [ADD +] button in ProductComponent
│
└─ ProductComponent.methods.addToCart()
   │
   └─ this.$emit('add-to-cart', {
      id, name, price, image
   })
   │
   └─ ProductsListComponent catches event
      │
      └─ handleAddToCart(product)
         │
         └─ this.$emit('add-to-cart', product)
            │
            └─ App.vue catches event (if listening)
               │
               └─ Eventually: update shopping cart
                  (Not yet implemented - ready for next step!)
```

---

## Success Checklist

- [ ] ProductComponent created
- [ ] ProductsListComponent created
- [ ] product.js updated with fetchProducts
- [ ] App.vue imports ProductsListComponent
- [ ] App.vue calls fetchProducts() in mounted
- [ ] Apidog has GET /api/products endpoint
- [ ] Apidog mock response added
- [ ] Apidog mock server enabled
- [ ] Frontend refreshed at localhost:5173
- [ ] "Popular Products" heading visible
- [ ] Product cards visible with images
- [ ] Category filter buttons work
- [ ] No console errors
- [ ] Images display (or placeholders show)

---

## Next Architecture Phase

```
After Products Work:
│
├─ Add Shopping Cart Component
│  └─ Store cart items in Pinia
│  └─ Show cart count in header
│  └─ Handle "Add to Cart" button click
│
├─ Add Product Detail Page
│  └─ Click product → see full details
│  └─ Add reviews section
│  └─ Add quantity selector
│
└─ Add Checkout Flow
   └─ Review cart
   └─ Enter shipping
   └─ Process payment
   └─ Order confirmation
```

All the groundwork is already in place! 🎉
