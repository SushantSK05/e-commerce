// app.js - Main script for home page

let allProducts = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    updateCartCount();
    setupSearch();
});

async function fetchProducts() {
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const productsGrid = document.getElementById('products');

    loading.classList.remove('hidden');
    error.classList.add('hidden');

    try {
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) throw new Error('Failed to fetch products');

        const data = await response.json();
        allProducts = data.products;

        displayProducts(allProducts);
        loading.classList.add('hidden');
    } catch (err) {
        console.error('Error fetching products:', err);
        loading.classList.add('hidden');
        error.classList.remove('hidden');
    }
}

function displayProducts(products) {
    const productsGrid = document.getElementById('products');
    productsGrid.innerHTML = '';

    if (products.length === 0) {
        productsGrid.innerHTML = '<p class="no-results">No products found.</p>';
        return;
    }

    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => window.location.href = `product.html?id=${product.id}`;

    const discount = product.discountPercentage ? `<span class="product-discount">${product.discountPercentage}% off</span>` : '';

    card.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}" class="product-image">
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-price">$${product.price}${discount}</p>
        </div>
    `;

    return card;
}

function setupSearch() {
    const searchInput = document.getElementById('search');
    const searchBtn = document.getElementById('search-btn');

    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        const filteredProducts = allProducts.filter(product =>
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
        displayProducts(filteredProducts);
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('input', performSearch);
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Utility function to add to cart (used by product.js)
function addToCart(product, quantity = 1) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Product added to cart!');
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