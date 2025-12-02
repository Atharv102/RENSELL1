document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutItems();
});

function loadCheckoutItems() {
    const checkoutItems = document.getElementById('checkoutItems');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        window.location.href = 'index.html';
        return;
    }
    
    let total = 0;
    checkoutItems.innerHTML = '';
    
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checkout-item';
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="checkout-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString('en-IN')}</p>
            </div>
        `;
        checkoutItems.appendChild(itemDiv);
        total += item.price;
    });
    
    document.getElementById('itemCount').textContent = cart.length;
    document.getElementById('subtotal').textContent = total.toLocaleString('en-IN');
    document.getElementById('totalAmount').textContent = total.toLocaleString('en-IN');
}

function placeOrder() {
    const form = document.getElementById('addressForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Simulate order placement
    showNotification('Order placed successfully! Order ID: #' + Math.floor(Math.random() * 100000));
    
    // Clear cart
    localStorage.removeItem('cart');
    
    // Redirect to home after 2 seconds
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}
