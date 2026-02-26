// Main JavaScript for E-Commerce Website

// Sample product data - 14 products with real images from free image service
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        category: "electronics",
        rating: 4.5,
        ratingCount: 120,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        description: "High-quality wireless headphones with noise cancellation."
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        category: "electronics",
        rating: 4.8,
        ratingCount: 85,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
        description: "Feature-rich smart watch with health monitoring."
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 79.99,
        category: "sports",
        rating: 4.3,
        ratingCount: 200,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        description: "Comfortable running shoes for everyday use."
    },
    {
        id: 4,
        name: "Cotton T-Shirt",
        price: 24.99,
        category: "clothing",
        rating: 4.2,
        ratingCount: 150,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
        description: "Soft and comfortable cotton t-shirt."
    },
    {
        id: 5,
        name: "Coffee Maker",
        price: 89.99,
        category: "home",
        rating: 4.6,
        ratingCount: 95,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop",
        description: "Automatic coffee maker with timer."
    },
    {
        id: 6,
        name: "Laptop",
        price: 899.99,
        category: "electronics",
        rating: 4.7,
        ratingCount: 150,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
        description: "Powerful laptop for work and gaming."
    },
    {
        id: 7,
        name: "Yoga Mat",
        price: 29.99,
        category: "sports",
        rating: 4.7,
        ratingCount: 180,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop",
        description: "Non-slip yoga mat with carrying strap."
    },
    {
        id: 8,
        name: "Denim Jacket",
        price: 69.99,
        category: "clothing",
        rating: 4.5,
        ratingCount: 110,
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=300&fit=crop",
        description: "Classic denim jacket for all seasons."
    },
    {
        id: 9,
        name: "Gaming Mouse",
        price: 49.99,
        category: "electronics",
        rating: 4.4,
        ratingCount: 75,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
        description: "High-precision gaming mouse with RGB lighting."
    },
    {
        id: 10,
        name: "Bluetooth Speaker",
        price: 59.99,
        category: "electronics",
        rating: 4.6,
        ratingCount: 90,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",
        description: "Portable Bluetooth speaker with premium sound."
    },
    {
        id: 11,
        name: "Fitness Tracker",
        price: 79.99,
        category: "electronics",
        rating: 4.3,
        ratingCount: 65,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=300&fit=crop",
        description: "Track your fitness goals with this smart band."
    },
    {
        id: 12,
        name: "Backpack",
        price: 39.99,
        category: "clothing",
        rating: 4.5,
        ratingCount: 130,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
        description: "Durable backpack perfect for work or travel."
    },
    {
        id: 13,
        name: "Tennis Racket",
        price: 129.99,
        category: "sports",
        rating: 4.8,
        ratingCount: 45,
        image: "https://images.unsplash.com/photo-1617083934551-ac1f1b6a50ea?w=400&h=300&fit=crop",
        description: "Professional tennis racket for competitive play."
    },
    {
        id: 14,
        name: "Desk Lamp",
        price: 34.99,
        category: "home",
        rating: 4.2,
        ratingCount: 85,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
        description: "LED desk lamp with adjustable brightness."
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    initScrollToTop();
    initMobileMenu();
    initSlider();
    initOrderConfirmation();
});

function initializeApp() {
    updateCartCount();
    loadFeaturedProducts();
    setupEventListeners();
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'products.html') {
        loadAllProducts();
    } else if (currentPage === 'category.html') {
        loadCategoryProducts();
    } else if (currentPage === 'product-view.html') {
        loadProductDetails();
    } else if (currentPage === 'cart.html') {
        loadCart();
    } else if (currentPage === 'checkout.html') {
        loadCheckoutSummary();
    } else if (currentPage === 'search.html') {
        const urlParams = new URLSearchParams(window.location.search);
        const query = urlParams.get('q');
        
        if (query) {
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.value = query;
            }
            handleSearch();
        }
    }
}

function setupEventListeners() {
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearchSubmit);
    }
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleLiveSearch);
    }
    
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
    
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
    
    const applyFiltersBtn = document.getElementById('apply-filters');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }
    
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.addEventListener('input', updatePriceDisplay);
    }
}

