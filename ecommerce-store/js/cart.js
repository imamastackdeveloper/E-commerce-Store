const CART_KEY = 'ecommerce_cart';

function getCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(product, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  saveCart(cart);
  updateCartUI();
  showToast(`${product.title.slice(0, 30)}... added to cart`, 'success');
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  updateCartUI();
}

function updateQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  const newQty = item.quantity + delta;
  if (newQty < 1) return;
  item.quantity = newQty;
  saveCart(cart);
  updateCartUI();
}

function getCartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getCartCount(cart) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartControlsHtml(item) {
  const disabled = item.quantity <= 1 ? 'disabled' : '';
  return `
    <button class="qty-btn cart-qty-minus" data-id="${item.id}" ${disabled}><i class="fas fa-minus"></i></button>
    <span class="qty-value">${item.quantity}</span>
    <button class="qty-btn cart-qty-plus" data-id="${item.id}"><i class="fas fa-plus"></i></button>
    <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item"><i class="fas fa-times"></i></button>
  `;
}

function getCartItemHtml(item) {
  return `
    <div class="cart-item" data-id="${item.id}">
      <img class="cart-item-image" src="${item.image}" alt="${item.title}" onerror="${getImageFallback('small')}">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-item-controls">${getCartControlsHtml(item)}</div>
      </div>
    </div>
  `;
}

function showCartEmpty() {
  document.getElementById('cartItems').innerHTML = '';
  document.getElementById('cartEmpty').style.display = 'block';
  document.getElementById('cartFooter').style.display = 'none';
}

function showCartContent(cart) {
  document.getElementById('cartEmpty').style.display = 'none';
  document.getElementById('cartFooter').style.display = 'block';
  document.getElementById('cartItems').innerHTML = cart.map(getCartItemHtml).join('');
  document.getElementById('cartTotal').textContent = `$${getCartTotal(cart).toFixed(2)}`;
}

function renderCartItems() {
  const cart = getCart();
  const badge = document.getElementById('cartBadge');
  const count = getCartCount(cart);

  badge.textContent = count;
  badge.classList.toggle('hidden', count === 0);

  if (cart.length === 0) {
    showCartEmpty();
    return;
  }

  showCartContent(cart);
}

function updateCartUI() {
  renderCartItems();
}

function handleAddToCart(btn) {
  const id = parseInt(btn.dataset.id);
  const product = allProducts.find(p => p.id === id);
  if (product) addToCart(product);
}

function handleCartMinus(btn) {
  updateQuantity(parseInt(btn.dataset.id), -1);
}

function handleCartPlus(btn) {
  updateQuantity(parseInt(btn.dataset.id), 1);
}

function handleCartRemove(btn) {
  removeFromCart(parseInt(btn.dataset.id));
  showToast('Item removed from cart', 'info');
}

function setupCartListeners() {
  document.addEventListener('click', function (e) {
    const addBtn = e.target.closest('.btn-add-cart');
    if (addBtn) {
      e.stopPropagation();
      handleAddToCart(addBtn);
      return;
    }
    const minusBtn = e.target.closest('.cart-qty-minus');
    if (minusBtn) { handleCartMinus(minusBtn); return; }
    const plusBtn = e.target.closest('.cart-qty-plus');
    if (plusBtn) { handleCartPlus(plusBtn); return; }
    const removeBtn = e.target.closest('.cart-item-remove');
    if (removeBtn) { handleCartRemove(removeBtn); return; }
  });
}
