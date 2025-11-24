# Apidog Step-by-Step Visual Guide

## Method 1: Create From Scratch (Recommended Learning)

### Screenshot Step 1: Create New Endpoint
```
┌─────────────────────────────────────────────────────┐
│ APIDOG                                       [_][□][X] │
├─────────────────────────────────────────────────────┤
│ FILE  EDIT  VIEW  HELP                               │
├─────────────────────────────────────────────────────┤
│                                                       │
│ [New] [+ New API] [Import]                          │
│                                                       │
│ Left Panel:                  Main Panel:             │
│ ├─ Project 1                 ┌─────────────────────┐ │
│ │  ├─ Endpoints              │ Create New Endpoint │ │
│ │  │  ├─ Categories          │                     │ │
│ │  │  ├─ Promotions          │ Method: [GET    ▼] │ │
│ │  │  └─ Products (NEW)      │                     │ │
│ │  │                         │ URL:               │ │
│ │  └─ ...                    │ [________________] │ │
│                              │                     │ │
│                              │ [Save] [Cancel]    │ │
│                              └─────────────────────┘ │
└─────────────────────────────────────────────────────┘

WHAT YOU DO:
1. Click [+ New API]
2. Change Method from POST to GET
3. Enter URL: http://localhost:3000/api/products
4. Enter Name: "Get All Products"
5. Click [Save]
```

### Screenshot Step 2: Add Mock Response
```
┌─────────────────────────────────────────────────────┐
│ APIDOG - Get All Products                  [_][□][X] │
├─────────────────────────────────────────────────────┤
│ [Request] [Response] [Documentation] [Auth]          │
├─────────────────────────────────────────────────────┤
│                                                       │
│ Left:                        Right:                  │
│ GET /api/products            ┌───────────────────┐  │
│                              │ MOCK RESPONSE     │  │
│ ○ Mock                       │                   │  │
│ ○ Real                       │ Status: [200   ▼] │  │
│                              │                   │  │
│ [Add Mock Response]          │ Body:             │  │
│                              │ ┌─────────────┐   │  │
│                              │ │ [Paste JSON] │   │  │
│                              │ │ here         │   │  │
│                              │ │              │   │  │
│                              │ │              │   │  │
│                              │ └─────────────┘   │  │
│                              └───────────────────┘  │
│
└─────────────────────────────────────────────────────┘

WHAT YOU DO:
1. Click [Response] tab
2. Look for "Mock" section
3. Click [Add Mock Response]
4. Make sure Status = 200
5. Open SAMPLE_API_RESPONSE.md
6. Copy the first JSON array
7. Paste into the Body field
8. Click [Save]
```

### Screenshot Step 3: Enable Mock Server
```
┌─────────────────────────────────────────────────────┐
│ APIDOG                                       [_][□][X] │
├─────────────────────────────────────────────────────┤
│ [New API] [Save] [Send] [Mock Server] [Settings]    │
├─────────────────────────────────────────────────────┤
│                                                       │
│ GET http://localhost:3000/api/products              │
│                                                       │
│ Response: Status 200 ✓                              │
│ Body:                                               │
│ [                                                    │
│   {                                                  │
│     "id": 1,                                        │
│     "name": "Seeds of Orange...",                   │
│     "price": 2.51,                                  │
│     ...                                              │
│   },                                                │
│   ...                                                │
│ ]                                                   │
│                                                       │
│ [Click here ↓]                                      │
│ ┌─────────────────────────────────────────────────┐ │
│ │ Mock Server: [Enable ▼]                         │ │
│ │ Status: ENABLED ✓                               │ │
│ │ URL: http://localhost:5000/...                  │ │
│ │ Copy URL: [Copy]                                │ │
│ └─────────────────────────────────────────────────┘ │
│                                                       │
└─────────────────────────────────────────────────────┘

WHAT YOU DO:
1. Click [Mock Server] button
2. Click [Enable] if not already enabled
3. Mock server should show as ENABLED
4. Note the Mock URL shown
5. That's it! Leave it running
```

### Screenshot Step 4: Test It
```
┌─────────────────────────────────────────────────────┐
│ APIDOG - Get All Products                  [_][□][X] │
├─────────────────────────────────────────────────────┤
│ [Send] [Save] [Delete] [Clone]                      │
├─────────────────────────────────────────────────────┤
│                                                       │
│ Request:                  Response:                  │
│ Method: GET               Status: 200 ✓             │
│ URL:                      Time: 45ms                │
│ http://...                                          │
│ /api/products             Body:                     │
│                           [                         │
│ [Send]◄─────┐            {                         │
│             │              "id": 1,                │
│             │              "name": "Seeds...",     │
│             └──► Click here │              ...               │
│                           },                         │
│                           ...                        │
│                           ]                         │
│                           ✓ Valid JSON              │
│                                                       │
└─────────────────────────────────────────────────────┘

WHAT YOU DO:
1. Click [Send] button
2. Should see Status 200 ✓
3. Should see JSON array in response
4. Great! API is working!
```

