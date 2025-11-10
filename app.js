const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299.99,
    originalPrice: 399.99,
    discount: 25,
    rating: 4.5,
    reviews: 128,
    category: "Electronics",
    tags: ["New", "Bestseller"],
    colors: ["#000000", "#C0C0C0", "#FFD700"],
    colorNames: ["Black", "Silver", "Gold"],
    sizes: [],
    description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and studio-quality sound.",
    inStock: true,
    stockCount: 45,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 249.99,
    originalPrice: 329.99,
    discount: 24,
    rating: 4.7,
    reviews: 256,
    category: "Electronics",
    tags: ["Hot"],
    colors: ["#000000", "#000080", "#B76E79"],
    colorNames: ["Black", "Navy", "Rose Gold"],
    sizes: [],
    description: "Track your fitness goals with advanced health monitoring, GPS, and smartphone connectivity.",
    inStock: true,
    stockCount: 32,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop"
  },
  {
    id: 3,
    name: "Designer Leather Jacket",
    price: 189.99,
    originalPrice: 289.99,
    discount: 35,
    rating: 4.8,
    reviews: 89,
    category: "Fashion",
    tags: ["Sale"],
    colors: ["#000000", "#8B4513", "#800020"],
    colorNames: ["Black", "Brown", "Burgundy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Handcrafted genuine leather jacket with premium stitching and modern slim fit.",
    inStock: true,
    stockCount: 18,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop"
  },
  {
    id: 4,
    name: "Minimalist Backpack",
    price: 79.99,
    originalPrice: 99.99,
    discount: 20,
    rating: 4.6,
    reviews: 342,
    category: "Fashion",
    tags: ["Bestseller"],
    colors: ["#000000", "#808080", "#000080"],
    colorNames: ["Black", "Gray", "Navy"],
    sizes: [],
    description: "Sleek minimalist design with laptop compartment and water-resistant fabric.",
    inStock: true,
    stockCount: 67,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop"
  },
  {
    id: 5,
    name: "4K Mirrorless Camera",
    price: 899.99,
    originalPrice: 1199.99,
    discount: 25,
    rating: 4.9,
    reviews: 167,
    category: "Electronics",
    tags: ["New", "Hot"],
    colors: ["#000000", "#C0C0C0"],
    colorNames: ["Black", "Silver"],
    sizes: [],
    description: "Professional-grade mirrorless camera with 4K video and 24MP sensor.",
    inStock: true,
    stockCount: 12,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=500&fit=crop"
  },
  {
    id: 6,
    name: "Luxury Scented Candle Set",
    price: 49.99,
    originalPrice: 69.99,
    discount: 29,
    rating: 4.4,
    reviews: 203,
    category: "Home & Living",
    tags: [],
    colors: ["#E6E6FA", "#FAEBD7", "#D2B48C"],
    colorNames: ["Lavender", "Vanilla", "Sandalwood"],
    sizes: [],
    description: "Hand-poured soy candles with natural essential oils.",
    inStock: true,
    stockCount: 94,
    image: "https://images.unsplash.com/photo-1602874801006-e04b2b0c3aef?w=500&h=500&fit=crop"
  },
  {
    id: 7,
    name: "Ergonomic Office Chair",
    price: 349.99,
    originalPrice: 449.99,
    discount: 22,
    rating: 4.7,
    reviews: 412,
    category: "Home & Living",
    tags: ["Bestseller"],
    colors: ["#000000", "#808080", "#FFFFFF"],
    colorNames: ["Black", "Gray", "White"],
    sizes: [],
    description: "Premium ergonomic chair with lumbar support and breathable mesh.",
    inStock: true,
    stockCount: 23,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&h=500&fit=crop"
  },
  {
    id: 8,
    name: "Organic Skincare Set",
    price: 89.99,
    originalPrice: 119.99,
    discount: 25,
    rating: 4.8,
    reviews: 524,
    category: "Beauty & Personal Care",
    tags: ["Hot", "New"],
    colors: [],
    colorNames: [],
    sizes: [],
    description: "Complete organic skincare routine. Vegan and cruelty-free.",
    inStock: true,
    stockCount: 156,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop"
  },
  {
    id: 9,
    name: "Running Shoes - Pro Series",
    price: 129.99,
    originalPrice: 169.99,
    discount: 24,
    rating: 4.6,
    reviews: 678,
    category: "Sports & Outdoors",
    tags: ["Bestseller"],
    colors: ["#000000", "#4169E1", "#DC143C"],
    colorNames: ["Black/White", "Blue/Gray", "Red/Black"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    description: "Lightweight running shoes with responsive cushioning.",
    inStock: true,
    stockCount: 89,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop"
  },
  {
    id: 10,
    name: "Stainless Steel Water Bottle",
    price: 29.99,
    originalPrice: 39.99,
    discount: 25,
    rating: 4.5,
    reviews: 891,
    category: "Sports & Outdoors",
    tags: [],
    colors: ["#000000", "#0000FF", "#FFC0CB", "#98FF98"],
    colorNames: ["Black", "Blue", "Pink", "Mint"],
    sizes: [],
    description: "Insulated water bottle. BPA-free and eco-friendly.",
    inStock: true,
    stockCount: 234,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop"
  },
  {
    id: 11,
    name: "Ceramic Dinner Set",
    price: 119.99,
    originalPrice: 159.99,
    discount: 25,
    rating: 4.7,
    reviews: 145,
    category: "Home & Living",
    tags: [],
    colors: ["#FFFFFF", "#808080", "#000080"],
    colorNames: ["White", "Gray", "Navy"],
    sizes: [],
    description: "16-piece ceramic dinner set with modern minimalist design.",
    inStock: true,
    stockCount: 34,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500&h=500&fit=crop"
  },
  {
    id: 12,
    name: "Wireless Charging Pad",
    price: 39.99,
    originalPrice: 59.99,
    discount: 33,
    rating: 4.3,
    reviews: 567,
    category: "Electronics",
    tags: ["Sale"],
    colors: ["#000000", "#FFFFFF"],
    colorNames: ["Black", "White"],
    sizes: [],
    description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
    inStock: true,
    stockCount: 178,
    image: "https://images.unsplash.com/photo-1591290619762-c588f8e4612f?w=500&h=500&fit=crop"
  },
  {
    id: 13,
    name: "Yoga Mat Premium",
    price: 49.99,
    originalPrice: 69.99,
    discount: 29,
    rating: 4.8,
    reviews: 423,
    category: "Sports & Outdoors",
    tags: ["New"],
    colors: ["#800080", "#0000FF", "#FFC0CB", "#000000"],
    colorNames: ["Purple", "Blue", "Pink", "Black"],
    sizes: [],
    description: "Extra-thick yoga mat with superior grip and cushioning.",
    inStock: true,
    stockCount: 112,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop"
  },
  {
    id: 14,
    name: "Silk Pillowcase Set",
    price: 59.99,
    originalPrice: 89.99,
    discount: 33,
    rating: 4.9,
    reviews: 234,
    category: "Home & Living",
    tags: ["Hot"],
    colors: ["#FFFFFF", "#F5DEB3", "#000080"],
    colorNames: ["White", "Champagne", "Navy"],
    sizes: [],
    description: "Pure mulberry silk pillowcases. Hypoallergenic.",
    inStock: true,
    stockCount: 67,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&h=500&fit=crop"
  },
  {
    id: 15,
    name: "Professional Hair Dryer",
    price: 149.99,
    originalPrice: 199.99,
    discount: 25,
    rating: 4.6,
    reviews: 345,
    category: "Beauty & Personal Care",
    tags: ["Bestseller"],
    colors: ["#000000", "#B76E79"],
    colorNames: ["Black", "Rose Gold"],
    sizes: [],
    description: "Ionic hair dryer with multiple heat settings.",
    inStock: true,
    stockCount: 45,
    image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=500&h=500&fit=crop"
  }
];

window.productsData = products;

let cart = [];
let wishlist = [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initHero();
  initProducts();
  initCart();
  initModals();
  initScrollAnimations();
  initBackToTop();
  initScrollProgress();
  loadCartFromStorage();
  loadWishlistFromStorage();
});


