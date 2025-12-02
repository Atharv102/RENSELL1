// Product data - Separate items for rent and sale
const products = [
    // RENT ONLY PRODUCTS
    {
        id: 1,
        name: "Professional DSLR Camera",
        price: 89.99,
        type: "rent",
        image: "photo/p1.jpg",
        category: "electronics",
        description: "High-end camera for events and photography projects",
        rating: 4.8
    },
    {
        id: 2,
        name: "Designer Evening Gown",
        price: 45.00,
        type: "rent",
        image: "photo/p2.webp",
        category: "fashion",
        description: "Elegant designer dress perfect for special occasions",
        rating: 4.9
    },
    {
        id: 3,
        name: "VR Gaming Headset",
        price: 35.99,
        type: "rent",
        image: "photo/p3.webp",
        category: "electronics",
        description: "Immersive virtual reality gaming experience",
        rating: 4.7
    },
    {
        id: 4,
        name: "Luxury Tuxedo Set",
        price: 55.00,
        type: "rent",
        image: "photo/p4.webp",
        category: "fashion",
        description: "Premium tuxedo for weddings and formal events",
        rating: 4.9
    },
    // SALE ONLY PRODUCTS
    {
        id: 5,
        name: "Wireless Bluetooth Headphones",
        price: 149.99,
        type: "sale",
        image: "photo/p5.webp",
        category: "electronics",
        description: "Premium sound quality with active noise cancellation",
        rating: 4.6
    },
    {
        id: 6,
        name: "Smart Fitness Watch",
        price: 299.99,
        type: "sale",
        image: "photo/p6.webp",
        category: "electronics",
        description: "Track your health and fitness goals with style",
        rating: 4.8
    },
    {
        id: 7,
        name: "Designer Leather Handbag",
        price: 399.00,
        type: "sale",
        image: "photo/p7.webp",
        category: "fashion",
        description: "Timeless elegance in genuine leather",
        rating: 4.9
    }
];

let cart = [];
let currentFilter = 'all';

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    setupEventListeners();
});

function setupEventListeners() {
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Cart modal
    document.querySelector('.cart-btn').addEventListener('click', openCart);
    document.querySelector('.close').addEventListener('click', closeCart);
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('cartModal');
        if (event.target === modal) {
            closeCart();
        }
    });
}

function displayProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        grid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1; padding: 3rem;">No products found</p>';
        return;
    }
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const badgeClass = product.type === 'rent' ? 'badge-rent' : 'badge-sale';
    const badgeText = product.type === 'rent' ? 'FOR RENT' : 'FOR SALE';
    const priceLabel = product.type === 'rent' ? '/day' : '';
    const buttonClass = product.type === 'rent' ? 'btn-rent' : 'btn-buy';
    const buttonIcon = product.type === 'rent' ? 'fa-clock' : 'fa-shopping-bag';
    const buttonText = product.type === 'rent' ? 'Rent Now' : 'Buy Now';
    
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    card.innerHTML = `
        <div class="product-badge ${badgeClass}">${badgeText}</div>
        <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjI1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2NjYyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPiR7product.name}</90ZXh0Pjwvc3ZnPg=='">
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div style="color: #F7931E; margin-bottom: 0.5rem;">${stars} <span style="color: #666; font-size: 0.9rem;">(${product.rating})</span></div>
            <p style="color: #666; margin-bottom: 1rem; font-size: 0.95rem;">${product.description}</p>
            <div class="product-price">
                $${product.price}<span class="price-label">${priceLabel}</span>
            </div>
            <div class="product-actions">
                <button class="${buttonClass}" onclick="addToCart(${product.id})">
                    <i class="fas ${buttonIcon}"></i> ${buttonText}
                </button>
            </div>
        </div>
    `;
    return card;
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
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.length;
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
                    <span style="font-weight: bold; color: #FF6B35;">$${item.price.toFixed(2)}</span>
                    <button onclick="removeFromCart(${item.id})" style="background: #ff4757; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer; transition: all 0.3s;" onmouseover="this.style.background='#e84118'" onmouseout="this.style.background='#ff4757'">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItems.appendChild(cartItem);
            total += item.price;
        });
    }
    
    document.getElementById('cartTotal').textContent = total.toFixed(2);
    modal.style.display = 'block';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartCount();
    openCart();
}

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    displayProducts(filteredProducts);
}

function filterProducts(category, event) {
    if (event) event.preventDefault();
    
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
    if (event && event.target.classList.contains('filter-tab')) {
        event.target.classList.add('active');
    }
    
    currentFilter = category;
    let filteredProducts;
    
    if (category === 'rent') {
        filteredProducts = products.filter(product => product.type === 'rent');
    } else if (category === 'sale') {
        filteredProducts = products.filter(product => product.type === 'sale');
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    
    displayProducts(filteredProducts);
}

function showAll(event) {
    if (event) event.preventDefault();
    
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
    if (event && event.target.classList.contains('filter-tab')) {
        event.target.classList.add('active');
    }
    
    currentFilter = 'all';
    displayProducts(products);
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

// Add CSS animations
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