---

## Method 2: Import Collection (Fastest)

### Visual Steps

```
1. OPEN APIDOG
   ┌──────────────────┐
   │ File Menu        │
   │ ├─ New           │
   │ ├─ Open          │
   │ ├─ Import ◄──┐   │ ← Click here
   │ ├─ Export     │   │
   │ └─ Settings   │   │
   └──────────────────┘

2. IMPORT DIALOG
   ┌──────────────────────────────────┐
   │ Choose Import Source             │
   │ ○ From File ◄──┐                 │
   │ ○ From URL     │                 │
   │ ○ From Link    │                 │
   └──────────────────────────────────┘
                      │
                      ↓
   3. FILE BROWSER
   ┌──────────────────────────────────┐
   │ Select file to import            │
   │                                  │
   │ 📁 E-Commerce                    │
   │   ├─ 📄 apidog-collection.json ◄─│ Select this
   │   ├─ 📄 QUICK_START.md          │
   │   ├─ 📄 API_SETUP_GUIDE.md      │
   │   └─ 📁 src/                    │
   │                                  │
   │ [Import] [Cancel]                │
   └──────────────────────────────────┘

4. IMPORT SUCCESS
   ┌──────────────────────────────────┐
   │ ✓ Successfully Imported!         │
   │                                  │
   │ Collection: E-Commerce API       │
   │ Endpoints:                       │
   │ ✓ Get All Products               │
   │ ✓ Get Products by Category       │
   │ ✓ Get Single Product             │
   │                                  │
   │ [View Collection]                │
   └──────────────────────────────────┘

5. DONE! Enable Mock Server
   └─ Click [Mock Server] 
   └─ Enable it
   └─ All endpoints ready to use!
```

---

## JSON Response to Copy/Paste

When you click on the Body field in Apidog mock response, paste this entire block:

```
[
  {
    "id": 1,
    "name": "Seeds of Orange Organic Quinoa Brown",
    "price": 2.51,
    "originalPrice": 5.0,
    "image": "uploads/products/orange-seeds.jpg",
    "rating": 4,
    "reviewCount": 324,
    "category": "Fruits",
    "badge": "Hot",
    "badgeColor": "#FF6B6B",
    "productSource": "Hala Foods"
  },
  {
    "id": 2,
    "name": "All Natural Italian-Style Chicken Breasts",
    "price": 2.51,
    "originalPrice": 5.0,
    "image": "uploads/products/chicken.jpg",
    "rating": 5,
    "reviewCount": 245,
    "category": "Meats",
    "badge": "Sale",
    "badgeColor": "#FF9999",
    "productSource": "Hala Foods"
  },
  {
    "id": 3,
    "name": "Angis Bioscience/Knapp Sweet & Salty Salmon",
    "price": 2.51,
    "image": "uploads/products/salmon.jpg",
    "rating": 4,
    "reviewCount": 210,
    "category": "Fish",
    "badge": null,
    "badgeColor": "#FFD700",
    "productSource": "Hala Foods"
  },
  {
    "id": 4,
    "name": "Faeller Farms Tabouli Crispy Classic Buffalo Wings",
    "price": 2.51,
    "image": "uploads/products/wings.jpg",
    "rating": 5,
    "reviewCount": 189,
    "category": "Meats",
    "badge": null,
    "badgeColor": "#FFC107",
    "productSource": "Hala Foods"
  },
  {
    "id": 5,
    "name": "Blue Diamond Almonds Lightly Salted Vegetables",
    "price": 2.51,
    "originalPrice": 4.0,
    "image": "uploads/products/almonds.jpg",
    "rating": 4,
    "reviewCount": 156,
    "category": "Snacks",
    "badge": "Sale",
    "badgeColor": "#FF6B6B",
    "productSource": "Hala Foods"
  },
  {
    "id": 6,
    "name": "Fresh Complete Vanilla Greek Yogurt",
    "price": 2.51,
    "image": "uploads/products/yogurt.jpg",
    "rating": 4,
    "reviewCount": 134,
    "category": "Dairy",
    "badge": null,
    "badgeColor": "#3BB77E",
    "productSource": "Hala Foods"
  },
  {
    "id": 7,
    "name": "Farmer Harvest Ale - 2 Bottle - 200ml - 400g",
    "price": 2.51,
    "image": "uploads/products/ale.jpg",
    "rating": 3,
    "reviewCount": 78,
    "category": "Beverages",
    "badge": null,
    "badgeColor": "#FFC107",
    "productSource": "Hala Foods"
  },
  {
    "id": 8,
    "name": "Italian Spicy Stuffed Avocado Salmon",
    "price": 2.51,
    "image": "uploads/products/avocado.jpg",
    "rating": 4,
    "reviewCount": 267,
    "category": "Fish",
    "badge": "Hot",
    "badgeColor": "#FFD700",
    "productSource": "Hala Foods"
  },
  {
    "id": 9,
    "name": "Red Onion Caramel Core Ice Cream Ketchup",
    "price": 2.51,
    "originalPrice": 3.5,
    "image": "uploads/products/ice-cream.jpg",
    "rating": 5,
    "reviewCount": 445,
    "category": "Desserts",
    "badge": "Sale",
    "badgeColor": "#FF9999",
    "productSource": "Hala Foods"
  },
  {
    "id": 10,
    "name": "Organic Kiwi Fresh Tropical Fruit",
    "price": 2.51,
    "image": "uploads/products/kiwi.jpg",
    "rating": 4,
    "reviewCount": 198,
    "category": "Fruits",
    "badge": null,
    "badgeColor": "#3BB77E",
    "productSource": "Hala Foods"
  }
]
```

