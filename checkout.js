// checkout.js

// DOM Elements
const orderItemsContainer = document.getElementById("orderItemsContainer");
const subtotalElement = document.getElementById("subtotal");
const shippingElement = document.getElementById("shipping");
const taxElement = document.getElementById("tax");
const totalElement = document.getElementById("total");
const checkoutForm = document.getElementById("checkoutForm");

// Load order summary on page load
document.addEventListener("DOMContentLoaded", function() {
    loadOrderSummary();
    updateCartCount();
});

// Load order summary
function loadOrderSummary() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    if (cart.length === 0) {
        window.location.href = "cart.html";
        return;
    }
    
    orderItemsContainer.innerHTML = "";
    
    cart.forEach(item => {
        orderItemsContainer.innerHTML += `
            <div class="order-item">
                <div>
                    <span>${item.title}</span>
                    <small class="text-muted d-block">Qty: ${item.quantity}</small>
                </div>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });
    
    updateSummary();
}

// Update order summary
function updateSummary() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    
    const shipping = subtotal > 0 ? 5.00 : 0;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    shippingElement.textContent = `$${shipping.toFixed(2)}`;
    taxElement.textContent = `$${tax.toFixed(2)}`;
    totalElement.textContent = `$${total.toFixed(2)}`;
}

// Update cart count in navigation
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cartCount").innerText = cart.length;
}

// Handle form submission
checkoutForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    // In a real application, you would process the payment here
    // For this demo, we'll just show a success message and clear the cart
    
    Swal.fire({
        title: 'Processing your order...',
        text: 'Please wait while we process your payment',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading()
        }
    });
    
    // Simulate payment processing
    setTimeout(() => {
        Swal.fire({
            icon: 'success',
            title: 'Order Placed Successfully!',
            text: 'Thank you for your purchase. You will receive a confirmation email shortly.',
            confirmButtonText: 'Continue Shopping'
        }).then((result) => {
            if (result.isConfirmed) {
                // Clear the cart
                localStorage.removeItem("cart");
                // Redirect to home page
                window.location.href = "index.html";
            }
        });
    }, 2000);
});