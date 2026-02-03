// ===========================
// PRODUCTS PAGE JAVASCRIPT
// ===========================

console.log('✅ products.js loaded');

// ===========================
// DISPLAY ALL PRODUCTS
// ===========================
function displayProducts(productsToShow = products) {
    console.log('📦 Displaying products:', productsToShow.length);
    
    const container = document.getElementById('productsGrid');
    const countElement = document.getElementById('productCount');
    
    if (!container) {
        console.error('❌ Error: productsGrid container not found!');
        return;
    }

    if (countElement) {
        countElement.textContent = `Showing ${productsToShow.length} product${productsToShow.length !== 1 ? 's' : ''}`;
    }

    if (productsToShow.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-box-open fa-4x text-muted mb-3"></i>
                <h4>No products found</h4>
                <p class="text-muted">Try adjusting your filters</p>
                <button class="btn btn-primary" onclick="resetFilters()">
                    <i class="fas fa-redo"></i> Reset Filters
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = productsToShow.map(product => `
        <div class="col-lg-4 col-md-6">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}" onerror="this.src='https://placehold.co/300x200/e0e0e0/666?text=No+Image'">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title">${product.name}</h6>
                    <div class="stars mb-2">
                        ${generateStars(product.rating)}
                        <small class="text-muted ms-1">(${product.rating})</small>
                    </div>
                    <p class="text-muted small flex-grow-1">${product.description.substring(0, 60)}...</p>
                    <p class="product-price mb-3">$${product.price.toFixed(2)}</p>
                    <div class="d-flex gap-2">
                        <a href="product-view.html?id=${product.id}" class="btn btn-outline-primary btn-sm flex-grow-1">
                            <i class="fas fa-eye"></i> View
                        </a>
                        <button class="btn btn-primary btn-sm flex-grow-1" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Add
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    console.log('✅ Products rendered successfully');
}

// ===========================
// FILTER PRODUCTS
// ===========================
function filterProducts() {
    const selectedCategories = Array.from(
        document.querySelectorAll('.form-check-input:checked')
    ).map(cb => cb.value);
    
    const minPrice = parseFloat(document.getElementById('minPrice').value);
    const maxPrice = parseFloat(document.getElementById('maxPrice').value);

    let filtered = [...products];

    if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);

    displayProducts(filtered);
}

// ===========================
// UPDATE PRICE LABELS
// ===========================
function updatePriceLabels() {
    const minPrice = document.getElementById('minPrice').value;
    const maxPrice = document.getElementById('maxPrice').value;
    
    document.getElementById('minPriceLabel').textContent = minPrice;
    document.getElementById('maxPriceLabel').textContent = maxPrice;
}

// ===========================
// RESET ALL FILTERS
// ===========================
function resetFilters() {
    document.querySelectorAll('.form-check-input').forEach(cb => cb.checked = false);
    document.getElementById('minPrice').value = 0;
    document.getElementById('maxPrice').value = 200;
    updatePriceLabels();
    displayProducts(products);
}

// ===========================
// INITIALIZE ON PAGE LOAD
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Products page initialized');
    console.log('Total products available:', products.length);
    
    if (typeof products === 'undefined') {
        console.error('❌ ERROR: products array not found!');
        document.getElementById('productsGrid').innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-exclamation-triangle fa-4x text-danger mb-3"></i>
                <h4>Error Loading Products</h4>
                <p class="text-muted">Please refresh the page</p>
            </div>
        `;
        return;
    }
    
    displayProducts(products);
    
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        const checkbox = document.querySelector(`input[value="${category}"]`);
        if (checkbox) {
            checkbox.checked = true;
            filterProducts();
        }
    }
});
