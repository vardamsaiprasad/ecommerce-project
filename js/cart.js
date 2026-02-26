// Cart functionality for E-Commerce Website

// Cart management functions
const CartManager = {
    // Get cart from localStorage
    getCart: function() {
        return JSON.parse(localStorage.getItem('cart')) || [];
    },
    
    // Save cart to localStorage
    saveCart: function(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    },
    
    // Add item to cart
    addItem: function(product, quantity = 1) {
        let cart = this.getCart();
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                image: product.image
            });
        }
        
        this.saveCart(cart);
        this.updateCartCount();
        this.showNotification('Product added to cart!');
    },
    
    // Remove item from cart
    removeItem: function(productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== productId);
        this.saveCart(cart);
        this.updateCartCount();
        
        // Reload cart display if on cart page
        if (typeof loadCart === 'function') {
            loadCart();
        }
    },
    
    // Update item quantity
    updateQuantity: function(productId, quantity) {
        let cart = this.getCart();
        const item = cart.find(item => item.id === productId);
        
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = parseInt(quantity);
                this.saveCart(cart);
                this.updateCartCount();
                
                // Reload cart display if on cart page
                if (typeof loadCart === 'function') {
                    loadCart();
                }
            }
        }
    },
    
    // Clear entire cart
    clearCart: function() {
        localStorage.removeItem('cart');
        this.updateCartCount();
    },
    
    // Get cart total items count
    getItemCount: function() {
        const cart = this.getCart();
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    },
    
    // Get cart subtotal
    getSubtotal: function() {
        const cart = this.getCart();
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },
    
    // Get cart total with tax and shipping
    getTotal: function() {
        const subtotal = this.getSubtotal();
        const tax = subtotal * 0.1;
        const shipping = subtotal > 0 ? 9.99 : 0;
        return {
            subtotal: subtotal,
            tax: tax,
            shipping: shipping,
            total: subtotal + tax + shipping
        };
    },
    
    // Update cart count in navbar
    updateCartCount: function() {
        const cartCountElements = document.querySelectorAll('#cart-count');
        const count = this.getItemCount();
        
        cartCountElements.forEach(element => {
            if (element) {
                element.textContent = count;
            }
        });
    },
    
    // Show notification
    showNotification: function(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #27ae60;
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
};

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
    CartManager.updateCartCount();
    
    // Handle "Proceed to Checkout" button click
    const checkoutBtn = document.querySelector('.btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function(e) {
            // Check if cart is empty
            const cart = CartManager.getCart();
            if (cart.length === 0) {
                e.preventDefault(); // Prevent redirect
                alert('Your cart is empty.');
            }
            // If cart has items, the default href will redirect to checkout.html
        });
    }
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CartManager;
}
