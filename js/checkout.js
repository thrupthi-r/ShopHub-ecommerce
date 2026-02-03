// ===========================
// DISPLAY ORDER SUMMARY
// ===========================
function displayOrderSummary() {
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    const container = document.getElementById('orderSummary');
    container.innerHTML = cart.map(item => `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <div class="d-flex align-items-center">
                <img src="${item.image}" style="width: 50px; height: 50px; object-fit: cover;" class="me-2 rounded">
                <div>
                    <small class="d-block">${item.name}</small>
                    <small class="text-muted">Qty: ${item.quantity}</small>
                </div>
            </div>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    updateCheckoutSummary();
}

// ===========================
// UPDATE CHECKOUT SUMMARY
// ===========================
function updateCheckoutSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal >= 50 ? 0 : 10;
    const total = subtotal + shipping;

    document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

// ===========================
// PLACE ORDER
// ===========================
function placeOrder(event) {
    event.preventDefault();

    // Validate form
    const form = document.getElementById('checkoutForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Get form data
    const orderData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zip: document.getElementById('zip').value,
        notes: document.getElementById('notes').value,
        items: cart,
        orderDate: new Date().toISOString(),
        orderNumber: 'ORD' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };

    // Save order to localStorage
    localStorage.setItem('lastOrder', JSON.stringify(orderData));

    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));

    // Redirect to confirmation page
    window.location.href = 'order-confirmation.html';
}

// ===========================
// INITIALIZE
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    displayOrderSummary();
});