function handleLiveSearch() {
    const searchInput = document.getElementById('search-input');
    const resultsContainer = document.getElementById('search-results');
    const resultsCount = document.getElementById('search-results-count');
    const searchQuery = document.getElementById('search-query');
    
    if (!searchInput || !resultsContainer) return;
    
    const query = searchInput.value.trim().toLowerCase();
    
    if (searchQuery) {
        searchQuery.textContent = query;
    }
    
    if (query === '') {
        resultsContainer.innerHTML = '<p class="no-results">Start typing to search for products...</p>';
        if (resultsCount) {
            resultsCount.textContent = 'Enter a search term to find products';
        }
        return;
    }
    
    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
    
    if (resultsCount) {
        resultsCount.textContent = `Found ${filteredProducts.length} result${filteredProducts.length !== 1 ? 's' : ''} for: "${query}"`;
    }
    
    if (filteredProducts.length === 0) {
        resultsContainer.innerHTML = '<p class="no-results">No products found. Try a different search term.</p>';
    } else {
        resultsContainer.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
}

function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    const featured = products.slice(0, 4);
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

function loadAllProducts() {
    const container = document.getElementById('products-grid');
    if (!container) return;
    
    container.innerHTML = products.map(product => createProductCard(product)).join('');
}

function loadCategoryProducts() {
    const container = document.getElementById('category-products');
    if (!container) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('cat');
    
    let filteredProducts = products;
    if (category) {
        filteredProducts = products.filter(p => p.category === category);
        const categoryTitle = document.getElementById('category-title');
        if (categoryTitle) {
            categoryTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1) + ' Products';
        }
    }
    
    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const productName = document.getElementById('product-name');
    const productPrice = document.getElementById('product-price');
    const productDescription = document.getElementById('product-description');
    const productCategory = document.getElementById('product-category');
    const productRating = document.getElementById('product-rating');
    const ratingCount = document.getElementById('rating-count');
    const productImg = document.getElementById('product-img');
    
    if (productName) productName.textContent = product.name;
    if (productPrice) productPrice.textContent = '$' + product.price.toFixed(2);
    if (productDescription) productDescription.textContent = product.description;
    if (productCategory) productCategory.textContent = product.category;
    if (productRating) productRating.textContent = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    if (ratingCount) ratingCount.textContent = `(${product.ratingCount} reviews)`;
    if (productImg) productImg.src = product.image;
    
    const addToCartBtn = document.getElementById('add-to-cart');
    if (addToCartBtn) {
        addToCartBtn.onclick = () => {
            const quantityInput = document.getElementById('quantity');
            const quantity = quantityInput ? parseInt(quantityInput.value) || 1 : 1;
            if (typeof CartManager !== 'undefined') {
                CartManager.addItem(product, quantity);
            } else {
                addToCartWithQuantity(product, quantity);
            }
        };
    }
    
    loadRelatedProducts(product);
}

function changeImage(thumbnail) {
    const mainImage = document.getElementById('product-img');
    if (mainImage) {
        mainImage.src = thumbnail.src;
    }
    
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    thumbnail.classList.add('active');
}

function loadRelatedProducts(currentProduct) {
    const container = document.getElementById('related-products');
    if (!container) return;
    
    const relatedProducts = products
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 4);
    
    if (relatedProducts.length === 0) {
        const randomProducts = products
            .filter(p => p.id !== currentProduct.id)
            .slice(0, 4);
        container.innerHTML = randomProducts.map(product => createProductCard(product)).join('');
    } else {
        container.innerHTML = relatedProducts.map(product => createProductCard(product)).join('');
    }
}

function createProductCard(product) {
    const productJson = JSON.stringify(product).replace(/"/g, '"').replace(/'/g, '&#39;');
    return `
        <div class="product-card">
            <a href="product-view.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
            </a>
            <div class="product-info">
                <h3><a href="product-view.html?id=${product.id}">${product.name}</a></h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p class="product-rating">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</p>
                <button class="btn" onclick='addToCart(${productJson})'>Add to Cart</button>
            </div>
        </div>
    `;
}

function addToCartWithQuantity(product, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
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
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Product added to cart!');
}

function addToCart(product) {
    if (typeof CartManager !== 'undefined') {
        CartManager.addItem(product, 1);
    } else {
        addToCartWithQuantity(product, 1);
    }
}

