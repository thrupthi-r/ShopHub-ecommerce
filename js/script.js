// ===========================
// PRODUCT DATA (Mock Database)
// ===========================
const products = [
    { 
        id: 1, 
        name: "Wireless Headphones", 
        category: "electronics", 
        price: 79.99, 
        image: "images/products/headphones.jpg",
        rating: 4.5, 
        description: "High-quality wireless headphones with noise cancellation and 20-hour battery life" 
    },
    { 
        id: 2, 
        name: "Smart Watch", 
        category: "electronics", 
        price: 199.99, 
        image: "images/products/smartwatch.jpg",
        rating: 4.0, 
        description: "Feature-packed smartwatch with fitness tracking and heart rate monitor" 
    },
    { 
        id: 3, 
        name: "Running Shoes", 
        category: "fashion", 
        price: 89.99, 
        image: "images/products/shoes.jpg",
        rating: 4.8, 
        description: "Comfortable running shoes perfect for daily workouts and marathons" 
    },
    { 
        id: 4, 
        name: "Laptop Backpack", 
        category: "fashion", 
        price: 49.99, 
        image: "images/products/backpack.jpg",
        rating: 4.3, 
        description: "Durable backpack with laptop compartment and multiple pockets" 
    },
    { 
        id: 5, 
        name: "Coffee Maker", 
        category: "home", 
        price: 129.99, 
        image: "images/products/coffee-maker.jpg",
        rating: 4.6, 
        description: "Programmable coffee maker with timer and auto-shutoff feature" 
    },
    { 
        id: 6, 
        name: "LED Desk Lamp", 
        category: "home", 
        price: 34.99, 
        image: "images/products/desk-lamp.jpg",
        rating: 4.2, 
        description: "Adjustable LED desk lamp with USB charging port" 
    },
    { 
        id: 7, 
        name: "Programming Book", 
        category: "books", 
        price: 45.99, 
        image: "images/products/book.jpg",
        rating: 4.7, 
        description: "Comprehensive guide to modern web development and programming" 
    },
    { 
        id: 8, 
        name: "Yoga Mat", 
        category: "fashion", 
        price: 29.99, 
        image: "images/products/yoga-mat.jpg",
        rating: 4.4, 
        description: "Non-slip yoga mat suitable for all types of exercises" 
    }
];

console.log('✅ script.js loaded - Products:', products.length);

// ===========================
// CART MANAGEMENT
// ===========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update Cart Count Badge
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if (badge) {
        badge.textContent = cartCount;
    }
}

// Add Product to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// ===========================
// DISPLAY PRODUCTS ON HOME PAGE
// ===========================
function displayLatestProducts() {
    const container = document.getElementById('latestProducts');
    if (!container) return;

    container.innerHTML = products.slice(0, 8).map(product => `
        <div class="col-lg-3 col-md-4 col-sm-6">
            <div class="card product-card">
                <img src="${product.image}" class="card-img-top" alt="${product.name}" onerror="this.src='https://placehold.co/300x200/e0e0e0/666?text=No+Image'">
                <div class="card-body">
                    <h6 class="card-title">${product.name}</h6>
                    <div class="stars mb-2">
                        ${generateStars(product.rating)}
                    </div>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-primary btn-sm w-100" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===========================
// GENERATE STAR RATINGS
// ===========================
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// ===========================
// SCROLL TO TOP FUNCTIONALITY
// ===========================
window.onscroll = function() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (scrollBtn) {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===========================
// SEARCH FUNCTIONALITY
// ===========================
function searchProducts(event) {
    event.preventDefault();
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    if (query) {
        window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    }
}

// ===========================
// INITIALIZE ON PAGE LOAD
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    displayLatestProducts();
});
