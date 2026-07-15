document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const productGrid = document.getElementById('productGrid');
  const cartBtn = document.getElementById('cartBtn');
  const cartOverlay = document.getElementById('cartOverlay');
  const closeCartBtn = document.getElementById('closeCart');
  const cartItemsContainer = document.getElementById('cartItems');
  const cartTotalValue = document.getElementById('cartTotalValue');
  const cartCountIndicator = document.querySelector('.cart-count');

  // State
  let cart = [];

  // Initialize
  function init() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
  }

  function renderProducts() {
    if (!productGrid) return;
    
    productGrid.innerHTML = products.map(product => `
      <div class="product-card">
        <div class="product-image-wrap">
          <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-price">$${product.price.toFixed(2)}</p>
          <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    `).join('');

    // Add event listeners to the new buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.getAttribute('data-id'));
        addToCart(id);
      });
    });
  }

  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    
    // Optional: open cart when adding
    cartOverlay.classList.add('active');
  }

  function updateItemQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartUI();
    }
  }

  function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
  }

  function updateCartUI() {
    // Update count indicator
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountIndicator.textContent = totalItems;
    
    // Update Items List
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
      cartTotalValue.textContent = '$0.00';
      return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div>
            <h4 class="cart-item-title">${item.name}</h4>
            <p class="cart-item-price">$${item.price.toFixed(2)}</p>
          </div>
          <div class="cart-item-controls">
            <button class="qty-btn minus" data-id="${item.id}">-</button>
            <span class="item-qty">${item.quantity}</span>
            <button class="qty-btn plus" data-id="${item.id}">+</button>
            <button class="remove-btn" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalValue.textContent = '$' + total.toFixed(2);

    // Reattach listeners to cart buttons
    cartItemsContainer.querySelectorAll('.plus').forEach(btn => {
      btn.addEventListener('click', (e) => updateItemQuantity(parseInt(e.target.getAttribute('data-id')), 1));
    });
    cartItemsContainer.querySelectorAll('.minus').forEach(btn => {
      btn.addEventListener('click', (e) => updateItemQuantity(parseInt(e.target.getAttribute('data-id')), -1));
    });
    cartItemsContainer.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => removeFromCart(parseInt(e.target.getAttribute('data-id'))));
    });
  }

  function setupEventListeners() {
    // Cart open/close
    cartBtn.addEventListener('click', () => cartOverlay.classList.add('active'));
    closeCartBtn.addEventListener('click', () => cartOverlay.classList.remove('active'));
    
    // Close cart if clicking outside the panel
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) {
        cartOverlay.classList.remove('active');
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cartOverlay.classList.contains('active')) {
        cartOverlay.classList.remove('active');
      }
    });
  }

  // Start app
  init();
});