function initHeader() {
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const searchBtn = document.querySelector('.search-btn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const userBtn = document.getElementById('userBtn');
  const authModal = document.getElementById('authModal');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });

  searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    searchInput.focus();
  });

  searchClose.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
  });

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove('active');
    }
  });

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (query.length > 2) {
      const results = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
      displaySearchResults(results);
    }
  });

  userBtn.addEventListener('click', () => {
    if (authManager.isAuthenticated()) {
      if (confirm('Do you want to logout?')) {
        authManager.logout();
        showToast('Logged out successfully', 'success');
      }
    } else {
      authModal.classList.add('active');
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function displaySearchResults(results) {
  const searchResults = document.getElementById('searchResults');
  if (results.length === 0) {
    searchResults.innerHTML = '<p style="text-align:center;color:var(--color-text-secondary);padding:20px;">No products found</p>';
    return;
  }

  searchResults.innerHTML = results.slice(0, 5).map(product => `
    <div class="search-result-item" style="padding:12px;background:var(--color-surface);margin-bottom:8px;border-radius:8px;cursor:pointer;" onclick="openProductModal(${product.id}); document.getElementById('searchOverlay').classList.remove('active');">
      <div style="display:flex;gap:12px;align-items:center;">
        <img src="${product.image}" style="width:50px;height:50px;border-radius:6px;object-fit:cover;" alt="${product.name}">
        <div>
          <div style="font-weight:600;">${product.name}</div>
          <div style="color:var(--color-primary);font-weight:700;">$${product.price.toFixed(2)}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function initHero() {
  const heroCtaBtn = document.getElementById('heroCtaBtn');
  const viewDocsBtn = document.getElementById('viewDocsBtn');
  
  heroCtaBtn.addEventListener('click', () => {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  });

  viewDocsBtn.addEventListener('click', () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  });
}


function initProducts() {
  renderProducts();
  initFilters();
}

function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  grid.innerHTML = filteredProducts.map((product, index) => `
    <div class="product-card" data-product-id="${product.id}" style="animation-delay: ${index * 0.1}s">
      <div class="product-image-container">
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        <div class="product-badges">
          ${product.tags.map(tag => `
            <span class="badge-tag badge-${tag.toLowerCase()}">${tag}</span>
          `).join('')}
        </div>
        <button class="wishlist-btn ${wishlist.includes(product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Add to wishlist">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <div class="stars">
            ${generateStars(product.rating)}
          </div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="current-price">$${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
          ${product.discount ? `<span class="discount-badge">-${product.discount}%</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Add to cart">Add to Cart</button>
          <button class="quick-view-btn" onclick="openProductModal(${product.id})" aria-label="Quick view">👁️</button>
        </div>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    document.querySelectorAll('.product-card').forEach(card => card.classList.add('visible'));
  }, 100);
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let stars = '';
  
  for (let i = 0; i < fullStars; i++) {
    stars += '<span class="star">★</span>';
  }
  if (hasHalfStar) {
    stars += '<span class="star">★</span>';
  }
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<span class="star" style="opacity: 0.3">★</span>';
  }
  return stars;
}

function initFilters() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const category = tab.dataset.category;
      currentFilter = category;
      renderProducts(category);
    });
  });
}

// Wishlist
function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast('Removed from wishlist', 'error');
  } else {
    wishlist.push(productId);
    showToast('Added to wishlist!', 'success');
  }
  saveWishlistToStorage();
  updateWishlistBadge();
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    const card = btn.closest('.product-card');
    if (card) {
      const id = parseInt(card.dataset.productId);
      if (wishlist.includes(id)) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    }
  });
}

function updateWishlistBadge() {
  const badge = document.getElementById('wishlistBadge');
  badge.textContent = wishlist.length;
  if (wishlist.length > 0) {
    badge.classList.add('bounce');
    setTimeout(() => badge.classList.remove('bounce'), 500);
  }
}

// Cart
function initCart() {
  const cartBtn = document.getElementById('cartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartClose = document.getElementById('cartClose');
  const continueShopping = document.getElementById('continueShopping');
  const continueShoppingEmpty = document.getElementById('continueShoppingEmpty');

  cartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('active');
  });

  cartClose.addEventListener('click', () => {
    cartDrawer.classList.remove('active');
  });

  cartBackdrop.addEventListener('click', () => {
    cartDrawer.classList.remove('active');
  });

  continueShopping.addEventListener('click', () => {
    cartDrawer.classList.remove('active');
  });

  continueShoppingEmpty.addEventListener('click', () => {
    cartDrawer.classList.remove('active');
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length > 0) {
      if (authManager.isAuthenticated()) {
        showToast('Proceeding to checkout...', 'success');
      } else {
        cartDrawer.classList.remove('active');
        document.getElementById('authModal').classList.add('active');
        showToast('Please login to checkout', 'error');
      }
    }
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCartToStorage();
  updateCartUI();
  showToast('Added to cart!', 'success');
  animateAddToCart();
}

function animateAddToCart() {
  const badge = document.getElementById('cartBadge');
  badge.classList.add('bounce');
  setTimeout(() => badge.classList.remove('bounce'), 500);
}

function updateCartUI() {
  const cartBadge = document.getElementById('cartBadge');
  const cartItems = document.getElementById('cartItems');
  const emptyCart = document.getElementById('emptyCart');
  const cartFooter = document.getElementById('cartFooter');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalItems;

  if (cart.length === 0) {
    emptyCart.style.display = 'flex';
    cartItems.style.display = 'none';
    cartFooter.style.display = 'none';
  } else {
    emptyCart.style.display = 'none';
    cartItems.style.display = 'flex';
    cartFooter.style.display = 'block';

    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          <div class="quantity-controls">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)" aria-label="Decrease quantity">−</button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove item">×</button>
      </div>
    `).join('');

    updateCartTotals();
  }
}

function updateQuantity(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCartToStorage();
      updateCartUI();
    }
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCartToStorage();
  updateCartUI();
  showToast('Item removed from cart', 'error');
}

function updateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('cartTotal').textContent = `$${subtotal.toFixed(2)}`;
}

// Modals
function initModals() {
  const productModal = document.getElementById('productModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const authModal = document.getElementById('authModal');
  const authBackdrop = document.getElementById('authBackdrop');
  const authClose = document.getElementById('authClose');

  modalClose.addEventListener('click', () => {
    productModal.classList.remove('active');
  });

  modalBackdrop.addEventListener('click', () => {
    productModal.classList.remove('active');
  });

  authClose.addEventListener('click', () => {
    authModal.classList.remove('active');
  });

  authBackdrop.addEventListener('click', () => {
    authModal.classList.remove('active');
  });

  // Auth tabs
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      const targetForm = tab.dataset.tab === 'login' ? 'loginForm' : 'registerForm';
      document.getElementById(targetForm).classList.add('active');
    });
  });

  // Form submissions
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    const result = await authManager.login(email, password);
    
    if (result.success) {
      showToast('Login successful!', 'success');
      authModal.classList.remove('active');
    } else {
      showToast(result.message || 'Login failed', 'error');
    }
  });

  document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    const result = await authManager.register(name, email, password);
    
    if (result.success) {
      showToast('Registration successful!', 'success');
      authModal.classList.remove('active');
    } else {
      showToast(result.message || 'Registration failed', 'error');
    }
  });
}

