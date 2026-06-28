const THEME_KEY = 'ecommerce_theme';

function getSavedTheme() {
  return localStorage.getItem(THEME_KEY) || 'light';
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = document.querySelector('#themeToggle i');
  if (theme === 'dark') {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
}

function showSkeleton() {
  document.getElementById('skeletonSection').style.display = 'block';
  document.getElementById('errorSection').style.display = 'none';
  document.getElementById('productSection').style.display = 'none';
}

function hideSkeleton() {
  document.getElementById('skeletonSection').style.display = 'none';
}

function showError() {
  document.getElementById('skeletonSection').style.display = 'none';
  document.getElementById('errorSection').style.display = 'flex';
  document.getElementById('productSection').style.display = 'none';
}

function showProducts() {
  document.getElementById('skeletonSection').style.display = 'none';
  document.getElementById('errorSection').style.display = 'none';
  document.getElementById('productSection').style.display = 'block';
}

let currentModalProduct = null;

function setModalContent(product) {
  const img = document.getElementById('modalImage');
  img.src = product.image;
  img.onerror = function () { this.src = `data:image/svg+xml,${FALLBACK_SVG}`; };
  document.getElementById('modalTitle').textContent = product.title;
  document.getElementById('modalCategory').textContent = product.category;
  document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
  document.getElementById('modalDescription').textContent = product.description;
  document.getElementById('modalQtyValue').textContent = '1';
  const starsHtml = createStarRating(product.rating.rate);
  document.getElementById('modalRating').innerHTML = `
    <span class="stars">${starsHtml}</span>
    <span class="rating-text">${product.rating.rate} stars &middot; ${product.rating.count} reviews</span>
  `;
}

function openProductModal(product) {
  currentModalProduct = product;
  setModalContent(product);
  document.getElementById('productModal').classList.add('open');
  document.getElementById('productModalContent').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const overlay = document.getElementById('productModal');
  const modal = document.getElementById('productModalContent');
  overlay.classList.remove('open');
  modal.classList.remove('open');
  document.body.style.overflow = '';
  currentModalProduct = null;
}

function openCartDrawer() {
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
  renderCartItems();
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.body.style.overflow = '';
}

function getOrderItemHtml(item) {
  return `
    <div class="order-item">
      <img class="order-item-image" src="${item.image}" alt="${item.title}"
        onerror="this.src='data:image/svg+xml,${FALLBACK_SVG}'">
      <div class="order-item-info">
        <div class="order-item-title">${item.title}</div>
        <div class="order-item-detail">Qty: ${item.quantity} x $${item.price.toFixed(2)}</div>
      </div>
      <span class="order-item-subtotal">$${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `;
}

function openOrderModal() {
  const cart = getCart();
  document.getElementById('orderItems').innerHTML = cart.map(getOrderItemHtml).join('');
  document.getElementById('orderTotal').textContent = `$${getCartTotal(cart).toFixed(2)}`;
  document.getElementById('orderModal').classList.add('open');
  document.getElementById('orderModalContent').classList.add('open');
  saveCart([]);
  updateCartUI();
  closeCartDrawer();
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('open');
  document.getElementById('orderModalContent').classList.remove('open');
}

let toastTimeout;

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
  container.appendChild(toast);

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function openMobileNav() {
  document.getElementById('mobileNavOverlay').classList.add('open');
  document.getElementById('mobileNav').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  document.getElementById('mobileNavOverlay').classList.remove('open');
  document.getElementById('mobileNav').classList.remove('open');
  document.body.style.overflow = '';
}

function handleModalOverlayClick(e, closeFn) {
  if (e.target === e.currentTarget) closeFn();
}

function handleModalQtyMinus() {
  const el = document.getElementById('modalQtyValue');
  const val = parseInt(el.textContent);
  if (val > 1) el.textContent = val - 1;
}

function handleModalQtyPlus() {
  const el = document.getElementById('modalQtyValue');
  el.textContent = parseInt(el.textContent) + 1;
}

function handleModalAddToCart() {
  if (!currentModalProduct) return;
  addToCart(currentModalProduct, parseInt(document.getElementById('modalQtyValue').textContent));
  closeProductModal();
}

function handleEscape(e) {
  if (e.key !== 'Escape') return;
  if (document.getElementById('productModalContent').classList.contains('open')) {
    closeProductModal();
  } else if (document.getElementById('orderModalContent').classList.contains('open')) {
    closeOrderModal();
  } else if (document.getElementById('cartDrawer').classList.contains('open')) {
    closeCartDrawer();
  }
}

function handleProductGridClick(e) {
  const card = e.target.closest('.product-card');
  if (!card) return;
  if (e.target.closest('.btn-add-cart')) return;
  if (e.target.closest('.wishlist-heart')) return;
  if (e.target.closest('.compare-check')) return;
  const product = allProducts.find(p => p.id === parseInt(card.dataset.productId));
  if (product) openProductModal(product);
}

function setupCartUIListeners() {
  document.getElementById('cartBtn').addEventListener('click', openCartDrawer);
  document.getElementById('cartClose').addEventListener('click', closeCartDrawer);
  document.getElementById('cartOverlay').addEventListener('click', closeCartDrawer);
  document.getElementById('continueShoppingBtn').addEventListener('click', closeCartDrawer);
  document.getElementById('checkoutBtn').addEventListener('click', openOrderModal);
}

function setupModalListeners() {
  document.getElementById('modalClose').addEventListener('click', closeProductModal);
  document.getElementById('productModal').addEventListener('click', function (e) { handleModalOverlayClick(e, closeProductModal); });
  document.getElementById('orderModalClose').addEventListener('click', closeOrderModal);
  document.getElementById('orderModal').addEventListener('click', function (e) { handleModalOverlayClick(e, closeOrderModal); });
  document.getElementById('orderContinueBtn').addEventListener('click', closeOrderModal);
  document.getElementById('compareModalClose').addEventListener('click', closeCompareModal);
  document.getElementById('compareModalOverlay').addEventListener('click', function (e) { handleModalOverlayClick(e, closeCompareModal); });
}

function setupModalActionListeners() {
  document.getElementById('modalQtyMinus').addEventListener('click', handleModalQtyMinus);
  document.getElementById('modalQtyPlus').addEventListener('click', handleModalQtyPlus);
  document.getElementById('modalAddToCart').addEventListener('click', handleModalAddToCart);
}

function setupUIListeners() {
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  setupCartUIListeners();
  setupModalListeners();
  setupModalActionListeners();
  document.getElementById('hamburgerBtn').addEventListener('click', openMobileNav);
  document.getElementById('mobileNavClose').addEventListener('click', closeMobileNav);
  document.getElementById('mobileNavOverlay').addEventListener('click', closeMobileNav);
  document.addEventListener('keydown', handleEscape);
  document.getElementById('productGrid').addEventListener('click', handleProductGridClick);
  document.getElementById('loadMoreBtn').addEventListener('click', loadMore);
}

/* Comparison */
let compareList = [];

function toggleCompare(productId) {
  const index = compareList.indexOf(productId);
  if (index >= 0) {
    compareList.splice(index, 1);
  } else {
    if (compareList.length >= 3) {
      showToast('You can compare up to 3 products at a time', 'error');
      return;
    }
    compareList.push(productId);
  }
  updateCompareUI();
}

function updateCompareChecks() {
  document.querySelectorAll('.compare-check').forEach(cb => {
    const id = parseInt(cb.dataset.id);
    cb.classList.toggle('active', compareList.includes(id));
    cb.querySelector('i').className = compareList.includes(id) ? 'fas fa-check-circle' : 'far fa-circle';
  });
}

function buildCompareBar() {
  const products = compareList.map(id => allProducts.find(p => p.id === id)).filter(Boolean);
  const bar = document.getElementById('compareBar');
  bar.style.display = 'flex';
  bar.innerHTML = `
    <span><strong>${compareList.length}</strong> product${compareList.length > 1 ? 's' : ''} selected</span>
    <div class="compare-thumbnails">
      ${products.map(p => `<img src="${p.image}" alt="${p.title}" onerror="this.style.display='none'">`).join('')}
    </div>
    <button class="btn btn-primary btn-sm" id="compareNowBtn"><i class="fas fa-balance-scale"></i> Compare</button>
    <button class="btn btn-sm btn-outline" id="compareClearBtn"><i class="fas fa-times"></i></button>
  `;
}

function hookCompareBarButtons() {
  document.getElementById('compareNowBtn').addEventListener('click', openCompareModal);
  document.getElementById('compareClearBtn').addEventListener('click', function () {
    compareList = [];
    updateCompareUI();
  });
}

function hideCompareBar() {
  document.getElementById('compareBar').style.display = 'none';
}

function updateCompareUI() {
  updateCompareChecks();
  if (compareList.length < 2) {
    hideCompareBar();
    return;
  }
  buildCompareBar();
  hookCompareBarButtons();
}

function openCompareModal() {
  const products = compareList.map(id => allProducts.find(p => p.id === id)).filter(Boolean);
  const grid = document.getElementById('comparisonGrid');

  grid.innerHTML = products.map(p => `
    <div class="comparison-col">
      <img src="${p.image}" alt="${p.title}" onerror="this.src='data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" fill="%23b2bec3"><rect width="120" height="120" rx="4"/><text x="60" y="60" text-anchor="middle" dy=".3em" font-size="24">📦</text></svg>')}'">
      <h4>${p.title}</h4>
      <span class="badge">${p.category}</span>
      <p><strong>$${p.price.toFixed(2)}</strong></p>
      <p>${createStarRating(p.rating.rate)} ${p.rating.rate} (${p.rating.count} reviews)</p>
      <p class="comparison-desc">${p.description.slice(0, 100)}...</p>
    </div>
  `).join('');

  document.getElementById('compareModalOverlay').classList.add('open');
  document.getElementById('compareModalContent').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCompareModal() {
  document.getElementById('compareModalOverlay').classList.remove('open');
  document.getElementById('compareModalContent').classList.remove('open');
  document.body.style.overflow = '';
}

function setupCompareOnCards() {
  document.querySelectorAll('.product-card').forEach(card => {
    const id = parseInt(card.dataset.productId);
    const check = document.createElement('button');
    check.className = 'compare-check';
    check.dataset.id = id;
    check.setAttribute('aria-label', 'Compare product');
    check.innerHTML = '<i class="far fa-circle"></i>';
    check.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleCompare(id);
    });
    card.appendChild(check);
  });
}

