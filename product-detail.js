// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get('id'));

// Load product details
document.addEventListener('DOMContentLoaded', function() {
    loadProductDetail();
    updateCartCount();
    updateUserUI();
});

function loadProductDetail() {
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('mainImage').src = product.image;
    document.getElementById('detailProductName').textContent = product.name;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('detailPrice').textContent = product.price.toLocaleString('en-IN');
    document.getElementById('detailOriginalPrice').textContent = product.originalPrice.toLocaleString('en-IN');
    document.getElementById('detailDiscount').textContent = product.discount + '% off';
    document.getElementById('detailDescription').textContent = product.description;
    document.getElementById('detailCategory').textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);
    document.getElementById('detailType').textContent = product.type === 'rent' ? 'For Rent' : 'For Sale';
    
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    document.getElementById('detailRating').textContent = stars;
    document.getElementById('ratingCount').textContent = `(${product.rating} rating)`;
    
    document.getElementById('categoryLink').href = product.category + '.html';
    document.getElementById('categoryLink').textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);
}

function addToCartFromDetail() {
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

function buyNow() {
    addToCartFromDetail();
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 500);
}
