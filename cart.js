// cart.js

// DOM Elements
const cartItemsContainer = document.getElementById("cartItemsContainer");
const subtotalElement = document.getElementById("subtotal");
const shippingElement = document.getElementById("shipping");
const taxElement = document.getElementById("tax");
const totalElement = document.getElementById("total");

// Load cart on page load
document.addEventListener("DOMContentLoaded", function () {
    loadCart();
    updateCartCount();
});

// Load cart items
function loadCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Browse our products and add items to your cart</p>
                <a href="index.html" class="btn btn-sunset mt-3">Start Shopping</a>
            </div>
        `;
        updateSummary(0);
        return;
    }

    cartItemsContainer.innerHTML = "";

    cart.forEach(item => {
        cartItemsContainer.innerHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                    </div>
                    <div class="col-md-4">
                        <h5>${item.title}</h5>
                        <p class="text-muted mb-0">${item.category}</p>
                    </div>
                    <div class="col-md-2">
                        <span class="fw-bold">$${item.price}</span>
                    </div>
                    <div class="col-md-2">
                        <div class="quantity-control">
                           <div class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</div>
                                <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                            <div class="quantity-btn" onclick="increaseQuantity(${item.id})">+</div>
                        </div>
                    </div>
                    <div class="col-md-2 text-end">
                        <span class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</span>
                        <button class="btn btn-link text-danger" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    updateSummary();
}

// Update cart summary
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

// Increase quantity
function increaseQuantity(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity += 1;
        localStorage.setItem("cart", JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

// Decrease quantity
function decreaseQuantity(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find(item => item.id === id);

    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            // Remove item if quantity becomes 0
            cart = cart.filter(item => item.id !== id);
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

// Update quantity via input
function updateQuantity(id, quantity) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find(item => item.id === id);

    if (item) {
        if (quantity > 0) {
            item.quantity = parseInt(quantity);
        } else {
            // Remove item if quantity is 0 or negative
            cart = cart.filter(item => item.id !== id);
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

// Remove item from cart
function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();

    Swal.fire({
        icon: "success",
        title: "Item Removed",
        showConfirmButton: false,
        timer: 1200
    });
}

// Proceed to checkout
function proceedToCheckout() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        Swal.fire({
            icon: "warning",
            title: "Your cart is empty",
            text: "Please add items to your cart before proceeding to checkout"
        });
        return;
    }

    window.location.href = "checkout.html";
}