function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  const modal = document.getElementById('productModal');
  const detail = document.getElementById('productDetail');

  detail.innerHTML = `
    <div class="product-gallery">
      <img src="${product.image}" alt="${product.name}" class="main-image">
    </div>
    <div class="product-detail-info">
      <div class="product-category">${product.category}</div>
      <h2>${product.name}</h2>
      <div class="product-rating">
        <div class="stars">${generateStars(product.rating)}</div>
        <span class="rating-count">(${product.reviews} reviews)</span>
      </div>
      <div class="product-detail-price">
        <span class="current-price">$${product.price.toFixed(2)}</span>
        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
        ${product.discount ? `<span class="discount-badge">-${product.discount}%</span>` : ''}
      </div>
      ${product.colors.length > 0 ? `
        <div class="color-selector">
          <h4>Color</h4>
          <div class="color-options">
            ${product.colors.map((color, i) => `
              <button class="color-btn ${i === 0 ? 'active' : ''}" title="${product.colorNames[i]}">
                <div class="color-swatch" style="background: ${color}"></div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${product.sizes.length > 0 ? `
        <div class="size-selector">
          <h4>Size</h4>
          <div class="size-options">
            ${product.sizes.map((size, i) => `
              <button class="size-btn ${i === 0 ? 'active' : ''}">${size}</button>
            `).join('')}
          </div>
        </div>
      ` : ''}
      <div class="product-description">
        <p>${product.description}</p>
      </div>
      <button class="btn-primary" onclick="addToCart(${product.id}); document.getElementById('productModal').classList.remove('active');" style="width: 100%; margin-top: 24px;">
        Add to Cart - $${product.price.toFixed(2)}
      </button>
    </div>
  `;

  modal.classList.add('active');

  setTimeout(() => {
    document.querySelectorAll('.color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    document.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }, 100);
}


function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-scroll-reveal]').forEach(el => {
    observer.observe(el);
  });
}


function initBackToTop() {
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


function initScrollProgress() {
  const progress = document.getElementById('scrollProgress');

  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progress.style.width = scrolled + '%';
  });
}


function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${type === 'success' ? '✓' : '✕'}</div>
    <div class="toast-message">${message}</div>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease-out forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}


function saveCartToStorage() {
  window.cartStorage = JSON.stringify(cart);
}

function loadCartFromStorage() {
  if (window.cartStorage) {
    try {
      cart = JSON.parse(window.cartStorage);
      updateCartUI();
    } catch (e) {
      console.log('No cart data found');
    }
  }
}

function saveWishlistToStorage() {
  window.wishlistStorage = JSON.stringify(wishlist);
}

function loadWishlistFromStorage() {
  if (window.wishlistStorage) {
    try {
      wishlist = JSON.parse(window.wishlistStorage);
      updateWishlistBadge();
    } catch (e) {
      console.log('No wishlist data found');
    }
  }
}