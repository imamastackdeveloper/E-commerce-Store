const FALLBACK_SVG = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="%23b2bec3">' +
  '<rect width="200" height="200" rx="8"/><text x="100" y="100" text-anchor="middle" dy=".3em" font-size="48">📦</text></svg>'
);

const FALLBACK_SVG_SMALL = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="%23b2bec3">' +
  '<rect width="64" height="64" rx="4"/><text x="32" y="32" text-anchor="middle" dy=".3em" font-size="20">📦</text></svg>'
);

function getImageFallback(suffix = '') {
  return `this.src='data:image/svg+xml,${suffix === 'small' ? FALLBACK_SVG_SMALL : FALLBACK_SVG}'`;
}

function createStarRating(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  let html = '';
  for (let i = 0; i < full; i++) html += '<i class="fas fa-star"></i>';
  if (half) html += '<i class="fas fa-star-half-alt"></i>';
  for (let i = 0; i < empty; i++) html += '<i class="far fa-star"></i>';
  return html;
}

function getCardRatingHtml(product) {
  const starsHtml = createStarRating(product.rating.rate);
  return `
    <span class="stars">${starsHtml}</span>
    <span class="rating-text">${product.rating.rate} (${product.rating.count})</span>
  `;
}

function getCardWishlistHtml(product, active) {
  const icon = active ? 'fas' : 'far';
  return `<button class="wishlist-heart ${active ? 'active' : ''}" data-id="${product.id}" aria-label="Toggle wishlist">
    <i class="${icon} fa-heart"></i></button>`;
}

function getCardFooterHtml(product) {
  return `
    <div class="product-card-footer">
      <span class="product-card-price">$${product.price.toFixed(2)}</span>
      <button class="btn btn-primary btn-add-cart" data-id="${product.id}" aria-label="Add to cart">
        <i class="fas fa-cart-plus"></i> Add to Cart
      </button>
    </div>`;
}

function getCardHtml(product) {
  const wishlisted = getWishlist().includes(product.id);
  return `
    ${getCardWishlistHtml(product, wishlisted)}
    <img class="product-card-image" src="${product.image}" alt="${product.title}" loading="lazy" onerror="${getImageFallback()}">
    <div class="product-card-body">
      <span class="badge product-card-badge">${product.category}</span>
      <h3 class="product-card-title">${product.title}</h3>
      <div class="product-card-rating">${getCardRatingHtml(product)}</div>
      ${getCardFooterHtml(product)}
    </div>
  `;
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.productId = product.id;
  card.style.animationDelay = `${Math.random() * 0.3}s`;
  card.innerHTML = getCardHtml(product);
  return card;
}

function renderProducts(products) {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  products.forEach(product => {
    grid.appendChild(createProductCard(product));
  });
  setupCompareOnCards();
}

function updateProductCount(count) {
  const el = document.getElementById('productCount');
  el.textContent = `Showing ${count} product${count !== 1 ? 's' : ''}`;
}

/* Pagination */
const PAGE_SIZE = 8;
let currentPage = 1;
let paginatedProducts = [];

function resetPagination() {
  currentPage = 1;
}

function getPaginatedProducts(products) {
  return products.slice(0, currentPage * PAGE_SIZE);
}

function hasMorePages(products) {
  return currentPage * PAGE_SIZE < products.length;
}

function loadMore() {
  currentPage++;
  const filtered = applyFilters();
  paginatedProducts = getPaginatedProducts(filtered);
  renderPaginatedProducts(paginatedProducts);
  updateProductCount(paginatedProducts.length);
  document.getElementById('emptyState').style.display = 'none';
  document.getElementById('loadMoreBtn').style.display = hasMorePages(filtered) ? 'block' : 'none';
}

function renderPaginatedProducts(products) {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  products.forEach(product => {
    grid.appendChild(createProductCard(product));
  });
  setupCompareOnCards();
}

function updatePagination(filtered) {
  resetPagination();
  paginatedProducts = getPaginatedProducts(filtered);
  renderPaginatedProducts(paginatedProducts);
  document.getElementById('loadMoreBtn').style.display = hasMorePages(filtered) ? 'block' : 'none';
}
