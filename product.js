// product.js - Script for product details page

let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        fetchProduct(productId);
    } else {
        showError('Product ID not found');
    }

    updateCartCount();
});

async function fetchProduct(id) {
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const productDetails = document.getElementById('product-details');

    loading.classList.remove('hidden');
    error.classList.add('hidden');

    try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) throw new Error('Failed to fetch product');

        const product = await response.json();

        displayProduct(product);
        loading.classList.add('hidden');
    } catch (err) {
        console.error('Error fetching product:', err);
        loading.classList.add('hidden');
        error.classList.remove('hidden');
    }
}

function displayProduct(product) {
    const productDetails = document.getElementById('product-details');

    const discount = product.discountPercentage ? `<span class="product-discount">${product.discountPercentage}% off</span>` : '';

    productDetails.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}" class="product-image-large">
        <div class="product-info-large">
            <h2>${product.title}</h2>
            <p class="product-description">${product.description}</p>
            <div class="product-meta">
                <div class="meta-item">
                    <span class="meta-label">Price</span>
                    <span class="meta-value">$${product.price}${discount}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Rating</span>
                    <span class="meta-value">${product.rating} ⭐</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Stock</span>
                    <span class="meta-value">${product.stock} available</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Category</span>
                    <span class="meta-value">${product.category}</span>
                </div>
            </div>
            <button class="add-to-cart-btn" id="add-to-cart-btn">Add to Cart</button>
        </div>
    `;

    // Attach event listener after creating the button
    document.getElementById('add-to-cart-btn').addEventListener('click', () => addToCart(product));
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Product added to cart!');
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

function showError(message) {
    const error = document.getElementById('error');
    error.textContent = message;
    error.classList.remove('hidden');
}