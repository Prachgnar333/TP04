# API Setup Guide for Products Endpoint

## Overview
Your E-Commerce application now has a complete product display system with category filtering and product cards. The frontend is expecting to fetch product data from an API endpoint that you'll create in Apidog.

## Frontend Implementation Summary

### Components Created:
1. **ProductComponent.vue** - Displays individual product cards with:
   - Product image
   - Product name
   - Star rating
   - Price and original price
   - Badge (Hot, Sale, etc.)
   - Add to cart button

2. **ProductsListComponent.vue** - Displays products grid with:
   - "Popular Products" section title
   - Category filter buttons (All, Fruits, Vegetables, etc.)
   - Responsive grid layout (5 columns on desktop)
   - Product filtering by category

3. **Updated product.js store** - Added:
   - `fetchProducts()` action to fetch from `http://localhost:3000/api/products`

4. **Updated App.vue** - Added:
   - ProductsListComponent import and registration
   - `fetchProducts()` call in mounted hook

## API Endpoint Required

### URL
```
GET http://localhost:3000/api/products
```

### Expected Response Format
The API should return a JSON array of product objects with this structure:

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
    "originalPrice": null,
    "image": "uploads/products/oranges.jpg",
    "rating": 4,
    "reviewCount": 120,
    "category": "Fruits",
    "badge": null,
    "badgeColor": "#FFD700",
    "productSource": "Hala Foods"
  }
]
```

### Product Object Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| id | Number/String | Yes | Unique product identifier |
| name | String | Yes | Product name/title |
| price | Number | Yes | Current price of the product |
| originalPrice | Number/null | No | Original price before discount |
| image | String | Yes | Image path/URL (relative to localhost:3000) |
| rating | Number | No | Rating from 0-5 (default: 0) |
| reviewCount | Number | No | Number of reviews (default: 0) |
| category | String | No | Product category for filtering |
| badge | String/null | No | Badge text (Hot, Sale, etc.) |
| badgeColor | String | No | Badge background color (hex code) |
| productSource | String | No | Product source/brand name |

## Setting Up in Apidog

### Step 1: Create a New Endpoint
1. Open Apidog
2. Click **"+" to create a new API**
3. Select **GET** method
4. Enter URL: `http://localhost:3000/api/products`
5. Name it: "Get All Products"

### Step 2: Set Response Mock Data
1. Go to the **"Response" tab**
2. Click **"Set Mock Data"** or add a sample response
3. Paste the JSON array response (see format above)
4. Set status code to **200**

### Step 3: Save and Test
1. Click **Save**
2. Click **Send** to test the endpoint
3. Verify the response is properly formatted

### Step 4: Optional - Add More Endpoints

If you want to add filtering by category:
```
GET http://localhost:3000/api/products?category=Fruits
```

Or get a single product:
```
GET http://localhost:3000/api/products/{id}
```

## Frontend Image Paths

The ProductComponent expects images to be accessible at:
```
http://localhost:3000/{image_path}
```

So if your API returns:
```json
{
  "image": "uploads/products/orange.jpg"
}
```

The full URL will be: `http://localhost:3000/uploads/products/orange.jpg`

Make sure these image files exist on your backend server or adjust the paths accordingly.

## Testing the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Visit: `http://localhost:5173/`

3. The page should now show:
   - Categories (already working from Image 2-4)
   - Promotions (already working from Image 2-4)
   - **Popular Products section** with:
     - "Popular Products" title
     - Category filter buttons
     - Product grid with cards showing images, names, prices, and ratings

4. Check the browser console (F12) for any API errors

## Troubleshooting

### Products Not Showing
- Check browser console (F12) for API errors
- Verify the backend is running on `http://localhost:3000`
- Ensure `/api/products` endpoint exists and returns valid JSON
- Check that image paths are correct

### Images Not Loading
- Verify image files exist on the backend server
- Check the `image` field path in your API response
- Ensure backend serves static files from the correct directory

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild the project: `npm run build`
- Check that all CSS is properly applied

## Next Steps

1. **Create the backend API endpoint** in your Node.js/Express server (or other backend)
2. **Test with Apidog** to ensure proper response format
3. **Deploy mock data** for initial testing
4. **Connect real database** when ready
5. **Add cart functionality** (the `@add-to-cart` event is already emitted)

## Notes

- The product grid is responsive and will adjust from 5 columns on desktop to fewer on smaller screens
- Category filtering dynamically generates buttons based on unique categories in the product data
- The "All" category shows all products
- Price formatting shows discount when `originalPrice` is provided
