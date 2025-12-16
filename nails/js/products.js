// Products JavaScript for Crazy Nails & Lashes

// Product data
const productsData = [
    {
        id: 1,
        name: "Premium Nail Care Kit",
        price: 1200,
        displayPrice: "₹1200",
        description: "Complete nail care set with professional tools including nail clippers, cuticle pushers, buffers, and nail files. Perfect for maintaining salon-quality nails at home.",
        category: "nail-care",
        badge: "BESTSELLER",
        featured: true,
        inStock: true,
        rating: 4.8
    },
    {
        id: 2,
        name: "Lash Growth Serum",
        price: 1800,
        displayPrice: "₹1800",
        description: "Advanced eyelash growth serum with natural peptides and botanical extracts. Promotes longer, thicker, and healthier lashes in just 4-6 weeks.",
        category: "lash-care",
        badge: "NEW",
        featured: true,
        inStock: true,
        rating: 4.5
    },
    {
        id: 3,
        name: "Luxury Facial Cream",
        price: 2500,
        displayPrice: "₹2500",
        description: "Premium facial cream with hyaluronic acid, vitamin C, and collagen. Provides intense hydration and reduces signs of aging for all skin types.",
        category: "skincare",
        badge: "PREMIUM",
        featured: false,
        inStock: true,
        rating: 4.9
    },
    {
        id: 4,
        name: "Natural Waxing Kit",
        price: 1500,
        displayPrice: "₹1500",
        description: "Complete home waxing kit with natural honey wax, applicators, pre-wax cleanser, and post-wax soothing oil. Gentle on skin with effective hair removal.",
        category: "hair-removal",
        badge: "NATURAL",
        featured: false,
        inStock: true,
        rating: 4.3
    },
    {
        id: 5,
        name: "Gel Polish Set (6 Colors)",
        price: 900,
        displayPrice: "₹900",
        description: "Set of 6 premium gel polish colors with long-lasting formula. Includes base coat, top coat, and 6 vibrant colors that last for weeks.",
        category: "nail-care",
        badge: "VALUE",
        featured: true,
        inStock: true,
        rating: 4.7
    },
    {
        id: 6,
        name: "Complete Skincare Bundle",
        price: 3500,
        displayPrice: "₹3500",
        description: "Complete skincare routine bundle with cleanser, toner, serum, and moisturizer. All products are formulated for sensitive skin with natural ingredients.",
        category: "skincare",
        badge: "BUNDLE",
        featured: true,
        inStock: true,
        rating: 4.9
    },
    {
        id: 7,
        name: "Nail Extension Maintenance Kit",
        price: 1100,
        displayPrice: "₹1100",
        description: "Everything you need to maintain your nail extensions between salon visits. Includes glue, files, buffers, and cuticle oil.",
        category: "tools",
        badge: "MAINTENANCE",
        featured: false,
        inStock: true,
        rating: 4.6
    },
    {
        id: 8,
        name: "Lash Adhesive & Remover",
        price: 800,
        displayPrice: "₹800",
        description: "Professional-grade lash adhesive and gentle remover kit. Safe for sensitive eyes and provides strong, long-lasting hold.",
        category: "lash-care",
        badge: "PRO",
        featured: false,
        inStock: true,
        rating: 4.4
    },
    {
        id: 9,
        name: "Manicure Tool Set",
        price: 1400,
        displayPrice: "₹1400",
        description: "Professional manicure tool set with stainless steel instruments. Includes cuticle nippers, pushers, nail clippers, and more in a premium case.",
        category: "tools",
        badge: "",
        featured: false,
        inStock: true,
        rating: 4.8
    },
    {
        id: 10,
        name: "Hydrating Face Mask Pack",
        price: 1200,
        displayPrice: "₹1200",
        description: "Set of 10 hydrating face masks with hyaluronic acid and aloe vera. Provides instant hydration and glowing skin in just 15 minutes.",
        category: "skincare",
        badge: "",
        featured: false,
        inStock: true,
        rating: 4.7
    },
    {
        id: 11,
        name: "Brow Shaping Kit",
        price: 950,
        displayPrice: "₹950",
        description: "Complete brow shaping kit with tweezers, scissors, brush, and stencils. Achieve perfectly shaped eyebrows at home with professional tools.",
        category: "tools",
        badge: "",
        featured: false,
        inStock: true,
        rating: 4.5
    },
    {
        id: 12,
        name: "Spa Pedicure Kit",
        price: 1800,
        displayPrice: "₹1800",
        description: "Luxury pedicure kit with foot soak, scrub, pumice stone, and moisturizing cream. Create a spa-like pedicure experience at home.",
        category: "nail-care",
        badge: "SPA",
        featured: false,
        inStock: true,
        rating: 4.9
    }
];

// Shopping cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('products.html')) {
        loadProducts();
        loadFeaturedProducts();
        setupProductFilters();
        setupCart();
        updateCartCount();
        
        // Check for category parameter in URL
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        if (category) {
            const filterBtn = document.querySelector(`[data-category="${category}"]`);
            if (filterBtn) {
                filterBtn.click();
            }
        }
    }
});

