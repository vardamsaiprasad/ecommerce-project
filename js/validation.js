// Form validation for E-Commerce Website

const Validation = {
    // Validation rules
    rules: {
        required: /./,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^[\d\s\-\+\(\)]{10,}$/,
        zip: /^\d{5}(-\d{4})?$/,
        cardNumber: /^\d{13,19}$/,
        cvv: /^\d{3,4}$/,
        expiry: /^(0[1-9]|1[0-2])\/\d{2}$/
    },
    
    // Error messages
    messages: {
        required: 'This field is required',
        email: 'Please enter a valid email address',
        phone: 'Please enter a valid phone number',
        zip: 'Please enter a valid ZIP code',
        cardNumber: 'Please enter a valid card number',
        cvv: 'Please enter a valid CVV',
        expiry: 'Please enter a valid expiry date (MM/YY)'
    },
    
    // Validate a single field
    validateField: function(field, rules) {
        const value = field.value.trim();
        let error = null;
        
        // Check required
        if (rules.required && !value) {
            error = this.messages.required;
        }
        
        // Check email
        if (rules.email && value && !this.rules.email.test(value)) {
            error = this.messages.email;
        }
        
        // Check phone
        if (rules.phone && value && !this.rules.phone.test(value)) {
            error = this.messages.phone;
        }
        
        // Check zip
        if (rules.zip && value && !this.rules.zip.test(value)) {
            error = this.messages.zip;
        }
        
        // Check min length
        if (rules.minLength && value.length < rules.minLength) {
            error = `Must be at least ${rules.minLength} characters`;
        }
        
        // Check max length
        if (rules.maxLength && value.length > rules.maxLength) {
            error = `Must be no more than ${rules.maxLength} characters`;
        }
        
        // Display error
        this.displayError(field, error);
        
        return error === null;
    },
    
    // Display error message
    displayError: function(field, error) {
        // Remove existing error
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add error class
        if (error) {
            field.classList.add('error');
            const errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.textContent = error;
            field.parentElement.appendChild(errorElement);
        } else {
            field.classList.remove('error');
        }
    },
    
    // Validate entire form
    validateForm: function(formId) {
        const form = document.getElementById(formId);
        if (!form) return false;
        
        const fields = form.querySelectorAll('[data-validate]');
        let isValid = true;
        
        fields.forEach(field => {
            const rules = JSON.parse(field.dataset.validate);
            if (!this.validateField(field, rules)) {
                isValid = false;
            }
        });
        
        return isValid;
    },
    
    // Validate checkout form
    validateCheckout: function() {
        let isValid = true;
        
        // Validate required fields
        const requiredFields = [
            'first-name', 'last-name', 'email', 'phone',
            'address', 'city', 'state', 'zip',
            'card-name', 'card-number', 'expiry', 'cvv'
        ];
        
        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field && !field.value.trim()) {
                this.displayError(field, this.messages.required);
                isValid = false;
            }
        });
        
        // Validate email
        const email = document.getElementById('email');
        if (email && !this.rules.email.test(email.value)) {
            this.displayError(email, this.messages.email);
            isValid = false;
        }
        
        // Validate phone
        const phone = document.getElementById('phone');
        if (phone && !this.rules.phone.test(phone.value)) {
            this.displayError(phone, this.messages.phone);
            isValid = false;
        }
        
        // Validate ZIP
        const zip = document.getElementById('zip');
        if (zip && !this.rules.zip.test(zip.value)) {
            this.displayError(zip, this.messages.zip);
            isValid = false;
        }
        
        // Validate card number
        const cardNumber = document.getElementById('card-number');
        if (cardNumber) {
            const cardValue = cardNumber.value.replace(/\s/g, '');
            if (!this.rules.cardNumber.test(cardValue)) {
                this.displayError(cardNumber, this.messages.cardNumber);
                isValid = false;
            }
        }
        
        // Validate CVV
        const cvv = document.getElementById('cvv');
        if (cvv && !this.rules.cvv.test(cvv.value)) {
            this.displayError(cvv, this.messages.cvv);
            isValid = false;
        }
        
        // Validate expiry
        const expiry = document.getElementById('expiry');
        if (expiry && !this.rules.expiry.test(expiry.value)) {
            this.displayError(expiry, this.messages.expiry);
            isValid = false;
        }
        
        return isValid;
    },
    
    // Validate contact form
    validateContact: function() {
        let isValid = true;
        
        const requiredFields = ['contact-name', 'contact-email', 'contact-subject', 'contact-message'];
        
        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field && !field.value.trim()) {
                this.displayError(field, this.messages.required);
                isValid = false;
            }
        });
        
        const email = document.getElementById('contact-email');
        if (email && !this.rules.email.test(email.value)) {
            this.displayError(email, this.messages.email);
            isValid = false;
        }
        
        return isValid;
    },
    
    // Validate review form
    validateReview: function() {
        let isValid = true;
        
        const requiredFields = ['reviewer-name', 'review-text'];
        
        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field && !field.value.trim()) {
                this.displayError(field, this.messages.required);
                isValid = false;
            }
        });
        
        return isValid;
    },
    
    // Format input as user types
    formatInput: function(input, format) {
        let value = input.value.replace(/\D/g, '');
        
        switch(format) {
            case 'phone':
                if (value.length > 0) {
                    if (value.length <= 3) {
                        value = value;
                    } else if (value.length <= 6) {
                        value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
                    } else {
                        value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
                    }
                }
                break;
                
            case 'card':
                const groups = value.match(/.{1,4}/g);
                if (groups) {
                    value = groups.join(' ');
                }
                break;
                
            case 'expiry':
                if (value.length > 0) {
                    if (value.length >= 2) {
                        value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
                    }
                }
                break;
                
            case 'zip':
                if (value.length > 5) {
                    value = `${value.slice(0, 5)}-${value.slice(5, 9)}`;
                }
                break;
        }
        
        input.value = value;
    }
};

