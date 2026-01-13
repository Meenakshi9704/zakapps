// Cart management
let cartCount = 0;

// Initialize cart count from localStorage
function initCart() {
    const savedCount = localStorage.getItem('cartCount');
    if (savedCount !== null) {
        cartCount = parseInt(savedCount, 10);
    }
    updateCartDisplay();
}

// Update cart count display
function updateCartDisplay() {
    const cartElement = document.getElementById('cart-count');
    if (cartElement) {
        cartElement.textContent = cartCount;
    }
    localStorage.setItem('cartCount', cartCount.toString());
}

// Increment cart count
function incrementCart() {
    cartCount++;
    updateCartDisplay();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initCart);