// Load all products
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    productsData.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = `product-card ${product.category}`;
        productCard.setAttribute('data-category', product.category);
        
        productCard.innerHTML = `
            <div class="product-img">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <i class="fas fa-spa"></i>
            </div>
            <div class="product-info">
                <h4>${product.name}</h4>
                <p>${product.description}</p>
                <div class="product-price">${product.displayPrice}</div>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-value">${product.rating}</span>
                </div>
                <div class="product-actions">
                    <button class="btn add-to-cart-btn" data-product="${product.id}">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn btn-outline view-details-btn" data-product="${product.id}">
                        <i class="fas fa-eye"></i> Details
                    </button>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product'));
            addToCart(productId);
        });
    });
    
    document.querySelectorAll('.view-details-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product'));
            showProductDetails(productId);
        });
    });
}

// Load featured products
function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featured-products');
    if (!featuredGrid) return;
    
    const featuredProducts = productsData.filter(product => product.featured).slice(0, 4);
    
    featuredGrid.innerHTML = '';
    
    featuredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-img">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <i class="fas fa-spa"></i>
            </div>
            <div class="product-info">
                <h4>${product.name}</h4>
                <p>${product.description.substring(0, 80)}...</p>
                <div class="product-price">${product.displayPrice}</div>
                <button class="btn add-to-cart-btn" data-product="${product.id}">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        
        featuredGrid.appendChild(productCard);
    });
    
    // Add event listeners to featured product buttons
    featuredGrid.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product'));
            addToCart(productId);
        });
    });
}

// Generate star rating HTML
function generateStarRating(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    
    return starsHTML;
}

// Setup product filters
function setupProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sort-select');
    
    // Filter by category
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            filterProducts(category);
        });
    });
    
    // Sort products
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }
}

// Filter products by category
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    if (category === 'all') {
        productCards.forEach(card => {
            card.style.display = 'block';
        });
    } else {
        productCards.forEach(card => {
            if (card.getAttribute('data-category') === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Sort products
function sortProducts(sortBy) {
    let sortedProducts = [...productsData];
    
    switch(sortBy) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            // Assuming newer products have higher IDs
            sortedProducts.sort((a, b) => b.id - a.id);
            break;
        case 'popular':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'featured':
        default:
            sortedProducts.sort((a, b) => b.featured - a.featured);
            break;
    }
    
    // Re-render products with new order
    renderSortedProducts(sortedProducts);
}

// Render sorted products
function renderSortedProducts(sortedProducts) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    sortedProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = `product-card ${product.category}`;
        productCard.setAttribute('data-category', product.category);
        
        productCard.innerHTML = `
            <div class="product-img">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <i class="fas fa-spa"></i>
            </div>
            <div class="product-info">
                <h4>${product.name}</h4>
                <p>${product.description}</p>
                <div class="product-price">${product.displayPrice}</div>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-value">${product.rating}</span>
                </div>
                <div class="product-actions">
                    <button class="btn add-to-cart-btn" data-product="${product.id}">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn btn-outline view-details-btn" data-product="${product.id}">
                        <i class="fas fa-eye"></i> Details
                    </button>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Re-attach event listeners
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product'));
            addToCart(productId);
        });
    });
    
    document.querySelectorAll('.view-details-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product'));
            showProductDetails(productId);
        });
    });
}

// Setup shopping cart functionality
function setupCart() {
    const cartToggle = document.getElementById('cart-toggle');
    const cartClose = document.getElementById('cart-close');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartSidebar = document.getElementById('cart-sidebar');
    const continueShopping = document.getElementById('continue-shopping');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (cartToggle) {
        cartToggle.addEventListener('click', function(e) {
            e.preventDefault();
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
            updateCartDisplay();
        });
    }
    
    if (cartClose) {
        cartClose.addEventListener('click', function() {
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', function() {
            cartSidebar.classList.remove('active');
            this.classList.remove('active');
        });
    }
    
    if (continueShopping) {
        continueShopping.addEventListener('click', function() {
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty. Add some products first!');
                return;
            }
            
            const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
            
            const message = `Thank you for your order!\n\nYou have ${itemCount} item(s) in your cart with a total of ₹${totalAmount}.\n\nOur team will contact you shortly at the phone number from your last booking to confirm your order and arrange delivery.\n\nIf you haven't booked with us before, please call 8264304266 to complete your order.`;
            
            alert(message);
            
            // Clear cart after checkout
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            updateCartDisplay();
            
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
    }
}

// Add product to cart
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    
    if (!product) return;
    
    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show confirmation
    showAddToCartNotification(product.name);
}

// Show add to cart notification
function showAddToCartNotification(productName) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${productName} added to cart!</span>
        </div>
    `;
    
    // Add styles for notification
    const style = document.createElement('style');
    style.textContent = `
        .cart-notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--primary);
            color: white;
            padding: 15px 20px;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s;
            transform: translateX(100%);
        }
        
        .cart-notification.show {
            transform: translateX(0);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); }
            to { transform: translateX(100%); }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
        style.remove();
    }, 3000);
}