// Setup real-time validation
document.addEventListener('DOMContentLoaded', function() {
    // Checkout form validation
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (Validation.validateCheckout()) {
                // Form is valid, proceed with checkout
                // Call handleCheckoutSubmit from script.js
                if (typeof handleCheckoutSubmit === 'function') {
                    handleCheckoutSubmit(e);
                } else {
                    // Fallback: manually handle checkout
                    const cart = JSON.parse(localStorage.getItem('cart')) || [];
                    if (cart.length === 0) {
                        alert('Your cart is empty!');
                        return;
                    }
                    
                    // Generate order number
                    const orderNumber = 'ORD-' + Date.now();
                    
                    // Calculate totals
                    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                    const tax = subtotal * 0.1;
                    const shipping = 9.99;
                    const total = subtotal + tax + shipping;
                    
                    // Store order details
                    localStorage.setItem('lastOrder', JSON.stringify({
                        orderNumber: orderNumber,
                        items: cart,
                        subtotal: subtotal,
                        tax: tax,
                        shipping: shipping,
                        total: total,
                        date: new Date().toISOString()
                    }));
                    
                    // Clear cart
                    localStorage.removeItem('cart');
                    
                    // Update cart count
                    const cartCount = document.getElementById('cart-count');
                    if (cartCount) cartCount.textContent = '0';
                    
                    // Redirect to confirmation
                    window.location.href = 'order-confirmation.html';
                }
            }
        });
        
        // Real-time validation
        const checkoutFields = checkoutForm.querySelectorAll('input');
        checkoutFields.forEach(field => {
            field.addEventListener('blur', function() {
                Validation.validateField(this, { required: true });
            });
            
            // Format inputs
            if (this.id === 'phone') {
                this.addEventListener('input', function() {
                    Validation.formatInput(this, 'phone');
                });
            }
            if (this.id === 'card-number') {
                this.addEventListener('input', function() {
                    Validation.formatInput(this, 'card');
                });
            }
            if (this.id === 'expiry') {
                this.addEventListener('input', function() {
                    Validation.formatInput(this, 'expiry');
                });
            }
            if (this.id === 'zip') {
                this.addEventListener('input', function() {
                    Validation.formatInput(this, 'zip');
                });
            }
        });
    }
    
    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (Validation.validateContact()) {
                alert('Thank you for your message! We will get back to you soon.');
                this.reset();
            }
        });
    }
    
    // Review form validation
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (Validation.validateReview()) {
                alert('Thank you for your review!');
                this.reset();
            }
        });
    }
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Validation;
}
