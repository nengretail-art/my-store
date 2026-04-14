// ===== QUANTITY SELECTOR =====
function changeQty(amount) {
  const qtyEl = document.getElementById('qty');
  if (!qtyEl) return;
  let current = parseInt(qtyEl.textContent);
  current = Math.max(1, current + amount); // minimum 1
  qtyEl.textContent = current;
}

// ===== IMAGE SWITCHER =====
function changeImage(thumb) {
  // Update main image
  document.getElementById('main-image').src = thumb.src;
  // Update active thumbnail
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

// ===== ADD TO CART (basic) =====
function addToCart() {
  const qty = parseInt(document.getElementById('qty')?.textContent || 1);
  alert(`Added ${qty} item(s) to cart! 🛒`);
}

// ===== CART SYSTEM =====

// Load cart from localStorage (persists between pages)
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

// Update cart number in header
function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cart-count').forEach(el => {
    el.textContent = total;
  });
}

// ===== PRODUCT DATA =====
// This is your product database
const products = [
  { id: 1, name: 'Handmade Tote Bag',    price: 150000, image: 'images/product1.jpg' },
  { id: 2, name: 'Woven Coin Purse',     price: 200000, image: 'images/product2.jpg' },
  { id: 3, name: 'Batik Pouch',          price: 175000, image: 'images/product3.jpg' },
];

// ===== ADD TO CART =====
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const qty = parseInt(document.getElementById('qty')?.textContent || 1);
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }

  saveCart(cart);
  showToast(`"${product.name}" added to cart! 🛒`);
}

// ===== QUANTITY SELECTOR (product page) =====
function changeQty(amount) {
  const qtyEl = document.getElementById('qty');
  if (!qtyEl) return;
  let current = parseInt(qtyEl.textContent);
  current = Math.max(1, current + amount);
  qtyEl.textContent = current;
}

// ===== IMAGE SWITCHER (product page) =====
function changeImage(thumb) {
  document.getElementById('main-image').src = thumb.src;
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
  // Remove existing toast
  const old = document.getElementById('toast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ===== RENDER CART PAGE =====
function renderCart() {
  const cartContainer = document.getElementById('cart-items');
  if (!cartContainer) return; // not on cart page

  const cart = getCart();

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="cart-empty">
        <p>🛒 Your cart is empty.</p>
        <a href="index.html" class="btn">Continue Shopping</a>
      </div>
    `;
    document.getElementById('cart-summary').style.display = 'none';
    return;
  }

  // Render each item
  cartContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p class="price">Rp ${item.price.toLocaleString('id-ID')}</p>
      </div>
      <div class="cart-item-qty">
        <button onclick="updateQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="updateQty(${item.id}, 1)">+</button>
      </div>
      <p class="cart-item-total">
        Rp ${(item.price * item.qty).toLocaleString('id-ID')}
      </p>
      <button class="remove-btn" onclick="removeItem(${item.id})">✕</button>
    </div>
  `).join('');

  // Render total
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  document.getElementById('cart-total').innerHTML = `
    <div class="summary-row">
      <span>Items (${itemCount})</span>
      <span>Rp ${total.toLocaleString('id-ID')}</span>
    </div>
    <div class="summary-row">
      <span>Shipping</span>
      <span>${total >= 300000 ? 'FREE 🎉' : 'Rp 20.000'}</span>
    </div>
    <div class="summary-row total-row">
      <span>Total</span>
      <span>Rp ${(total + (total >= 300000 ? 0 : 20000)).toLocaleString('id-ID')}</span>
    </div>
    <button class="btn checkout-btn" onclick="checkout()">
      Proceed to Checkout
    </button>
    <a href="index.html" class="back-link">← Continue Shopping</a>
  `;
}

// ===== UPDATE QUANTITY IN CART =====
function updateQty(productId, amount) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += amount;
  if (item.qty <= 0) {
    removeItem(productId);
    return;
  }

  saveCart(cart);
  renderCart();
}

// ===== REMOVE ITEM =====
function removeItem(productId) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
  renderCart();
}

// ===== CHECKOUT =====
function checkout() {
  alert('Checkout coming soon! For now, contact us via WhatsApp to complete your order. 😊');
}

// ===== RUN ON PAGE LOAD =====
updateCartCount();
renderCart();