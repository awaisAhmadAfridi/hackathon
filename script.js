// Initialize AOS
AOS.init({
    duration: 1200,
    once: true
});

// DOM Elements
const productContainer = document.getElementById("productContainer");
const categoryContainer = document.getElementById("categoryContainer");
const preloader = document.getElementById("preloader");
const categoryFilter = document.getElementById("categoryFilter");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

// Global variables
let allProducts = [];

// Load products on page load
document.addEventListener("DOMContentLoaded", function() {
    loadProducts();
    loadCategoriesWithImages();
    updateCartCount();
    
    // Event listeners for filters
    categoryFilter.addEventListener("change", filterProducts);
    priceRange.addEventListener("input", function() {
        priceValue.textContent = `$${this.value}`;
        filterProducts();
    });
});

// Load products from API
async function loadProducts(category = "") {
    preloader.style.display = "flex"; // Show loader

    try {
        const url = category ?
            `https://fakestoreapi.com/products/category/${category}` :
            `https://fakestoreapi.com/products`;

        const response = await fetch(url);
        allProducts = await response.json();
        displayProducts(allProducts);

    } catch (error) {
        productContainer.innerHTML = `<p class="text-danger text-center">Failed to load products.</p>`;
    }

    preloader.style.display = "none"; // Hide loader
}

// Display products in the UI
function displayProducts(products) {
    productContainer.innerHTML = "";

    if (products.length === 0) {
        productContainer.innerHTML = `<p class="text-center w-100">No products found matching your criteria.</p>`;
        return;
    }

    products.forEach(product => {
        productContainer.innerHTML += `
            <div class="col-lg-3 col-md-4 col-sm-6 mb-4" data-aos="fade-up">
                <div class="card product-card h-100">
                    <img src="${product.image}" class="card-img-top product-img" style="height: 230px; object-fit:contain;" alt="product">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title product-title">${product.title.slice(0, 25)}...</h5>
                        
                        <div class="product-rating mb-2 text-warning">
                            ${"★".repeat(Math.round(product.rating.rate))}${"☆".repeat(5 - Math.round(product.rating.rate))}
                            <span class="text-muted">(${product.rating.count})</span>
                        </div>

                        <p class="card-text">${product.description.slice(0, 60)}...</p>

                        <div class="mt-auto d-flex justify-content-between align-items-center">
                            <span class="product-price fw-bold">$${product.price}</span>
                            <button class="btn btn-sm sunset-bg text-white" onclick="addToCart(${product.id})"><i class="fas fa-shopping-cart"></i> Add</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

// Filter products based on category and price
function filterProducts() {
    const selectedCategory = categoryFilter.value;
    const maxPrice = parseInt(priceRange.value);
    
    let filteredProducts = allProducts;
    
    // Filter by category
    if (selectedCategory) {
        filteredProducts = filteredProducts.filter(product => 
            product.category === selectedCategory
        );
    }
    
    // Filter by price
    filteredProducts = filteredProducts.filter(product => 
        product.price <= maxPrice
    );
    
    displayProducts(filteredProducts);
}

// Load categories with images
async function loadCategoriesWithImages() {
    try {
        const categoryRes = await fetch("https://fakestoreapi.com/products/categories");
        const categories = await categoryRes.json();

        for (let category of categories) {
            const productRes = await fetch(`https://fakestoreapi.com/products/category/${category}`);
            const productData = await productRes.json();
            const image = productData[0]?.image || "https://via.placeholder.com/300";

            categoryContainer.innerHTML += `
                <div class="col-md-3 col-sm-6 mb-3">
                    <div class="category-card" 
                        style="background: url('${image}') center/cover; cursor:pointer;"
                        onclick="loadProducts('${category}')">
                        <h4 class="category-title">${category.toUpperCase()}</h4>
                    </div>
                </div>
            `;
        }

    } catch (error) {
        categoryContainer.innerHTML = `<p class="text-danger text-center">Failed to load categories.</p>`;
    }
}

// Cart functionality
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cartCount").innerText = cart.length;
}

async function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let exists = cart.find(item => item.id === id);

    if (exists) {
        exists.quantity += 1;
    } else {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const product = await res.json();
        product.quantity = 1;
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    Toastify({
        text: " Added to Cart!",
        duration: 2000,
        gravity: "top",
        position: "right",
        close: true,
        style: {
            background: "#ff7a00",
            color: "white",
            fontWeight: "bold",
        }
    }).showToast();
}
