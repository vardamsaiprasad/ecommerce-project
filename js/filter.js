// Filter functionality for E-Commerce Website

const FilterManager = {
    // Filter state
    filters: {
        categories: [],
        priceRange: 500,
        sortBy: 'name'
    },
    
    // Initialize filters
    init: function() {
        this.loadFilterSettings();
        this.setupEventListeners();
    },
    
    // Load saved filter settings
    loadFilterSettings: function() {
        const savedFilters = localStorage.getItem('filterSettings');
        if (savedFilters) {
            this.filters = JSON.parse(savedFilters);
            this.applySavedFilters();
        }
    },
    
    // Save filter settings
    saveFilterSettings: function() {
        localStorage.setItem('filterSettings', JSON.stringify(this.filters));
    },
    
    // Setup event listeners
    setupEventListeners: function() {
        // Category checkboxes
        const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
        categoryCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => this.handleCategoryChange());
        });
        
        // Price range slider
        const priceRange = document.getElementById('price-range');
        if (priceRange) {
            priceRange.addEventListener('input', () => this.handlePriceChange());
        }
        
        // Sort dropdown
        const sortSelect = document.getElementById('sort-by');
        if (sortSelect) {
            sortSelect.addEventListener('change', () => this.handleSortChange());
        }
        
        // Apply filters button
        const applyFiltersBtn = document.getElementById('apply-filters');
        if (applyFiltersBtn) {
            applyFiltersBtn.addEventListener('click', () => this.applyFilters());
        }
        
        // Clear filters button
        const clearFiltersBtn = document.getElementById('clear-filters');
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => this.clearFilters());
        }
    },
    
    // Handle category checkbox change
    handleCategoryChange: function() {
        const checkboxes = document.querySelectorAll('input[name="category"]:checked');
        this.filters.categories = Array.from(checkboxes).map(cb => cb.value);
    },
    
    // Handle price range change
    handlePriceChange: function() {
        const priceRange = document.getElementById('price-range');
        if (priceRange) {
            this.filters.priceRange = parseInt(priceRange.value);
            this.updatePriceDisplay();
        }
    },
    
    // Handle sort change
    handleSortChange: function() {
        const sortSelect = document.getElementById('sort-by');
        if (sortSelect) {
            this.filters.sortBy = sortSelect.value;
        }
    },
    
    // Update price display
    updatePriceDisplay: function() {
        const priceValue = document.getElementById('price-value');
        if (priceValue) {
            priceValue.textContent = '$' + this.filters.priceRange;
        }
    },
    
    // Apply saved filters to UI
    applySavedFilters: function() {
        // Apply category checkboxes
        const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
        categoryCheckboxes.forEach(checkbox => {
            checkbox.checked = this.filters.categories.includes(checkbox.value);
        });
        
        // Apply price range
        const priceRange = document.getElementById('price-range');
        if (priceRange) {
            priceRange.value = this.filters.priceRange;
            this.updatePriceDisplay();
        }
        
        // Apply sort
        const sortSelect = document.getElementById('sort-by');
        if (sortSelect) {
            sortSelect.value = this.filters.sortBy;
        }
    },
    
    // Apply filters to products
    applyFilters: function() {
        this.saveFilterSettings();
        
        // Get all products (from script.js)
        let products = window.products || [];
        
        // Filter by category
        if (this.filters.categories.length > 0) {
            products = products.filter(p => this.filters.categories.includes(p.category));
        }
        
        // Filter by price
        products = products.filter(p => p.price <= this.filters.priceRange);
        
        // Sort products
        switch(this.filters.sortBy) {
            case 'price-low':
                products.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                products.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                products.sort((a, b) => b.rating - a.rating);
                break;
            default:
                products.sort((a, b) => a.name.localeCompare(b.name));
        }
        
        // Update products display
        this.displayProducts(products);
        
        // Update results count
        this.updateResultsCount(products.length);
    },
    
    // Display filtered products
    displayProducts: function(products) {
        const container = document.getElementById('products-grid') || 
                          document.getElementById('category-products') ||
                          document.getElementById('search-results');
        
        if (!container) return;
        
        if (products.length === 0) {
            container.innerHTML = '<p class="no-results">No products match your filters.</p>';
            return;
        }
        
        container.innerHTML = products.map(product => this.createProductCard(product)).join('');
    },
    
    // Create product card HTML
    createProductCard: function(product) {
        const ratingStars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
        
        return `
            <div class="product-card">
                <a href="product-view.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='images/product-placeholder.jpg'">
                </a>
                <div class="product-info">
                    <h3><a href="product-view.html?id=${product.id}">${product.name}</a></h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <p class="product-rating">${ratingStars}</p>
                    <button class="btn" onclick="CartManager.addItem(${JSON.stringify(product).replace(/"/g, '"')})">Add to Cart</button>
                </div>
            </div>
        `;
    },
    
    // Update results count
    updateResultsCount: function(count) {
        const countElement = document.getElementById('search-results-count') ||
                            document.getElementById('results-count');
        if (countElement) {
            countElement.textContent = `Showing ${count} products`;
        }
    },
    
    // Clear all filters
    clearFilters: function() {
        this.filters = {
            categories: [],
            priceRange: 500,
            sortBy: 'name'
        };
        
        // Reset UI
        const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
        categoryCheckboxes.forEach(checkbox => checkbox.checked = false);
        
        const priceRange = document.getElementById('price-range');
        if (priceRange) priceRange.value = 500;
        
        const sortSelect = document.getElementById('sort-by');
        if (sortSelect) sortSelect.value = 'name';
        
        this.updatePriceDisplay();
        this.applyFilters();
    },
    
    // Quick filter by single category
    filterByCategory: function(category) {
        this.filters.categories = [category];
        
        // Update UI
        const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
        categoryCheckboxes.forEach(checkbox => {
            checkbox.checked = checkbox.value === category;
        });
        
        this.applyFilters();
    },
    
    // Quick filter by price range
    filterByPriceRange: function(minPrice, maxPrice) {
        this.filters.priceRange = maxPrice;
        
        const priceRange = document.getElementById('price-range');
        if (priceRange) {
            priceRange.value = maxPrice;
            this.updatePriceDisplay();
        }
        
        this.applyFilters();
    },
    
    // Search products
    searchProducts: function(query) {
        let products = window.products || [];
        
        if (!query) return products;
        
        const lowerQuery = query.toLowerCase();
        
        return products.filter(p => 
            p.name.toLowerCase().includes(lowerQuery) ||
            p.description.toLowerCase().includes(lowerQuery) ||
            p.category.toLowerCase().includes(lowerQuery)
        );
    }
};

// Initialize filter manager
document.addEventListener('DOMContentLoaded', function() {
    FilterManager.init();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FilterManager;
}
