// Global Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    if (currentUser) {
        updateUserMenu();
    }
});

// Login Function
function loginUser(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simple validation
    if (!email.includes('@') || password.length < 6) {
        showToast('Invalid email or password (min 6 characters)', 'error');
        return;
    }

    // Simulate login
    currentUser = {
        email: email,
        name: email.split('@')[0]
    };

    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showToast('Login successful!', 'success');
    
    setTimeout(() => {
        window.location.href = 'home.html';
    }, 1500);
}

// Logout Function
function logoutUser() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    cart = [];
    localStorage.removeItem('cart');
    window.location.href = 'login.html';
}

// Update User Menu
function updateUserMenu() {
    const userMenu = document.getElementById('userMenu');
    if (userMenu && currentUser) {
        userMenu.innerHTML = `
            <span>Welcome, ${currentUser.name}!</span>
            <button onclick="logoutUser()" style="margin-left: 1rem; padding: 0.5rem 1rem; background: #dc3545; color: white; border: none; border-radius: 5px; cursor: pointer;">Logout</button>
        `;
    }
}

// Add to Cart
function addToCart(productId, productName, price) {
    if (!currentUser) {
        showToast('Please login first!', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return;
    }

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${productName} added to cart!`, 'success');
}

// Update Cart Count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Load Cart Items
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart"><p>Your cart is empty. <a href="home.html">Continue shopping</a></p></div>';
        return;
    }

    let html = '';
    cart.forEach(item => {
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">Rs. ${item.price.toFixed(2)}</div>
                    <small>Quantity: ${item.quantity}</small>
                </div>
                <div class="cart-item-actions">
                    <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)" style="width: 50px; padding: 0.5rem; border: 1px solid #ddd; border-radius: 5px;">
                    <button onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = html;
    updateCartSummary();
}

// Update Quantity
function updateQuantity(productId, quantity) {
    quantity = parseInt(quantity);
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
    showToast('Item removed from cart', 'info');
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const shipping = subtotal > 5000 ? 0 : 500;
    const total = subtotal + tax + shipping;

    const summary = document.getElementById('cartSummary');
    if (summary) {
        summary.innerHTML = `
            <div class="summary-item">
                <span>Subtotal</span>
                <span>Rs. ${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-item">
                <span>Tax (10%)</span>
                <span>Rs. ${tax.toFixed(2)}</span>
            </div>
            <div class="summary-item">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'FREE' : 'Rs. ' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-total">
                <span>Total</span>
                <span>Rs. ${total.toFixed(2)}</span>
            </div>
        `;
    }
}

// Checkout
function checkout() {
    if (!currentUser) {
        showToast('Please login first!', 'error');
        window.location.href = 'login.html';
        return;
    }

    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }

    window.location.href = 'checkout.html';
}

// Process Checkout
function processCheckout(event) {
    event.preventDefault();

    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('checkoutEmail').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        cardNumber: document.getElementById('cardNumber').value,
        expiry: document.getElementById('expiry').value,
        cvv: document.getElementById('cvv').value
    };

    // Simple validation
    if (!Object.values(formData).every(val => val.trim() !== '')) {
        showToast('Please fill all fields!', 'error');
        return;
    }

    if (formData.cardNumber.length !== 16) {
        showToast('Card number must be 16 digits!', 'error');
        return;
    }

    // Simulate order processing
    showToast('Processing payment...', 'info');

    setTimeout(() => {
        const orderId = 'ORD' + Date.now();
        const orderData = {
            orderId: orderId,
            user: currentUser,
            items: cart,
            total: getTotalPrice(),
            date: new Date().toLocaleDateString(),
            status: 'Completed'
        };

        localStorage.setItem('lastOrder', JSON.stringify(orderData));
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        
        window.location.href = 'success.html?orderId=' + orderId;
    }, 2000);
}

// Get Total Price
function getTotalPrice() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const shipping = subtotal > 5000 ? 0 : 500;
    return subtotal + tax + shipping;
}

// Show Success Page
function showSuccessPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId');
    const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));

    if (lastOrder && orderId === lastOrder.orderId) {
        const successContent = document.getElementById('successContent');
        successContent.innerHTML = `
            <div class="success-message">
                <h2>✓ Order Placed Successfully!</h2>
                <p>Your order has been confirmed and will be delivered soon.</p>
                <div style="margin: 2rem 0; padding: 2rem; background: #f0f0f0; border-radius: 10px;">
                    <p><strong>Order ID:</strong> ${lastOrder.orderId}</p>
                    <p><strong>Total Amount:</strong> Rs. ${lastOrder.total.toFixed(2)}</p>
                    <p><strong>Estimated Delivery:</strong> 3-5 business days</p>
                </div>
                <a href="home.html" class="btn btn-primary" style="padding: 1rem 2rem; display: inline-block; margin-top: 1rem;">Continue Shopping</a>
            </div>
        `;
    }
}

// Show Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    if (type === 'error') {
        toast.style.background = '#dc3545';
    } else if (type === 'info') {
        toast.style.background = '#17a2b8';
    }

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease-in-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Search/Filter Products
function filterProducts() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const categoryFilter = document.getElementById('category').value;
    const priceFilter = document.getElementById('price').value;

    const allProducts = document.querySelectorAll('.product-card');

    allProducts.forEach(card => {
        const name = card.querySelector('.product-name').textContent.toLowerCase();
        const price = parseFloat(card.getAttribute('data-price'));
        const category = card.getAttribute('data-category');

        let show = true;

        if (searchTerm && !name.includes(searchTerm)) {
            show = false;
        }

        if (categoryFilter && category !== categoryFilter) {
            show = false;
        }

        if (priceFilter) {
            if (priceFilter === 'cheap' && price > 50000) show = false;
            if (priceFilter === 'mid' && (price < 50000 || price > 150000)) show = false;
            if (priceFilter === 'expensive' && price < 150000) show = false;
        }

        card.style.display = show ? 'block' : 'none';
    });
}

// Check Authentication
function checkAuth() {
    if (!currentUser && window.location.pathname !== '/login.html') {
        const pathName = window.location.pathname;
        if (!pathName.includes('login') && !pathName.includes('index')) {
            showToast('Please login first!', 'error');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        }
    }
}

// Run auth check on page load
window.addEventListener('load', checkAuth);