---

## Your Browser After Setup

```
┌────────────────────────────────────────────────┐
│ http://localhost:5173/                   [reload]
├────────────────────────────────────────────────┤
│                                                 │
│ 🏪 E-COMMERCE STORE                           │
│                                                 │
│ Categories (Already working)                  │
│ ┌──────────────────────────────────────────┐  │
│ │ 🍰 Cake&Milk  🍑 Peach  🥝 Kiwi  ...     │  │
│ │ 14 items     17 items  21 items          │  │
│ └──────────────────────────────────────────┘  │
│                                                 │
│ Promotions (Already working)                  │
│ ┌──────────────────────────────────────────┐  │
│ │ [Promo 1] [Promo 2] [Promo 3]           │  │
│ └──────────────────────────────────────────┘  │
│                                                 │
│ POPULAR PRODUCTS ✨ (NEW - You'll See This!)  │
│ ┌──────────────────────────────────────────┐  │
│ │ [All] [Fruits] [Meats] [Fish] [...]      │  │
│ │                                          │  │
│ │ ┌────────┐ ┌────────┐ ┌────────┐ ...     │  │
│ │ │ [IMG]  │ │ [IMG]  │ │ [IMG]  │         │  │
│ │ │  Hot   │ │ Sale   │ │        │         │  │
│ │ │ Seeds..│ │Chicken │ │Salmon  │         │  │
│ │ │★★★★☆  │ │★★★★★  │ │★★★★☆  │         │  │
│ │ │$2.51   │ │$2.51   │ │$2.51   │         │  │
│ │ │[ADD +] │ │[ADD +] │ │[ADD +] │         │  │
│ │ └────────┘ └────────┘ └────────┘ ...     │  │
│ │ [more products... 5 per row]             │  │
│ └──────────────────────────────────────────┘  │
│                                                 │
└────────────────────────────────────────────────┘
        
        RESULT: YOU WIN! 🎉
```

---

## Keyboard Shortcuts in Apidog

```
Ctrl+S      Save endpoint
Ctrl+Enter  Send request
Ctrl+N      New endpoint
Ctrl+I      Import
Ctrl+E      Export
Ctrl+D      Duplicate
```

---

## Common Issues & Quick Fixes

### Issue: "Cannot find module"
```
Solution:
1. Make sure ProductComponent.vue is saved
2. Make sure ProductsListComponent.vue is saved
3. Refresh browser (Ctrl+R)
4. Check console for specific error
```

### Issue: Products not showing
```
Solution:
1. Check Apidog mock server is ENABLED
2. Open DevTools (F12) → Console
3. Look for error message
4. Check Network tab → /api/products request
```

### Issue: Images broken
```
Solution:
1. Open SAMPLE_API_RESPONSE.md
2. Use placeholder version with full URLs
3. Copy/paste into Apidog response
4. Refresh browser
```

### Issue: Can't find Apidog settings
```
Solution:
1. Look in top menu bar
2. Mock Server might be in different location
3. Try right-clicking on endpoint
4. Look for "Mock" or "Test" options
```

---

## Final Checklist Before Testing

- [ ] ProductComponent.vue created
- [ ] ProductsListComponent.vue created
- [ ] App.vue updated
- [ ] product.js updated
- [ ] GET endpoint created in Apidog
- [ ] Mock response added (JSON pasted)
- [ ] Status set to 200
- [ ] Mock server ENABLED
- [ ] Click [Send] in Apidog → see JSON response
- [ ] Open browser: http://localhost:5173/
- [ ] See "Popular Products" section
- [ ] See product cards with images
- [ ] Click category filter → products change
- [ ] No red errors in console (F12)

**When all checked: YOU'RE DONE!** ✨
