let currentProduct = null;
let quantity = 1;

// ===========================
// DISPLAY PRODUCT DETAILS
// ===========================
function displayProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    currentProduct = products.find(p => p.id === productId);
    
    if (!currentProduct) {
        document.getElementById('productDetails').innerHTML = `
            <div class="col-12 text-center">
                <h3>Product not found</h3>
                <a href="products.html" class="btn btn-primary">Back to Products</a>
            </div>
        `;
        return;
    }

    document.getElementById('productDetails').innerHTML = `
        <div class="col-md-6">
            <img src="${currentProduct.image}" class="img-fluid rounded" id="mainImage" alt="${currentProduct.name}">
            <div class="d-flex gap-2 mt-3">
                <img src="${currentProduct.image}" class="thumbnail active" onclick="changeImage('${currentProduct.image}')">
                <img src="${currentProduct.image}" class="thumbnail" onclick="changeImage('${currentProduct.image}')">
                <img src="${currentProduct.image}" class="thumbnail" onclick="changeImage('${currentProduct.image}')">
            </div>
        </div>
        <div class="col-md-6">
            <h2>${currentProduct.name}</h2>
            <div class="stars mb-3">
                ${generateStars(currentProduct.rating)}
                <span class="text-muted ms-2">(${currentProduct.rating} / 5)</span>
            </div>
            <h3 class="text-success mb-3">$${currentProduct.price.toFixed(2)}</h3>
            <p class="mb-4">${currentProduct.description}</p>
            
            <div class="mb-4">
                <label class="form-label fw-bold">Quantity:</label>
                <div class="qty-control">
                    <button class="btn btn-outline-secondary" onclick="changeQuantity(-1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="fw-bold fs-5 mx-3" id="quantityDisplay">1</span>
                    <button class="btn btn-outline-secondary" onclick="changeQuantity(1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>

            <div class="d-flex gap-3">
                <button class="btn btn-primary btn-lg" onclick="addProductToCart()">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
                <button class="btn btn-outline-danger btn-lg">
                    <i class="fas fa-heart"></i> Wishlist
                </button>
            </div>

            <div class="mt-4">
                <h5>Product Details:</h5>
                <ul>
                    <li>Category: <strong>${currentProduct.category}</strong></li>
                    <li>Availability: <strong class="text-success">In Stock</strong></li>
                    <li>Free shipping on orders over $50</li>
                    <li>30-day return policy</li>
                </ul>
            </div>
        </div>
    `;

    displayRelatedProducts();
}

// ===========================
// CHANGE MAIN IMAGE
// ===========================
function changeImage(imageSrc) {
    document.getElementById('mainImage').src = imageSrc;
    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
    event.target.classList.add('active');
}

// ===========================
// CHANGE QUANTITY
// ===========================
function changeQuantity(change) {
    quantity += change;
    if (quantity < 1) quantity = 1;
    document.getElementById('quantityDisplay').textContent = quantity;
}

// ===========================
// ADD PRODUCT TO CART WITH QUANTITY
// ===========================
function addProductToCart() {
    if (!currentProduct) return;

    const existingItem = cart.find(item => item.id === currentProduct.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.image,
            quantity: quantity
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    alert(`${quantity} x ${currentProduct.name} added to cart!`);
    quantity = 1;
    document.getElementById('quantityDisplay').textContent = quantity;
}

// ===========================
// DISPLAY RELATED PRODUCTS
// ===========================
function displayRelatedProducts() {
    if (!currentProduct) return;

    const related = products.filter(p => 
        p.category === currentProduct.category && p.id !== currentProduct.id
    ).slice(0, 4);

    const container = document.getElementById('relatedProducts');
    container.innerHTML = related.map(product => `
        <div class="col-lg-3 col-md-6">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h6 class="card-title">${product.name}</h6>
                    <div class="stars mb-2">
                        ${generateStars(product.rating)}
                    </div>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <a href="product-view.html?id=${product.id}" class="btn btn-primary btn-sm w-100">View Details</a>
                </div>
            </div>
        </div>
    `).join('');
}

// ===========================
// INITIALIZE
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    displayProductDetails();
});
