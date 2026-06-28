setTheme(getSavedTheme());

document.addEventListener('DOMContentLoaded', async function () {
  updateCartUI();

  const wishlistIds = getWishlist();
  updateWishlistUI(wishlistIds);

  setupFilterListeners();
  setupCartListeners();
  setupUIListeners();
  setupWishlistListeners();

  await loadProducts();
});

async function loadProducts() {
  showSkeleton();

  try {
    allProducts = await fetchProducts();
    hideSkeleton();
    showProducts();

    buildCategoryButtons(allProducts);
    triggerFilterUpdate();
  } catch (err) {
    console.error('Failed to fetch products:', err);
    hideSkeleton();
    showError();
  }
}

document.getElementById('retryBtn').addEventListener('click', async function () {
  this.disabled = true;
  this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
  await loadProducts();
  this.disabled = false;
  this.innerHTML = '<i class="fas fa-redo"></i> Try Again';
});
