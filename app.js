// Product data with realistic Indian Rupees prices
const products = [
    {
        id: 1,
        name: "Apple iPhone 14 Pro Max (256GB)",
        price: 134900,
        originalPrice: 159900,
        type: "sale",
        image: "photo/I phone .jpg",
        category: "electronics",
        description: "Latest iPhone with A16 Bionic chip, 48MP camera, Dynamic Island",
        rating: 4.9,
        discount: 16
    },
    {
        id: 2,
        name: "Premium Wireless Earbuds Pro",
        price: 2499,
        originalPrice: 4999,
        type: "sale",
        image: "photo/earbuds.webp",
        category: "electronics",
        description: "Active noise cancellation, 30hrs battery, premium sound quality",
        rating: 4.7,
        discount: 50
    },
    {
        id: 3,
        name: "Sony WH-1000XM5 Headphones",
        price: 26990,
        originalPrice: 33990,
        type: "sale",
        image: "photo/head phone.webp",
        category: "electronics",
        description: "Industry-leading noise cancellation, 30hr battery, premium comfort",
        rating: 4.8,
        discount: 21
    },
    {
        id: 4,
        name: "Executive Office Chair - Ergonomic",
        price: 299,
        originalPrice: 599,
        type: "rent",
        image: "photo/chair .webp",
        category: "furniture",
        description: "Comfortable ergonomic chair perfect for work from home setup",
        rating: 4.6,
        discount: 50
    },
    {
        id: 5,
        name: "Premium Study Table with Storage",
        price: 399,
        originalPrice: 799,
        type: "rent",
        image: "photo/table.webp",
        category: "furniture",
        description: "Spacious study table with drawers, ideal for students & professionals",
        rating: 4.7,
        discount: 50
    },
    {
        id: 6,
        name: "Luxury Leather Diary & Planner 2024",
        price: 599,
        originalPrice: 999,
        type: "sale",
        image: "photo/Diary.webp",
        category: "stationery",
        description: "Premium leather diary with monthly planner, goal tracker & notes",
        rating: 4.8,
        discount: 40
    },
    {
        id: 7,
        name: "Insulated Steel Water Bottle 1L",
        price: 449,
        originalPrice: 899,
        type: "sale",
        image: "photo/warer bottle.webp",
        category: "lifestyle",
        description: "Keeps hot for 12hrs, cold for 24hrs, leak-proof, BPA-free",
        rating: 4.6,
        discount: 50
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let currentCategory = 'all';

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    updateCartCount();
    updateUserUI();
});

function initializePage() {
    const pageType = window.pageType || 'home';
    let productsToShow = products;
    
    if (pageType === 'rent') {
        productsToShow = products.filter(p => p.type === 'rent');
    } else if (pageType === 'sale') {
        productsToShow = products.filter(p => p.type === 'sale');
    } else if (pageType === 'electronics') {
        productsToShow = products.filter(p => p.category === 'electronics');
    } else if (pageType === 'furniture') {
        productsToShow = products.filter(p => p.category === 'furniture');
    }
    
    displayProducts(productsToShow);
}

function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', openCart);
    }
}

function displayProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        grid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1; padding: 3rem;">No products found</p>';
        return;
    }
    
    productsToShow.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.cursor = 'pointer';
    
    const badgeClass = product.type === 'rent' ? 'badge-rent' : 'badge-sale';
    const badgeText = product.type === 'rent' ? 'FOR RENT' : 'FOR SALE';
    const priceLabel = product.type === 'rent' ? '/day' : '';
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    card.innerHTML = `
        <div class="product-badge ${badgeClass}">${badgeText}</div>
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy" onclick="viewProduct(${product.id})">
        <div class="product-info">
            <h3 class="product-title" onclick="viewProduct(${product.id})">${product.name}</h3>
            <div style="color: #F7931E; margin-bottom: 0.5rem;">${stars} <span style="color: #666; font-size: 0.9rem;">(${product.rating})</span></div>
            <p style="color: #666; margin-bottom: 0.8rem; font-size: 0.95rem;">${product.description}</p>
            <div class="price-section">
                <div class="product-price">
                    ₹${product.price.toLocaleString('en-IN')}<span class="price-label">${priceLabel}</span>
                </div>
                <div class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</div>
                <div class="discount-badge">${product.discount}% off</div>
            </div>
            <div class="product-actions">
                <button class="btn-add-cart" onclick="addToCart(${product.id}); event.stopPropagation();">
                    <i class="fas fa-shopping-cart"></i> ADD TO CART
                </button>
            </div>
        </div>
    `;
    return card;
}

