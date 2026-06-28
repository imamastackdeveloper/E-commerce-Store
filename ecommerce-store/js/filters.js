let allProducts = [];
let activeCategory = 'all';
let searchQuery = '';
let sortValue = 'default';

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function applySort(products) {
  if (sortValue === 'price-asc') return products.sort((a, b) => a.price - b.price);
  if (sortValue === 'price-desc') return products.sort((a, b) => b.price - a.price);
  if (sortValue === 'rating') return products.sort((a, b) => b.rating.rate - a.rating.rate);
  if (sortValue === 'name') return products.sort((a, b) => a.title.localeCompare(b.title));
  return products;
}

function applyFilters() {
  const query = searchQuery.toLowerCase().trim();
  let filtered = allProducts;

  if (activeCategory !== 'all') {
    filtered = filtered.filter(p => p.category === activeCategory);
  }

  if (query) {
    filtered = filtered.filter(p => p.title.toLowerCase().includes(query));
  }

  return applySort(filtered);
}

function buildCategoryButtons(products) {
  const container = document.getElementById('categoryFilters');
  const categories = [...new Set(products.map(p => p.category))];

  container.innerHTML = '<button class="filter-btn active" data-category="all">All</button>';

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.dataset.category = cat;
    btn.textContent = cat;
    container.appendChild(btn);
  });
}

function syncSearch(value) {
  searchQuery = value;
  document.getElementById('searchInput').value = value;
  document.getElementById('mobileSearchInput').value = value;
  document.getElementById('searchClear').classList.toggle('visible', !!value);
  triggerFilterUpdate();
}

function setupSearchListener() {
  const searchInput = document.getElementById('searchInput');
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  const searchClear = document.getElementById('searchClear');

  const debouncedSearch = debounce(function () {
    syncSearch(this.value);
  }, 300);

  searchInput.addEventListener('input', debouncedSearch);

  mobileSearchInput.addEventListener('input', function () {
    syncSearch(this.value);
  });

  searchClear.addEventListener('click', function () {
    syncSearch('');
  });
}

function setupCategoryListener() {
  document.getElementById('categoryFilters').addEventListener('click', function (e) {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    this.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    triggerFilterUpdate();
  });
}

function setupSortListener() {
  document.getElementById('sortSelect').addEventListener('change', function () {
    sortValue = this.value;
    triggerFilterUpdate();
  });
}

function clearAllFilters() {
  activeCategory = 'all';
  searchQuery = '';
  sortValue = 'default';
  const searchInput = document.getElementById('searchInput');
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  searchInput.value = '';
  mobileSearchInput.value = '';
  document.getElementById('searchClear').classList.remove('visible');
  document.getElementById('sortSelect').value = 'default';
  document.getElementById('categoryFilters').querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.category === 'all');
  });
  triggerFilterUpdate();
}

function setupClearListeners() {
  document.getElementById('clearFiltersBtn').addEventListener('click', clearAllFilters);
  document.getElementById('clearFiltersFromEmpty').addEventListener('click', clearAllFilters);
}

function setupFilterListeners() {
  setupSearchListener();
  setupCategoryListener();
  setupSortListener();
  setupClearListeners();
}

function triggerFilterUpdate() {
  const filtered = applyFilters();
  updatePagination(filtered);
  const showing = Math.min(filtered.length, currentPage * PAGE_SIZE);
  updateProductCount(showing);
  document.getElementById('loadMoreBtn').textContent = `Load More (${filtered.length - showing} remaining)`;

  const emptyState = document.getElementById('emptyState');
  if (filtered.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
  }
}
