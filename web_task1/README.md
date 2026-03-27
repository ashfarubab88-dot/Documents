# 🏪 Smart Store - Website

**A Beautiful, Modern E-Commerce Website Built with HTML, CSS, and JavaScript**

---

## 📋 Project Overview

Smart Store is a complete e-commerce website showcasing modern web design with a professional UI. It includes user authentication, product browsing, shopping cart functionality, and a complete checkout system.

## ✨ Features

### 1. **Login Page** (`login.html`)
- Modern login form with email and password validation
- Clean, professional design
- Secure authentication system
- Demo credentials provided for testing

### 2. **Home/Products Page** (`home.html`)
- Grid layout displaying 9 featured products
- Real-time search functionality
- Multi-filter system (category, price range)
- Product cards with ratings and pricing
- Add to cart functionality
- Promo banner

### 3. **Product Details Page** (`product-details.html`)
- Detailed product information
- Large product image display
- Quantity selector
- Customer reviews section
- Related products suggestion
- Responsive layout

### 4. **Shopping Cart Page** (`cart.html`)
- View all items in cart
- Modify quantities
- Calculate totals with tax and shipping
- Order summary
- Proceed to checkout button
- Empty cart handling

### 5. **Checkout Page** (`checkout.html`)
- Multi-step checkout wizard
- Shipping address form
- Payment information section
- Order summary
- Progress indicator
- Multiple payment options

### 6. **Success Page** (`success.html`)
- Order confirmation display
- Order details and tracking info
- Next steps information
- FAQ section
- Customer support details
- Promotional offers

## 🎨 Design Features

- **Modern Gradient Design**: Beautiful purple/blue gradients
- **Responsive Layout**: Works on all devices (desktop, tablet, mobile)
- **Interactive Elements**: Hover effects, animations, transitions
- **Toast Notifications**: User-friendly popup messages
- **Professional Color Scheme**: Primary blue, secondary colors, proper contrast
- **Custom Styling**: No frameworks - pure CSS
- **Emoji Icons**: Clean, modern icon representation
- **Grid System**: Flexible grid layouts

## 🛠️ Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: 
  - Flexbox & Grid layouts
  - Gradient backgrounds
  - CSS animations & transitions
  - Media queries for responsiveness
- **JavaScript (Vanilla)**:
  - LocalStorage for cart persistence
  - Event handling
  - Form validation
  - DOM manipulation
  - Dynamic content loading

## 📂 Project Structure

```
web_task1/
├── index.html              # Main entry point
├── login.html              # Login page
├── home.html               # Products listing page
├── product-details.html    # Product details page
├── cart.html               # Shopping cart page
├── checkout.html           # Checkout page
├── success.html            # Order success page
├── css/
│   └── style.css          # All styles (1000+ lines)
├── js/
│   └── script.js          # All JavaScript functionality
└── images/                 # Images folder (for future use)
```

## 🚀 How to Use

### Setup
1. Download/extract all files to your computer
2. Keep all files in the same directory structure
3. Open `index.html` in your web browser

### Testing the Website

1. **Login**
   - Use any email (e.g., user@example.com)
   - Use any password with 6+ characters
   - Demo: user@example.com / password123

2. **Browse Products**
   - Search by product name
   - Filter by category
   - Filter by price range
   - Click product card to change price/quantity

3. **Shopping**
   - Click "Add to Cart" on any product
   - Navigate to Cart page
   - Modify quantities or remove items
   - View order summary

4. **Checkout**
   - Fill in shipping address
   - Select shipping method
   - Enter payment details (any test card)
   - Review order summary
   - Complete purchase

5. **Order Confirmation**
   - View order details
   - See tracking information
   - Check FAQ and support info

## 💾 Data Persistence

- **LocalStorage** is used to store:
  - User login information
  - Shopping cart items
  - Order details
  - Persistent across page refreshes

## 🎯 Key JavaScript Functions

### Authentication
- `loginUser()` - Handles user login
- `logoutUser()` - Clears user session
- `checkAuth()` - Protects pages requiring login

### Shopping
- `addToCart()` - Adds items to cart
- `removeFromCart()` - Removes items
- `updateQuantity()` - Changes item quantities
- `updateCartCount()` - Updates cart badge

### Cart & Checkout
- `loadCartItems()` - Displays cart contents
- `updateCartSummary()` - Calculates totals
- `processCheckout()` - Processes order
- `showSuccessPage()` - Displays order confirmation

### UI/UX
- `filterProducts()` - Searches and filters
- `showToast()` - Shows notifications
- `updateUserMenu()` - Updates user display

## 🎨 Color Palette

```
Primary Blue: #007bff
Secondary Blue: #0056b3
Dark: #1a1a1a
Light Background: #f8f9fa
Border: #ddd
Success Green: #28a745
Danger Red: #dc3545
Gold (Rating): #FFD700
```

## 📱 Responsive Breakpoints

- **Desktop**: All features visible
- **Tablet**: (768px) Adjusted grid, readable text
- **Mobile**: (480px) Single column, touch-friendly

## 🔒 Security Features

- Form validation on all inputs
- Password minimum length (6+ characters)
- Email format validation
- SSL encryption simulation
- No sensitive data stored in code
- Card details not actually stored

## 🎁 Sample Products

1. Premium Smartphone - Rs. 89,999
2. Gaming Laptop - Rs. 149,999
3. Wireless Headphones - Rs. 34,999
4. Smart Watch Pro - Rs. 24,999
5. Designer Shoes - Rs. 12,999
6. Winter Jacket - Rs. 8,999
7. Smart Coffee Maker - Rs. 22,999
8. Premium Yoga Mat - Rs. 4,999
9. Premium Skincare Set - Rs. 6,999

## 💡 Customization Tips

### Change Colors
Edit `:root` variables in `css/style.css`:
```css
:root {
    --primary-color: #007bff;  /* Change this */
    --secondary-color: #0056b3;
    /* ... */
}
```

### Add More Products
Add new product cards in `home.html`:
```html
<div class="product-card" data-price="29999" data-category="electronics">
    <div class="product-image">🎮</div>
    <div class="product-info">
        <div class="product-name">Your Product</div>
        <div class="product-price">Rs. 29,999</div>
        <button class="btn-add-cart" onclick="addToCart(10, 'Your Product', 29999)">Add to Cart</button>
    </div>
</div>
```

### Modify Landing Text
Edit the hero section in `home.html` to customize welcome message.

## 🐛 Troubleshooting

**Issue**: Cart not persisting
- **Solution**: Check if localStorage is enabled in browser

**Issue**: Styles not loading
- **Solution**: Ensure `css/style.css` is in the correct folder

**Issue**: Can't login
- **Solution**: Use any valid email format and 6+ character password

## ✅ Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Opera (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Support

For questions or customization needs, contact support.

## 📝 License

This website template is provided for educational and commercial use.

---

**Created with ❤️ for Smart Store**

**Version**: 1.0
**Last Updated**: 2024