function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cart-items');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty.</p>';
        return;
    }
    
    let subtotal = 0;
    cartItemsContainer.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p class="cart-item-price">$${item.price.toFixed(2)} each</p>
                    <div class="cart-item-quantity">
                        <label>Qty:</label>
                        <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                        <button onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                    <p class="cart-item-total">Total: $${itemTotal.toFixed(2)}</p>
                </div>
            </div>
        `;
    }).join('');
    
    const tax = subtotal * 0.1;
    const shipping = subtotal > 0 ? 9.99 : 0;
    const total = subtotal + tax + shipping;
    
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTax = document.getElementById('cart-tax');
    const cartShipping = document.getElementById('cart-shipping');
    const cartTotal = document.getElementById('cart-total');
    
    if (cartSubtotal) cartSubtotal.textContent = '$' + subtotal.toFixed(2);
    if (cartTax) cartTax.textContent = '$' + tax.toFixed(2);
    if (cartShipping) cartShipping.textContent = '$' + shipping.toFixed(2);
    if (cartTotal) cartTotal.textContent = '$' + total.toFixed(2);
}

function updateQuantity(productId, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity = parseInt(quantity);
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

function loadCheckoutSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const checkoutItems = document.getElementById('checkout-items');
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    let subtotal = 0;
    if (checkoutItems) {
        checkoutItems.innerHTML = cart.map(item => {
            subtotal += item.price * item.quantity;
            return `
                <div class="checkout-item">
                    <span>${item.name} x ${item.quantity}</span>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `;
        }).join('');
    }
    
    const tax = subtotal * 0.1;
    const shipping = 9.99;
    const total = subtotal + tax + shipping;
    
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutTax = document.getElementById('checkout-tax');
    const checkoutShipping = document.getElementById('checkout-shipping');
    const checkoutTotal = document.getElementById('checkout-total');
    
    if (checkoutSubtotal) checkoutSubtotal.textContent = '$' + subtotal.toFixed(2);
    if (checkoutTax) checkoutTax.textContent = '$' + tax.toFixed(2);
    if (checkoutShipping) checkoutShipping.textContent = '$' + shipping.toFixed(2);
    if (checkoutTotal) checkoutTotal.textContent = '$' + total.toFixed(2);
}

function handleSearchSubmit(e) {
    e.preventDefault();
    const searchInput = document.getElementById('search-input');
    if (searchInput && searchInput.value.trim()) {
        window.location.href = 'search.html?q=' + encodeURIComponent(searchInput.value.trim());
    }
}

function handleSearch() {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    
    if (!query) return;
    
    const searchQueryEl = document.getElementById('search-query');
    if (searchQueryEl) {
        searchQueryEl.textContent = query;
    }
    
    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
    );
    
    const resultsContainer = document.getElementById('search-results');
    const resultsCount = document.getElementById('search-results-count');
    
    if (resultsCount) {
        resultsCount.textContent = `Found ${filteredProducts.length} results for: "${query}"`;
    }
    
    if (resultsContainer) {
        if (filteredProducts.length === 0) {
            resultsContainer.innerHTML = '<p class="no-results">No products found. Try a different search term.</p>';
        } else {
            resultsContainer.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
        }
    }
}

function applyFilters() {
    const checkboxes = document.querySelectorAll('input[name="category"]:checked');
    const categories = Array.from(checkboxes).map(cb => cb.value);
    const priceRangeEl = document.getElementById('price-range');
    const sortByEl = document.getElementById('sort-by');
    
    const priceRange = priceRangeEl ? priceRangeEl.value : 1000;
    const sortBy = sortByEl ? sortByEl.value : 'name-asc';
    
    let filtered = [...products];
    
    if (categories.length > 0) {
        filtered = filtered.filter(p => categories.includes(p.category));
    }
    
    filtered = filtered.filter(p => p.price <= parseInt(priceRange));
    
    switch(sortBy) {
        case 'name-asc':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filtered.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    const container = document.getElementById('products-grid') || document.getElementById('category-products');
    if (container) {
        container.innerHTML = filtered.map(product => createProductCard(product)).join('');
    }
}

function updatePriceDisplay() {
    const priceValue = document.getElementById('price-value');
    const priceRange = document.getElementById('price-range');
    if (priceValue && priceRange) {
        priceValue.textContent = '$' + priceRange.value;
    }
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const orderNumber = 'ORD-' + Date.now();
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const shipping = 9.99;
    const total = subtotal + tax + shipping;
    
    localStorage.setItem('lastOrder', JSON.stringify({
        orderNumber: orderNumber,
        items: cart,
        subtotal: subtotal,
        tax: tax,
        shipping: shipping,
        total: total,
        date: new Date().toISOString()
    }));
    
    localStorage.removeItem('cart');
    updateCartCount();
    
    window.location.href = 'order-confirmation.html';
}

function initOrderConfirmation() {
    if (!window.location.pathname.includes('order-confirmation.html')) {
        return;
    }
    
    const existingOrder = localStorage.getItem('lastOrder');
    if (!existingOrder) {
        window.location.href = 'index.html';
        return;
    }
    
    const order = JSON.parse(existingOrder);
    if (order) {
        const orderNumberEl = document.getElementById('order-number');
        if (orderNumberEl) {
            orderNumberEl.textContent = order.orderNumber;
        }
        
        const orderStatusEl = document.getElementById('order-status');
        if (orderStatusEl) {
            orderStatusEl.textContent = 'Processing';
        }
        
        const confirmationItemsEl = document.getElementById('confirmation-items');
        if (confirmationItemsEl) {
            confirmationItemsEl.innerHTML = order.items.map(item => `
                <p>${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</p>
            `).join('');
        }
        
        const subtotalEl = document.getElementById('confirmation-subtotal');
        if (subtotalEl) subtotalEl.textContent = '$' + order.subtotal.toFixed(2);
        
        const taxEl = document.getElementById('confirmation-tax');
        if (taxEl) taxEl.textContent = '$' + order.tax.toFixed(2);
        
        const shippingEl = document.getElementById('confirmation-shipping');
        if (shippingEl) shippingEl.textContent = '$' + order.shipping.toFixed(2);
        
        const totalEl = document.getElementById('confirmation-total');
        if (totalEl) totalEl.textContent = '$' + order.total.toFixed(2);
    }
}

function initScrollToTop() {
    const scrollBtn = document.getElementById('scroll-to-top');
    if (!scrollBtn) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
    
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

function initSlider() {
    const slider = document.getElementById('slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (!slider || slides.length === 0) return;
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;
    
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % totalSlides;
        slides[currentSlide].classList.add('active');
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    function prevSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        slides[currentSlide].classList.add('active');
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoSlide() {
        clearInterval(slideInterval);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);
    
    startAutoSlide();
}