// Update cart count in header
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }
}

// Update cart display in sidebar
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalAmountElement = document.querySelector('.total-amount');
    
    if (!cartItemsContainer || !totalAmountElement) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        totalAmountElement.textContent = '₹0';
        return;
    }
    
    let cartHTML = '';
    let totalAmount = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalAmount += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-img">
                    <i class="fas fa-spa"></i>
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.displayPrice} × ${item.quantity}</div>
                    <div class="cart-item-subtotal">Subtotal: ₹${itemTotal}</div>
                </div>
                <button class="cart-item-remove" data-product="${item.id}">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = cartHTML;
    totalAmountElement.textContent = `₹${totalAmount}`;
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product'));
            removeFromCart(productId);
        });
    });
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
}

// Show product details
function showProductDetails(productId) {
    const product = productsData.find(p => p.id === productId);
    
    if (!product) return;
    
    // Create modal for product details
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">
                <i class="fas fa-times"></i>
            </button>
            <div class="modal-body">
                <div class="modal-product-img">
                    <i class="fas fa-spa"></i>
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="modal-product-info">
                    <h3>${product.name}</h3>
                    <div class="modal-product-price">${product.displayPrice}</div>
                    <div class="modal-product-rating">
                        ${generateStarRating(product.rating)}
                        <span class="rating-value">${product.rating}/5</span>
                    </div>
                    <div class="modal-product-description">
                        <h4>Description</h4>
                        <p>${product.description}</p>
                    </div>
                    <div class="modal-product-category">
                        <strong>Category:</strong> ${formatCategory(product.category)}
                    </div>
                    <div class="modal-product-stock">
                        <strong>Availability:</strong> ${product.inStock ? '<span class="in-stock">In Stock</span>' : '<span class="out-of-stock">Out of Stock</span>'}
                    </div>
                    <div class="modal-actions">
                        <button class="btn add-to-cart-modal" data-product="${product.id}">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                        <button class="btn btn-outline modal-close-btn">
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-overlay"></div>
    `;
    
    // Add styles for modal
    const style = document.createElement('style');
    style.textContent = `
        .product-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1100;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .modal-content {
            background-color: white;
            border-radius: var(--border-radius-lg);
            max-width: 800px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            z-index: 1102;
            box-shadow: var(--shadow-lg);
        }
        
        .modal-close {
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            font-size: 1.3rem;
            cursor: pointer;
            color: var(--gray);
            z-index: 1103;
        }
        
        .modal-close:hover {
            color: var(--primary);
        }
        
        .modal-body {
            padding: 40px;
            display: grid;
            grid-template-columns: 1fr 2fr;
            gap: 40px;
        }
        
        .modal-product-img {
            background-color: var(--accent);
            border-radius: var(--border-radius);
            height: 300px;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
        }
        
        .modal-product-img i {
            font-size: 5rem;
            color: var(--primary);
        }
        
        .modal-product-info h3 {
            font-size: 1.8rem;
            margin-bottom: 15px;
        }
        
        .modal-product-price {
            font-size: 1.8rem;
            color: var(--primary);
            font-weight: 600;
            margin-bottom: 15px;
        }
        
        .modal-product-rating {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 25px;
        }
        
        .modal-product-description h4 {
            margin-bottom: 10px;
            font-size: 1.2rem;
        }
        
        .modal-product-description p {
            line-height: 1.8;
            margin-bottom: 25px;
        }
        
        .modal-product-category,
        .modal-product-stock {
            margin-bottom: 15px;
            font-size: 1rem;
        }
        
        .in-stock {
            color: #2ecc71;
            font-weight: 500;
        }
        
        .out-of-stock {
            color: #e74c3c;
            font-weight: 500;
        }
        
        .modal-actions {
            display: flex;
            gap: 15px;
            margin-top: 30px;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.7);
            z-index: 1101;
        }
        
        @media (max-width: 768px) {
            .modal-body {
                grid-template-columns: 1fr;
                gap: 30px;
            }
            
            .modal-product-img {
                height: 250px;
            }
            
            .modal-actions {
                flex-direction: column;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // Add event listeners
    const closeBtn = modal.querySelector('.modal-close');
    const closeBtn2 = modal.querySelector('.modal-close-btn');
    const overlay = modal.querySelector('.modal-overlay');
    const addToCartBtn = modal.querySelector('.add-to-cart-modal');
    
    function closeModal() {
        modal.remove();
        style.remove();
    }
    
    closeBtn.addEventListener('click', closeModal);
    closeBtn2.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
    
    addToCartBtn.addEventListener('click', function() {
        addToCart(productId);
        closeModal();
    });
}

// Format category for display
function formatCategory(category) {
    const categoryMap = {
        'nail-care': 'Nail Care',
        'lash-care': 'Eyelash Care',
        'skincare': 'Skincare',
        'hair-removal': 'Hair Removal',
        'tools': 'Tools & Kits'
    };
    
    return categoryMap[category] || category;
}