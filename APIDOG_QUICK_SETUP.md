# Apidog Quick Setup Instructions

## Option 1: Manual Setup (Recommended for Learning)

### Step 1: Create GET Products Endpoint
1. Open **Apidog** desktop app
2. Click **"New API"** button
3. Select **GET** from method dropdown
4. Enter URL: `http://localhost:3000/api/products`
5. Click **Name** field and type: `Get All Products`

### Step 2: Add Mock Response
1. Click **"Response"** tab (usually on the right)
2. Look for **"Mock"** or **"Mock Response"** button
3. Click **"Add Mock Response"**
4. Set **Status Code**: `200`
5. In the **Body** section, paste this JSON (click the response preview area):

```json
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
    "name": "Oranges Fresh Organic",
    "price": 2.51,
    "image": "uploads/products/oranges.jpg",
    "rating": 4,
    "reviewCount": 120,
    "category": "Fruits",
    "badge": null,
    "productSource": "Hala Foods"
  },
  {
    "id": 4,
    "name": "Angus Bioscience Sweet & Salty Salmon",
    "price": 2.51,
    "image": "uploads/products/salmon.jpg",
    "rating": 4,
    "reviewCount": 210,
    "category": "Fish",
    "badge": "Hot",
    "badgeColor": "#FFD700",
    "productSource": "Hala Foods"
  },
  {
    "id": 5,
    "name": "Faeller Farms Tabouli Crispy Wings",
    "price": 2.51,
    "image": "uploads/products/wings.jpg",
    "rating": 5,
    "reviewCount": 189,
    "category": "Meats",
    "badge": null,
    "productSource": "Hala Foods"
  }
]
```

### Step 3: Save and Test
1. Click **Save** (Ctrl+S)
2. Click **Send** button to test
3. You should see the JSON response

### Step 4: Enable Mock Server
1. In Apidog, find **"Mock Server"** option (usually in top menu or settings)
2. Click to **Enable Mock Server**
3. Copy the Mock URL shown (usually something like `http://localhost:5000/...`)

---

## Option 2: Import Collection (Fastest)

1. In Apidog, find **"Import"** option
2. Select **"From File"**
3. Navigate to and select: `apidog-collection.json`
4. Click **Import**
5. All endpoints will be pre-configured

---

## Testing with Your Frontend

### After setting up the API in Apidog:

1. **Make sure Apidog mock server is running** (enabled in the app)

2. **Start your Vue dev server:**
   ```bash
   npm run dev
   ```

3. **Visit in browser:**
   ```
   http://localhost:5173/
   ```

4. **You should now see:**
   - Categories at the top ✓ (already working)
   - Promotions in middle ✓ (already working)
   - **Popular Products section** ← NEW! (this is what we added)
   - Product cards with images and prices

5. **Open browser DevTools (F12)** and check:
   - **Console** tab for any errors
   - **Network** tab to see the API request to `/api/products`

---

## Important Notes

### Mock Server URL
If you're using Apidog's mock server, you might need to update the URL in `src/stores/product.js`:

**Default (for real backend):**
```javascript
axios.get('http://localhost:3000/api/products')
```

**For Apidog Mock Server (if different):**
```javascript
axios.get('http://localhost:5000/api/products') // or whatever Apidog shows
```

### Image Paths
The mock data uses relative paths like `"uploads/products/orange-seeds.jpg"`

For testing, you have options:
1. **Use placeholder images** (modify paths to valid URLs)
2. **Create uploads folder** on your localhost:3000 server
3. **Use full image URLs** (e.g., "https://via.placeholder.com/200")

Example with placeholders:
```json
{
  "image": "https://via.placeholder.com/200?text=Orange+Seeds"
}
```

---

## Visual Checklist

- [ ] Created GET endpoint in Apidog
- [ ] Added mock response with product data
- [ ] Saved the endpoint
- [ ] Enabled Apidog mock server
- [ ] Frontend shows "Popular Products" section
- [ ] Product cards display correctly
- [ ] Images load (or placeholder shows)
- [ ] Category filter buttons work
- [ ] Browser console shows no errors

---

## Troubleshooting

### No products showing?
1. Check if Apidog mock server is **enabled**
2. Check browser console (F12) for error messages
3. Verify the API URL in `product.js` matches your mock server URL
4. Check Network tab to see if request is being made

### Images not loading?
1. Update image paths to valid URLs
2. Use placeholder service like `https://via.placeholder.com/200`
3. Or create actual image files on your backend

### "Connection refused" error?
1. Make sure Apidog is open and mock server is enabled
2. Verify URL matches what Apidog shows
3. Check that both frontend (5173) and mock server ports are correct

---

## What You've Accomplished

**Completed Steps (Images 2-4):**
- ✓ Categories section
- ✓ Promotions section
- ✓ API calls for categories and promotions

**NEW - Just Added (Image 1):**
- ✓ Popular Products section
- ✓ Product grid (5 columns)
- ✓ Product cards with images, prices, ratings
- ✓ Category filter buttons
- ✓ Add to cart buttons
- ✓ API integration with Apidog

**Next Steps:**
- Connect to real backend database
- Implement shopping cart functionality
- Add product detail pages
- Implement user authentication and checkout
