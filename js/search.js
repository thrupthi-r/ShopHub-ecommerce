// ===========================
// DISPLAY SEARCH RESULTS
// ===========================
function displaySearchResults() {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    
    if (!query) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('searchQuery').textContent = query;

    // Filter products based on search query
    const results = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );

    const container = document.getElementById('searchResults');

    if (results.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-4x text-muted mb-3"></i>
                <h4>No products found</h4>
                <p class="text-muted">Try searching with different keywords</p>
                <a href="products.html" class="btn btn-primary">Browse All Products</a>
            </div>
        `;
        return;
    }

    container.innerHTML = results.map(product => `
        <div class="col-lg-3 col-md-4 col-sm-6">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h6 class="card-title">${product.name}</h6>
                    <div class="stars mb-2">
                        ${generateStars(product.rating)}
                    </div>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <div class="d-flex gap-2">
                        <a href="product-view.html?id=${product.id}" class="btn btn-outline-primary btn-sm flex-grow-1">View</a>
                        <button class="btn btn-primary btn-sm flex-grow-1" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Add
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ===========================
// INITIALIZE
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    displaySearchResults();
});