function viewProduct(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

function goHome() {
    window.location.href = 'index.html';
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    const cartItem = {
        id: Date.now(),
        productId: productId,
        name: product.name,
        price: product.price,
        type: product.type,
        image: product.image
    };
    
    cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

function updateCartCount() {
    const countEl = document.getElementById('cartCount');
    if (countEl) {
        countEl.textContent = cart.length;
    }
}

function openCart() {
    const modal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');
    
    cartItems.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;"><i class="fas fa-shopping-cart" style="font-size: 3rem; display: block; margin-bottom: 1rem; opacity: 0.3;"></i>Your cart is empty</p>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                    <div>
                        <strong>${item.name}</strong>
                        <div style="color: #666; font-size: 0.9rem; margin-top: 0.3rem;">
                            <span style="background: ${item.type === 'rent' ? '#004E89' : '#F7931E'}; color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.75rem;">
                                ${item.type === 'rent' ? 'RENT' : 'BUY'}
                            </span>
                        </div>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span style="font-weight: bold; color: #FF6B35;">₹${item.price.toLocaleString('en-IN')}</span>
                    <button onclick="removeFromCart(${item.id})" style="background: #ff4757; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer; transition: all 0.3s;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItems.appendChild(cartItem);
            total += item.price;
        });
    }
    
    document.getElementById('cartTotal').textContent = total.toLocaleString('en-IN');
    modal.style.display = 'block';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    openCart();
}

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const pageType = window.pageType || 'home';
    
    let baseProducts = products;
    if (pageType === 'rent') {
        baseProducts = products.filter(p => p.type === 'rent');
    } else if (pageType === 'sale') {
        baseProducts = products.filter(p => p.type === 'sale');
    }
    
    const filteredProducts = baseProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    displayProducts(filteredProducts);
}

function filterByCategory(category) {
    currentCategory = category;
    const pageType = window.pageType || 'home';
    
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    let baseProducts = products;
    if (pageType === 'rent') {
        baseProducts = products.filter(p => p.type === 'rent');
    } else if (pageType === 'sale') {
        baseProducts = products.filter(p => p.type === 'sale');
    }
    
    if (category === 'all') {
        displayProducts(baseProducts);
    } else {
        const filtered = baseProducts.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

function showAllElectronics() {
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    displayProducts(products.filter(p => p.category === 'electronics'));
}

function filterElectronics(type) {
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    displayProducts(products.filter(p => p.category === 'electronics' && p.type === type));
}

function showAllFurniture() {
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    displayProducts(products.filter(p => p.category === 'furniture'));
}

function filterFurniture(type) {
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    displayProducts(products.filter(p => p.category === 'furniture' && p.type === type));
}

function openSignIn() {
    document.getElementById('signinModal').style.display = 'block';
}

function closeSignIn() {
    document.getElementById('signinModal').style.display = 'none';
}

function handleSignIn(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (email && password) {
        const user = {
            email: email,
            name: email.split('@')[0]
        };
        
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        closeSignIn();
        updateUserUI();
        showNotification(`Welcome back, ${user.name}!`);
    }
}

function updateUserUI() {
    const signinBtn = document.getElementById('signinBtn');
    if (!signinBtn) return;
    
    if (currentUser) {
        signinBtn.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.name}`;
        signinBtn.onclick = handleSignOut;
    } else {
        signinBtn.innerHTML = `<i class="fas fa-sign-in-alt"></i> Sign In`;
        signinBtn.onclick = openSignIn;
    }
}

function handleSignOut() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserUI();
    showNotification('Signed out successfully!');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #FF6B35, #F7931E);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1001;
        animation: slideIn 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

window.addEventListener('click', function(event) {
    const cartModal = document.getElementById('cartModal');
    const signinModal = document.getElementById('signinModal');
    
    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === signinModal) {
        closeSignIn();
    }
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