/* Wishlist */
const WISHLIST_KEY = 'ecommerce_wishlist';

function getWishlist() {
  try {
    const data = localStorage.getItem(WISHLIST_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveWishlist(ids) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
}

function toggleWishlist(productId) {
  let ids = getWishlist();
  if (ids.includes(productId)) {
    ids = ids.filter(id => id !== productId);
  } else {
    ids.push(productId);
  }
  saveWishlist(ids);
  updateWishlistUI(ids);
  renderWishlistProducts();
}

function updateWishlistUI(ids) {
  const badge = document.getElementById('wishlistBadge');
  const mobileCount = document.getElementById('mobileWishlistCount');
  const count = ids.length;
  badge.textContent = count;
  badge.style.display = count === 0 ? 'none' : 'inline-flex';
  if (mobileCount) mobileCount.textContent = count;

  document.querySelectorAll('.wishlist-heart').forEach(btn => {
    const id = parseInt(btn.dataset.id);
    const active = ids.includes(id);
    btn.classList.toggle('active', active);
    btn.querySelector('i').className = active ? 'fas fa-heart' : 'far fa-heart';
  });
}

let wishlistVisible = false;

function showEmptyWishlist() {
  const emptyState = document.getElementById('emptyState');
  document.getElementById('productGrid').innerHTML = '';
  document.getElementById('productCount').textContent = 'Showing 0 products';
  emptyState.style.display = 'block';
  emptyState.querySelector('h3').textContent = 'Your wishlist is empty';
  emptyState.querySelector('p').textContent = 'Click the heart icon on products to add them to your wishlist.';
}

function renderWishlistProducts() {
  if (!wishlistVisible) return;
  const ids = getWishlist();
  if (ids.length === 0) {
    showEmptyWishlist();
    return;
  }
  const wishlistProducts = allProducts.filter(p => ids.includes(p.id));
  renderProducts(wishlistProducts);
  updateProductCount(wishlistProducts.length);
  document.getElementById('emptyState').style.display = 'none';
  document.getElementById('loadMoreBtn').style.display = 'none';
}

function setWishlistEmptyText() {
  const emptyState = document.getElementById('emptyState');
  emptyState.querySelector('h3').textContent = 'Your wishlist is empty';
  emptyState.querySelector('p').textContent = 'Click the heart icon on products to add them to your wishlist.';
}

function showWishlistView() {
  wishlistVisible = true;
  renderWishlistProducts();
  document.getElementById('filterBar').style.display = 'none';
  setWishlistEmptyText();
}

function showHomeView() {
  wishlistVisible = false;
  document.getElementById('filterBar').style.display = '';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(l => l.classList.remove('active'));
  document.querySelector('.nav-link:first-child')?.classList.add('active');
  document.querySelector('.mobile-nav-link:first-child')?.classList.add('active');
  triggerFilterUpdate();
}

function handleWishlistHeartClick(e) {
  const heart = e.target.closest('.wishlist-heart');
  if (!heart) return;
  e.stopPropagation();
  const id = parseInt(heart.dataset.id);
  toggleWishlist(id);
  const product = allProducts.find(p => p.id === id);
  if (product) {
    const active = getWishlist().includes(id);
    showToast(active ? `${product.title.slice(0, 30)}... added to wishlist` : 'Removed from wishlist', active ? 'success' : 'info');
  }
}

function setupWishlistListeners() {
  document.getElementById('wishlistNavLink').addEventListener('click', function (e) { e.preventDefault(); showWishlistView(); });
  document.getElementById('mobileWishlistLink').addEventListener('click', function (e) { e.preventDefault(); closeMobileNav(); showWishlistView(); });
  document.getElementById('logo').addEventListener('click', function (e) { e.preventDefault(); showHomeView(); });
  document.addEventListener('click', handleWishlistHeartClick);
}
