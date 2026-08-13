/**
 * STYLEVA - MASTER FRONTEND JAVASCRIPT ARCHITECTURE
 * Handles: Product Database, Cart & Wishlist (localStorage), Search & Filters,
 * Personal Style Quiz, Recommendation Engine, Virtual Try-On Simulation,
 * Skincare Routine Builder, Quick View Modal & Toast Notifications.
 */

// ==========================================
// 1. PRODUCT DATABASE
// ==========================================
const PRODUCTS = [
  {
    id: 1,
    name: "Oversized Street Jacket",
    category: "Fashion",
    subcategory: "Jackets",
    gender: "Unisex",
    price: 45000,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    colors: ["Black", "Cream", "Rose"],
    sizes: ["S", "M", "L", "XL"],
    description: "Relaxed-fit streetwear jacket crafted from premium durable canvas with rose accent hardware.",
    type: "Streetwear",
    tryOnAvailable: true,
    garmentOverlay: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Satin Evening Slip Dress",
    category: "Fashion",
    subcategory: "Dresses",
    gender: "Women",
    price: 62000,
    rating: 4.9,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    colors: ["Rose", "Pearl White", "Black"],
    sizes: ["XS", "S", "M", "L"],
    description: "Elegant silk-satin fluid dress featuring delicate cowl neckline and bias-cut silhouette.",
    type: "Elegant",
    tryOnAvailable: true,
    garmentOverlay: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Wide-Leg Tailored Trousers",
    category: "Fashion",
    subcategory: "Pants",
    gender: "Women",
    price: 32000,
    rating: 4.7,
    reviews: 86,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    colors: ["Cream", "Black", "Blush"],
    sizes: ["S", "M", "L"],
    description: "High-waisted pleated wide-leg trousers for modern effortless elegance.",
    type: "Minimal",
    tryOnAvailable: false
  },
  {
    id: 4,
    name: "Chunky Platform Sneakers",
    category: "Shoes",
    subcategory: "Sneakers",
    gender: "Unisex",
    price: 55000,
    rating: 4.9,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    colors: ["White/Rose", "Triple Black"],
    sizes: [38, 39, 40, 41, 42, 43],
    description: "Ultra-comfortable cushioned street sneakers with sculpted rubber sole.",
    type: "Streetwear",
    tryOnAvailable: true,
    garmentOverlay: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    name: "Chic Leather Crossbody Bag",
    category: "Bags",
    subcategory: "Crossbody",
    gender: "Women",
    price: 48000,
    rating: 4.8,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    colors: ["Blush Rose", "Classic Black"],
    sizes: ["One Size"],
    description: "Structured smooth leather bag with gold-tone buckle hardware and adjustable strap.",
    type: "Casual",
    tryOnAvailable: true
  },
  {
    id: 6,
    name: "Velvet Rose Lip Gloss",
    category: "Makeup",
    subcategory: "Lip",
    gender: "Unisex",
    price: 12500,
    rating: 4.9,
    reviews: 310,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    colors: ["Rose Quartz", "Soft Berry", "Nude Sheen"],
    sizes: ["Standard"],
    description: "Non-sticky high-shine lip gloss enriched with vitamin E and jojoba oil.",
    type: "Beauty",
    tryOnAvailable: true
  },
  {
    id: 7,
    name: "Radiant Glow Hydrating Serum",
    category: "Skincare",
    subcategory: "Serums",
    gender: "Unisex",
    price: 22000,
    rating: 4.9,
    reviews: 180,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    colors: ["Clear"],
    sizes: ["30ml"],
    description: "Hyaluronic acid and niacinamide serum for instant moisture lock and skin radiance.",
    type: "Skincare",
    tryOnAvailable: false
  },
  {
    id: 8,
    name: "Everyday SPF 50 Invisible Shield",
    category: "Skincare",
    subcategory: "Sunscreen",
    gender: "Unisex",
    price: 18500,
    rating: 4.8,
    reviews: 165,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    colors: ["Invisible"],
    sizes: ["50ml"],
    description: "Weightless broad-spectrum sunscreen with zero white cast and velvety satin finish.",
    type: "Skincare",
    tryOnAvailable: false
  },
  {
    id: 9,
    name: "Minimalist Gold Hoop Earrings",
    category: "Accessories",
    subcategory: "Jewelry",
    gender: "Women",
    price: 16000,
    rating: 4.7,
    reviews: 74,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
    colors: ["18k Gold Plated"],
    sizes: ["One Size"],
    description: "Hypoallergenic lightweight gold hoops perfect for daily layering.",
    type: "Minimal",
    tryOnAvailable: true
  },
  {
    id: 10,
    name: "Oversized Knit Ribbed Sweater",
    category: "Fashion",
    subcategory: "Sweaters",
    gender: "Women",
    price: 38000,
    rating: 4.8,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80",
    colors: ["Blush Pink", "Oatmeal", "Black"],
    sizes: ["S", "M", "L"],
    description: "Cozy wool-blend chunky sweater with dropped shoulders.",
    type: "Casual",
    tryOnAvailable: false
  },
  {
    id: 11,
    name: "Rose Glow Velvet Blush Compact",
    category: "Makeup",
    subcategory: "Blush",
    gender: "Unisex",
    price: 16500,
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
    colors: ["Soft Petal", "Warm Coral"],
    sizes: ["10g"],
    description: "Buildable powder blush delivering a natural flush of rosy radiance.",
    type: "Beauty",
    tryOnAvailable: true
  },
  {
    id: 12,
    name: "Hydra-Clean Gentle Gel Cleanser",
    category: "Skincare",
    subcategory: "Cleansers",
    gender: "Unisex",
    price: 14500,
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1556228722-d1191834e95c?auto=format&fit=crop&w=800&q=80",
    colors: ["Clear"],
    sizes: ["150ml"],
    description: "Sulfate-free soothing facial cleanser enriched with green tea extract.",
    type: "Skincare",
    tryOnAvailable: false
  },
  {
    id: 13,
    name: "Tailored Executive Double Blazer",
    category: "Fashion",
    subcategory: "Jackets",
    gender: "Men",
    price: 68000,
    rating: 4.9,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80",
    colors: ["Charcoal", "Navy", "Black"],
    sizes: ["M", "L", "XL"],
    description: "Sharp structured wool-blend blazer with double-breasted lapel profile.",
    type: "Elegant",
    tryOnAvailable: true
  },
  {
    id: 14,
    name: "Denim Utility Streetwear Jacket",
    category: "Fashion",
    subcategory: "Jackets",
    gender: "Men",
    price: 42000,
    rating: 4.8,
    reviews: 93,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80",
    colors: ["Washed Indigo", "Black Denim"],
    sizes: ["S", "M", "L", "XL"],
    description: "Classic vintage wash denim jacket with multi-pocket detailing.",
    type: "Streetwear",
    tryOnAvailable: true
  },
  {
    id: 15,
    name: "Stiletto Ankle Strap Heels",
    category: "Shoes",
    subcategory: "Heels",
    gender: "Women",
    price: 49000,
    rating: 4.8,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    colors: ["Black Patent", "Rose Gold"],
    sizes: [37, 38, 39, 40],
    description: "Sleek 90mm stiletto heels with delicate ankle strap detail.",
    type: "Elegant",
    tryOnAvailable: true
  },
  {
    id: 16,
    name: "Canvas Minimalist Daily Tote",
    category: "Bags",
    subcategory: "Tote",
    gender: "Unisex",
    price: 25000,
    rating: 4.6,
    reviews: 130,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    colors: ["Natural Cream", "Charcoal"],
    sizes: ["Large"],
    description: "Heavy-duty organic canvas tote bag with laptop sleeve and inner zip compartment.",
    type: "Casual",
    tryOnAvailable: false
  },
  {
    id: 17,
    name: "Silk Pure Mulberry Sleep Mask",
    category: "Wellness",
    subcategory: "Sleep Accessories",
    gender: "Unisex",
    price: 15000,
    rating: 4.9,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1512290900673-34e83f23a9d7?auto=format&fit=crop&w=800&q=80",
    colors: ["Rose", "Midnight Black"],
    sizes: ["Adjustable"],
    description: "100% 22 momme Mulberry silk eye mask for deep soothing rest and skin friction prevention.",
    type: "Wellness",
    tryOnAvailable: false
  },
  {
    id: 18,
    name: "Aromatherapy Ultrasonic Diffuser",
    category: "Wellness",
    subcategory: "Self-care",
    gender: "Unisex",
    price: 35000,
    rating: 4.9,
    reviews: 110,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    colors: ["Matte White"],
    sizes: ["300ml"],
    description: "Whisper-quiet essential oil diffuser with ambient warm rose LED backlight.",
    type: "Wellness",
    tryOnAvailable: false
  },
  {
    id: 19,
    name: "Sporty Embroidered Logo Cap",
    category: "Accessories",
    subcategory: "Cap",
    gender: "Unisex",
    price: 12000,
    rating: 4.7,
    reviews: 115,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
    colors: ["Black", "Rose Pink"],
    sizes: ["Adjustable"],
    description: "Cotton twill 6-panel baseball cap with Styleva signature crown embroidery.",
    type: "Sporty",
    tryOnAvailable: true
  },
  {
    id: 20,
    name: "Ultra-Calming Moisture Cream",
    category: "Skincare",
    subcategory: "Moisturizers",
    gender: "Unisex",
    price: 29000,
    rating: 4.8,
    reviews: 134,
    image: "https://images.unsplash.com/photo-1608248597263-000787d55988?auto=format&fit=crop&w=800&q=80",
    colors: ["White"],
    sizes: ["50g"],
    description: "Ceramide and squalane barrier restoration facial moisturizer.",
    type: "Skincare",
    tryOnAvailable: false
  }
];

// ==========================================
// 2. STATE MANAGEMENT (Cart, Wishlist, Orders, Filters)
// ==========================================
let cartState = JSON.parse(localStorage.getItem('styleva_cart') || '[]');
let wishlistState = JSON.parse(localStorage.getItem('styleva_wishlist') || '[]');
let ordersState = JSON.parse(localStorage.getItem('styleva_orders') || '[]');
let currentFilteredProducts = [...PRODUCTS];

// Initialize UI on DOM Loaded
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbarScroll();
  updateCartBadge();
  updateWishlistBadge();
  updateOrdersBadge();
  renderProductGrid(PRODUCTS);
  renderOrdersList();
  initQuizListeners();
  initTryOnStudio();
  initRoutineBuilder();
  initFilterControls();
});

// ==========================================
// THEME MANAGEMENT (Light / Dark Mode)
// ==========================================
function initTheme() {
  const savedTheme = localStorage.getItem('styleva_theme') || 'dark';
  setTheme(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
  showToast(`Switched to ${newTheme === 'light' ? 'High Density Light' : 'High Density Dark'} theme.`);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('styleva_theme', theme);
  
  const themeIcon = document.getElementById('themeIcon');
  const mobileThemeIcons = document.querySelectorAll('.theme-icon-mobile');
  
  if (themeIcon) {
    themeIcon.className = theme === 'light' ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-fill';
  }
  
  mobileThemeIcons.forEach(ic => {
    ic.className = theme === 'light' ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-fill';
  });
}

// Navbar scroll styling
function initNavbarScroll() {
  const nav = document.querySelector('.navbar-styleva');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

// Currency Formatter
function formatPrice(amount) {
  return '₦' + amount.toLocaleString();
}

// ==========================================
// 3. PRODUCT GRID RENDER
// ==========================================
function renderProductGrid(productsToRender) {
  const container = document.getElementById('productGridContainer');
  const countEl = document.getElementById('productResultsCount');
  
  if (countEl) {
    countEl.textContent = `${productsToRender.length} Products`;
  }
  
  if (!container) return;
  
  if (productsToRender.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <div class="mb-3 fs-1 text-muted"><i class="bi bi-search"></i></div>
        <h4 class="font-heading mb-2">No matching items found</h4>
        <p class="text-muted mb-4">Try adjusting your search terms or filters to find what you're looking for.</p>
        <button class="btn btn-styleva-primary" onclick="resetFilters()">Reset All Filters</button>
      </div>
    `;
    return;
  }
  
  container.innerHTML = productsToRender.map(prod => {
    const isWishlisted = wishlistState.some(item => item.id === prod.id);
    return `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="product-card">
          <div class="product-img-wrapper">
            ${prod.tryOnAvailable ? `<span class="product-badge product-badge-tryon"><i class="bi bi-camera me-1"></i>Try On</span>` : `<span class="product-badge">${prod.category}</span>`}
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${prod.id})" aria-label="Add to wishlist">
              <i class="bi ${isWishlisted ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
            <img src="${prod.image}" alt="${prod.name}" class="product-img" loading="lazy" />
            <div class="product-actions-overlay">
              <button class="btn btn-sm btn-styleva-dark flex-grow-1" onclick="openQuickView(${prod.id})">
                <i class="bi bi-eye me-1"></i> Quick View
              </button>
            </div>
          </div>
          <div class="product-body">
            <div class="product-category">${prod.gender} • ${prod.subcategory}</div>
            <h5 class="product-title">${prod.name}</h5>
            <div class="d-flex align-items-center justify-content-between mt-2">
              <span class="product-price">${formatPrice(prod.price)}</span>
              <div class="star-rating">
                <i class="bi bi-star-fill"></i> ${prod.rating}
              </div>
            </div>
            <div class="mt-3 d-flex gap-2">
              <button class="btn btn-sm btn-styleva-outline w-100" onclick="addToCart(${prod.id})">
                <i class="bi bi-bag-plus me-1"></i> Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================
// 4. SEARCH & FILTERS
// ==========================================
function initFilterControls() {
  const searchInput = document.getElementById('productSearchInput');
  const categorySelect = document.getElementById('filterCategory');
  const sortSelect = document.getElementById('filterSort');
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => applyFilters());
  }
  if (categorySelect) {
    categorySelect.addEventListener('change', () => applyFilters());
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', () => applyFilters());
  }
}

function filterByMainCategory(catName) {
  const catSelect = document.getElementById('filterCategory');
  if (catSelect) {
    catSelect.value = catName;
  }
  applyFilters();
  const target = document.getElementById('shopSection');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

function filterByGenderTab(gender, btnEl) {
  document.querySelectorAll('.tab-btn-gender').forEach(b => b.classList.remove('active', 'btn-styleva-dark'));
  document.querySelectorAll('.tab-btn-gender').forEach(b => b.classList.add('btn-styleva-outline'));
  btnEl.classList.remove('btn-styleva-outline');
  btnEl.classList.add('btn-styleva-dark', 'active');
  
  if (gender === 'All') {
    currentFilteredProducts = [...PRODUCTS];
  } else {
    currentFilteredProducts = PRODUCTS.filter(p => p.gender === gender || p.gender === 'Unisex');
  }
  renderProductGrid(currentFilteredProducts);
}

function applyFilters() {
  const searchTerm = (document.getElementById('productSearchInput')?.value || '').toLowerCase().trim();
  const category = document.getElementById('filterCategory')?.value || 'All';
  const sort = document.getElementById('filterSort')?.value || 'featured';
  
  let result = PRODUCTS.filter(prod => {
    const matchesSearch = prod.name.toLowerCase().includes(searchTerm) || 
                          prod.category.toLowerCase().includes(searchTerm) ||
                          prod.subcategory.toLowerCase().includes(searchTerm) ||
                          prod.type.toLowerCase().includes(searchTerm);
    const matchesCategory = category === 'All' || prod.category === category;
    return matchesSearch && matchesCategory;
  });
  
  if (sort === 'price-low') {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  }
  
  currentFilteredProducts = result;
  renderProductGrid(result);
}

function resetFilters() {
  const searchInput = document.getElementById('productSearchInput');
  const categorySelect = document.getElementById('filterCategory');
  const sortSelect = document.getElementById('filterSort');
  if (searchInput) searchInput.value = '';
  if (categorySelect) categorySelect.value = 'All';
  if (sortSelect) sortSelect.value = 'featured';
  applyFilters();
}

// ==========================================
// 5. CART MANAGEMENT
// ==========================================
function addToCart(productId, selectedSize = null, selectedColor = null) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  const size = selectedSize || (product.sizes ? product.sizes[0] : 'Standard');
  const color = selectedColor || (product.colors ? product.colors[0] : 'Default');
  
  const existingIndex = cartState.findIndex(item => item.id === productId && item.size === size && item.color === color);
  
  if (existingIndex > -1) {
    cartState[existingIndex].qty += 1;
  } else {
    cartState.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      color: color,
      qty: 1
    });
  }
  
  saveCart();
  updateCartBadge();
  renderCartOffcanvas();
  showToast(`Added "${product.name}" to your shopping bag!`);
}

function removeFromCart(index) {
  cartState.splice(index, 1);
  saveCart();
  updateCartBadge();
  renderCartOffcanvas();
}

function updateCartQty(index, change) {
  if (!cartState[index]) return;
  cartState[index].qty += change;
  if (cartState[index].qty <= 0) {
    cartState.splice(index, 1);
  }
  saveCart();
  updateCartBadge();
  renderCartOffcanvas();
}

function saveCart() {
  localStorage.setItem('styleva_cart', JSON.stringify(cartState));
}

function updateCartBadge() {
  const totalItems = cartState.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count-badge').forEach(el => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? 'flex' : 'none';
  });
}

function renderCartOffcanvas() {
  const container = document.getElementById('cartItemsContainer');
  const totalEl = document.getElementById('cartSubtotalAmount');
  if (!container) return;
  
  if (cartState.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5">
        <i class="bi bi-bag-x fs-1 text-muted mb-3 d-block"></i>
        <h5 class="font-heading mb-2">Your Shopping Bag is Empty</h5>
        <p class="text-muted fs-7">Discover our latest collection and build your signature look.</p>
        <button class="btn btn-styleva-primary btn-sm mt-3" data-bs-dismiss="offcanvas">Start Shopping</button>
      </div>
    `;
    if (totalEl) totalEl.textContent = '₦0';
    return;
  }
  
  let subtotal = 0;
  container.innerHTML = cartState.map((item, index) => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;
    return `
      <div class="d-flex gap-3 align-items-center mb-3 pb-3 border-bottom">
        <img src="${item.image}" alt="${item.name}" style="width: 70px; height: 85px; object-fit: cover; border-radius: 8px;" />
        <div class="flex-grow-1">
          <h6 class="mb-1 font-heading" style="font-size: 0.92rem;">${item.name}</h6>
          <div class="text-muted small mb-1">Size: ${item.size} • Color: ${item.color}</div>
          <div class="fw-bold text-rose" style="color: var(--styleva-deep-rose);">${formatPrice(item.price)}</div>
          <div class="d-flex align-items-center gap-2 mt-2">
            <button class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="updateCartQty(${index}, -1)">-</button>
            <span class="small fw-semibold">${item.qty}</span>
            <button class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="updateCartQty(${index}, 1)">+</button>
          </div>
        </div>
        <button class="btn btn-link text-danger p-0" onclick="removeFromCart(${index})" title="Remove item">
          <i class="bi bi-trash fs-5"></i>
        </button>
      </div>
    `;
  }).join('');
  
  if (totalEl) {
    totalEl.textContent = formatPrice(subtotal);
  }
}

// ==========================================
// 6. WISHLIST MANAGEMENT
// ==========================================
function toggleWishlist(productId) {
  const index = wishlistState.findIndex(p => p.id === productId);
  const product = PRODUCTS.find(p => p.id === productId);
  
  if (index > -1) {
    wishlistState.splice(index, 1);
    showToast(`Removed from your wishlist.`);
  } else if (product) {
    wishlistState.push(product);
    showToast(`Saved "${product.name}" to your wishlist!`);
  }
  
  localStorage.setItem('styleva_wishlist', JSON.stringify(wishlistState));
  updateWishlistBadge();
  renderProductGrid(currentFilteredProducts);
  renderWishlistModal();
}

function updateWishlistBadge() {
  document.querySelectorAll('.wishlist-count-badge').forEach(el => {
    el.textContent = wishlistState.length;
    el.style.display = wishlistState.length > 0 ? 'flex' : 'none';
  });
}

function renderWishlistModal() {
  const container = document.getElementById('wishlistItemsContainer');
  if (!container) return;
  
  if (wishlistState.length === 0) {
    container.innerHTML = `
      <div class="text-center py-4">
        <i class="bi bi-heart fs-1 text-muted mb-2 d-block"></i>
        <p class="text-muted mb-0">Your wishlist is currently empty.</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = wishlistState.map(item => `
    <div class="d-flex align-items-center justify-content-between py-2 border-bottom">
      <div class="d-flex align-items-center gap-3">
        <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 60px; object-fit: cover; border-radius: 6px;" />
        <div>
          <h6 class="mb-0 font-heading" style="font-size: 0.9rem;">${item.name}</h6>
          <span class="small fw-semibold text-rose" style="color: var(--styleva-deep-rose);">${formatPrice(item.price)}</span>
        </div>
      </div>
      <div class="d-flex gap-2">
        <button class="btn btn-sm btn-styleva-primary py-1 px-3" onclick="addToCart(${item.id})">Add to Bag</button>
        <button class="btn btn-sm btn-outline-danger py-1 px-2" onclick="toggleWishlist(${item.id})"><i class="bi bi-x-lg"></i></button>
      </div>
    </div>
  `).join('');
}

// ==========================================
// 7. QUICK VIEW MODAL
// ==========================================
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  const modalEl = document.getElementById('quickViewModal');
  if (!modalEl) return;
  
  document.getElementById('qvProductImage').src = product.image;
  document.getElementById('qvProductTitle').textContent = product.name;
  document.getElementById('qvProductCategory').textContent = `${product.gender} • ${product.category}`;
  document.getElementById('qvProductPrice').textContent = formatPrice(product.price);
  document.getElementById('qvProductDescription').textContent = product.description;
  
  const sizeContainer = document.getElementById('qvSizeContainer');
  sizeContainer.innerHTML = (product.sizes || ['Standard']).map((s, idx) => `
    <input type="radio" class="btn-check" name="qvSize" id="qvSize_${idx}" value="${s}" ${idx===0?'checked':''}>
    <label class="btn btn-sm btn-outline-secondary" for="qvSize_${idx}">${s}</label>
  `).join('');
  
  const colorContainer = document.getElementById('qvColorContainer');
  colorContainer.innerHTML = (product.colors || ['Default']).map((c, idx) => `
    <input type="radio" class="btn-check" name="qvColor" id="qvColor_${idx}" value="${c}" ${idx===0?'checked':''}>
    <label class="btn btn-sm btn-outline-dark" for="qvColor_${idx}">${c}</label>
  `).join('');
  
  const addBtn = document.getElementById('qvAddBtn');
  addBtn.onclick = () => {
    const selectedSize = document.querySelector('input[name="qvSize"]:checked')?.value;
    const selectedColor = document.querySelector('input[name="qvColor"]:checked')?.value;
    addToCart(product.id, selectedSize, selectedColor);
    bootstrap.Modal.getInstance(modalEl)?.hide();
  };
  
  const tryOnBtn = document.getElementById('qvTryOnBtn');
  if (tryOnBtn) {
    if (product.tryOnAvailable) {
      tryOnBtn.style.display = 'inline-flex';
      tryOnBtn.onclick = () => {
        bootstrap.Modal.getInstance(modalEl)?.hide();
        triggerVirtualTryOn(product);
      };
    } else {
      tryOnBtn.style.display = 'none';
    }
  }
  
  const modal = new bootstrap.Modal(modalEl);
  modal.show();
}

// ==========================================
// 8. PERSONAL STYLE QUIZ & RECOMMENDATION ENGINE
// ==========================================
let quizState = { style: 'Streetwear', occasion: 'Everyday', colors: 'Rose' };

function initQuizListeners() {
  document.querySelectorAll('.quiz-step-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const type = btn.dataset.quizType;
      const val = btn.dataset.quizValue;
      
      btn.parentElement.querySelectorAll('.quiz-step-btn').forEach(b => b.classList.remove('selected', 'bg-blush'));
      btn.classList.add('selected');
      
      if (type) quizState[type] = val;
    });
  });
}

function generateStyleRecommendations() {
  const resultBox = document.getElementById('quizRecommendationResult');
  const titleEl = document.getElementById('recStyleTitle');
  const itemsContainer = document.getElementById('recItemsContainer');
  
  if (!resultBox || !itemsContainer) return;
  
  // Rule-based recommendation matching
  let recommendedStyle = quizState.style || 'Streetwear';
  titleEl.textContent = `Curated Look: ${recommendedStyle} Elegance`;
  
  let recProducts = PRODUCTS.filter(p => p.type === recommendedStyle || p.category === 'Skincare' || p.category === 'Makeup').slice(0, 4);
  if (recProducts.length < 4) {
    recProducts = PRODUCTS.slice(0, 4);
  }
  
  itemsContainer.innerHTML = recProducts.map(p => `
    <div class="col-6 col-md-3">
      <div class="card h-100 border-0 shadow-sm text-center p-2">
        <img src="${p.image}" class="card-img-top rounded mb-2" style="height: 160px; object-fit: cover;" alt="${p.name}" />
        <h6 class="font-heading mb-1" style="font-size: 0.85rem;">${p.name}</h6>
        <span class="fw-bold text-rose small mb-2" style="color: var(--styleva-deep-rose);">${formatPrice(p.price)}</span>
        <button class="btn btn-sm btn-styleva-outline" onclick="addToCart(${p.id})">Add Item</button>
      </div>
    </div>
  `).join('');
  
  resultBox.style.display = 'block';
  resultBox.scrollIntoView({ behavior: 'smooth' });
  showToast("Style analysis complete! Here are your curated recommendations.");
}

// ==========================================
// 9. VIRTUAL TRY-ON STUDIO SIMULATION
// ==========================================
let activeTryOnProduct = PRODUCTS[0];

function initTryOnStudio() {
  const tryOnSelector = document.getElementById('tryOnGarmentSelect');
  if (tryOnSelector) {
    tryOnSelector.innerHTML = PRODUCTS.filter(p => p.tryOnAvailable).map(p => `
      <option value="${p.id}">${p.name} (${p.category})</option>
    `).join('');
    
    tryOnSelector.addEventListener('change', (e) => {
      const p = PRODUCTS.find(prod => prod.id === parseInt(e.target.value));
      if (p) triggerVirtualTryOn(p);
    });
  }
}

function triggerVirtualTryOn(product) {
  activeTryOnProduct = product;
  const studioSection = document.getElementById('virtualTryOnSection');
  const statusBadge = document.getElementById('tryOnStatusBadge');
  const overlayImg = document.getElementById('tryOnOverlayImg');
  
  if (studioSection) {
    studioSection.scrollIntoView({ behavior: 'smooth' });
  }
  
  if (statusBadge) {
    statusBadge.className = 'badge bg-warning text-dark px-3 py-2';
    statusBadge.textContent = 'Processing Virtual Fitting...';
  }
  
  setTimeout(() => {
    if (overlayImg) {
      overlayImg.src = product.image;
      overlayImg.style.display = 'block';
      overlayImg.style.opacity = '0.92';
    }
    if (statusBadge) {
      statusBadge.className = 'badge bg-success px-3 py-2';
      statusBadge.textContent = `Preview Ready: ${product.name}`;
    }
    showToast(`Virtual Try-On updated for ${product.name}!`);
  }, 1200);
}

function handleUserPhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const baseImg = document.getElementById('tryOnBaseImg');
    if (baseImg) {
      baseImg.src = e.target.result;
      showToast("Personal photo loaded into Virtual Try-On Studio!");
      if (activeTryOnProduct) {
        triggerVirtualTryOn(activeTryOnProduct);
      }
    }
  };
  reader.readAsDataURL(file);
}

// ==========================================
// 10. SKINCARE ROUTINE BUILDER
// ==========================================
function initRoutineBuilder() {
  // Setup routine builder interaction
}

function generateSkincareRoutine(routineType) {
  const container = document.getElementById('routineOutputContainer');
  if (!container) return;
  
  const routines = {
    morning: [
      { step: "1. Gentle Cleanse", desc: "Formulated for soft lipid barrier hydration.", prod: PRODUCTS[11] },
      { step: "2. Hydrating Serum", desc: "Designed for instant plump moisture lock.", prod: PRODUCTS[6] },
      { step: "3. SPF 50 Shield", desc: "Popular choice for daily sun protection.", prod: PRODUCTS[7] }
    ],
    night: [
      { step: "1. Deep Gel Cleanse", desc: "Purifies residual impurities softly.", prod: PRODUCTS[11] },
      { step: "2. Barrier Moisture", desc: "Suitable for overnight ceramide repair.", prod: PRODUCTS[19] },
      { step: "3. Silk Rest Mask", desc: "Helps prevent skin friction during rest.", prod: PRODUCTS[16] }
    ]
  };
  
  const selectedSteps = routines[routineType] || routines.morning;
  
  container.innerHTML = selectedSteps.map(s => `
    <div class="routine-step-card d-flex align-items-center justify-content-between mb-3">
      <div>
        <h6 class="font-heading mb-1">${s.step}</h6>
        <p class="text-muted small mb-0">${s.desc}</p>
        <span class="fw-bold text-rose small">${s.prod.name} (${formatPrice(s.prod.price)})</span>
      </div>
      <button class="btn btn-sm btn-styleva-outline" onclick="addToCart(${s.prod.id})">Add Step</button>
    </div>
  `).join('');
  
  showToast(`Custom ${routineType} routine generated!`);
}

// ==========================================
// 11. TOAST NOTIFICATIONS
// ==========================================
function showToast(message) {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    document.body.appendChild(toastContainer);
  }
  
  const toastId = 'toast_' + Date.now();
  const toastHtml = `
    <div id="${toastId}" class="toast toast-styleva align-items-center show" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2 fs-7">
          <i class="bi bi-sparkles text-rose"></i>
          <span>${message}</span>
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>
  `;
  
  toastContainer.insertAdjacentHTML('beforeend', toastHtml);
  
  setTimeout(() => {
    const el = document.getElementById(toastId);
    if (el) el.remove();
  }, 3500);
}

// Newsletter Handler
function handleNewsletterSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById('newsletterEmail');
  if (emailInput && emailInput.value) {
    showToast("Welcome to the Styleva Circle! Check your inbox soon.");
    emailInput.value = '';
  }
}

// ==========================================
// 12. CHECKOUT & ORDERS MANAGEMENT
// ==========================================
function updateOrdersBadge() {
  const badges = document.querySelectorAll('.orders-count-badge');
  badges.forEach(badge => {
    badge.textContent = ordersState.length;
    badge.style.display = ordersState.length > 0 ? 'flex' : 'none';
  });
}

function openCheckoutModal() {
  if (cartState.length === 0) {
    showToast('Your shopping bag is empty! Add items before checking out.');
    return;
  }
  
  // Close Cart offcanvas if open
  const cartOffcanvasEl = document.getElementById('cartOffcanvas');
  if (cartOffcanvasEl) {
    const bsOffcanvas = bootstrap.Offcanvas.getInstance(cartOffcanvasEl);
    if (bsOffcanvas) bsOffcanvas.hide();
  }
  
  renderCheckoutSummary();
  const modalEl = document.getElementById('checkoutModal');
  if (modalEl) {
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkoutSummaryItems');
  const subtotalEl = document.getElementById('chkSubtotal');
  const shippingEl = document.getElementById('chkShipping');
  const totalEl = document.getElementById('chkTotal');
  
  if (!container) return;
  
  const subtotal = cartState.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal >= 100000 ? 0 : 2500;
  const total = subtotal + shipping;
  
  container.innerHTML = cartState.map(item => `
    <div class="d-flex align-items-center justify-content-between py-2 border-bottom">
      <div class="d-flex align-items-center gap-2">
        <img src="${item.image}" alt="${item.name}" style="width: 36px; height: 44px; object-fit: cover; border-radius: 2px;" />
        <div>
          <div class="fw-semibold fs-7">${item.name}</div>
          <small class="text-muted">${item.size ? 'Size: ' + item.size + ' | ' : ''}Qty: ${item.qty}</small>
        </div>
      </div>
      <div class="fw-bold fs-7">${formatPrice(item.price * item.qty)}</div>
    </div>
  `).join('');
  
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function processCheckout(e) {
  e.preventDefault();
  
  const name = document.getElementById('chkName').value;
  const email = document.getElementById('chkEmail').value;
  const phone = document.getElementById('chkPhone').value;
  const address = document.getElementById('chkAddress').value;
  const city = document.getElementById('chkCity').value;
  const paymentMethod = document.getElementById('chkPayment').value;
  
  const subtotal = cartState.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal >= 100000 ? 0 : 2500;
  const total = subtotal + shipping;
  const timestamp = Date.now();
  
  const newOrder = {
    id: 'STV-' + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    createdAt: timestamp,
    customer: { name, email, phone, address: `${address}, ${city}` },
    items: cartState.map((item, idx) => ({
      ...item,
      itemId: 'itm_' + timestamp + '_' + idx,
      stage: 'Processing',
      stageUpdated: timestamp
    })),
    subtotal,
    shipping,
    total,
    paymentMethod,
    status: 'Processing'
  };
  
  ordersState.unshift(newOrder);
  localStorage.setItem('styleva_orders', JSON.stringify(ordersState));
  
  // Reset cart
  cartState = [];
  saveCart();
  updateCartBadge();
  renderCartOffcanvas();
  updateOrdersBadge();
  
  // Close checkout modal
  const checkoutModalEl = document.getElementById('checkoutModal');
  if (checkoutModalEl) {
    const modal = bootstrap.Modal.getInstance(checkoutModalEl);
    if (modal) modal.hide();
  }
  
  showToast(`Order Placed Successfully! Real-time tracking enabled for Order #${newOrder.id}`);
  
  // Open Orders modal to display confirmation
  renderOrdersList();
  const ordersModalEl = document.getElementById('ordersModal');
  if (ordersModalEl) {
    const modal = new bootstrap.Modal(ordersModalEl);
    modal.show();
  }
}

// REAL-TIME ORDER STAGE LOGIC
function getItemCurrentStage(item, order) {
  if (item.stage) return item.stage;
  const elapsedSeconds = (Date.now() - (order.createdAt || Date.now())) / 1000;
  if (elapsedSeconds < 30) return 'Processing';
  if (elapsedSeconds < 90) return 'Shipped';
  return 'Delivered';
}

function advanceItemStage(orderId, itemId) {
  const order = ordersState.find(o => o.id === orderId);
  if (!order) return;
  
  const item = order.items.find(i => i.itemId === itemId);
  if (!item) return;
  
  const current = getItemCurrentStage(item, order);
  let nextStage = 'Processing';
  if (current === 'Processing') nextStage = 'Shipped';
  else if (current === 'Shipped') nextStage = 'Delivered';
  else if (current === 'Delivered') nextStage = 'Processing';
  
  item.stage = nextStage;
  item.stageUpdated = Date.now();
  
  // Update overall order status based on items
  const stages = order.items.map(i => getItemCurrentStage(i, order));
  if (stages.every(s => s === 'Delivered')) order.status = 'Delivered';
  else if (stages.some(s => s === 'Shipped' || s === 'Delivered')) order.status = 'In Transit / Shipped';
  else order.status = 'Processing';
  
  localStorage.setItem('styleva_orders', JSON.stringify(ordersState));
  renderOrdersList();
  showToast(`Item "${item.name}" updated to stage: ${nextStage}!`);
}

function advanceAllOrderItems(orderId) {
  const order = ordersState.find(o => o.id === orderId);
  if (!order) return;
  
  let newStage = 'Shipped';
  const firstStage = getItemCurrentStage(order.items[0], order);
  if (firstStage === 'Processing') newStage = 'Shipped';
  else if (firstStage === 'Shipped') newStage = 'Delivered';
  else newStage = 'Processing';
  
  order.items.forEach(item => {
    item.stage = newStage;
    item.stageUpdated = Date.now();
  });
  
  order.status = newStage === 'Delivered' ? 'Delivered' : (newStage === 'Shipped' ? 'In Transit / Shipped' : 'Processing');
  
  localStorage.setItem('styleva_orders', JSON.stringify(ordersState));
  renderOrdersList();
  showToast(`All items in Order #${orderId} updated to: ${newStage}!`);
}

function createDemoOrder() {
  const demoOrder = {
    id: 'STV-' + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    createdAt: Date.now() - 15000,
    customer: { name: 'Justish Y.', email: 'Justishy012@icloud.com', phone: '+234 808 297 7161', address: 'Plot 12 Victoria Island, Lagos' },
    items: [
      { ...PRODUCTS[0], itemId: 'itm_demo_1', qty: 1, size: 'L', color: 'Black', stage: 'Processing', stageUpdated: Date.now() - 15000 },
      { ...PRODUCTS[5], itemId: 'itm_demo_2', qty: 2, size: 'Standard', color: 'Rose Quartz', stage: 'Shipped', stageUpdated: Date.now() - 10000 }
    ],
    subtotal: 70000,
    shipping: 0,
    total: 70000,
    paymentMethod: 'Debit Card / Paystack',
    status: 'In Transit / Shipped'
  };
  
  ordersState.unshift(demoOrder);
  localStorage.setItem('styleva_orders', JSON.stringify(ordersState));
  updateOrdersBadge();
  renderOrdersList();
  showToast('Demo tracking order generated! Watch items progress through stages.');
}

function renderOrdersList() {
  const container = document.getElementById('ordersListContainer');
  if (!container) return;
  
  if (ordersState.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5">
        <i class="bi bi-broadcast fs-1 text-muted d-block mb-3"></i>
        <h5 class="font-heading mb-2">No Active Orders Found</h5>
        <p class="text-muted small mb-4">You haven't placed any orders yet. Place a new order or generate a live demo order to test tracking!</p>
        <div class="d-flex justify-content-center gap-2">
          <button class="btn btn-styleva-primary px-4" data-bs-dismiss="modal">
            Start Shopping <i class="bi bi-bag-plus ms-1"></i>
          </button>
          <button class="btn btn-styleva-outline px-4" onclick="createDemoOrder()">
            <i class="bi bi-lightning-charge me-1"></i> Demo Tracking Order
          </button>
        </div>
      </div>
    `;
    return;
  }
  
  container.innerHTML = `
    <div class="d-flex align-items-center justify-content-between bg-dark p-3 rounded mb-4 border border-secondary border-opacity-25">
      <div class="d-flex align-items-center gap-2">
        <span class="spinner-grow spinner-grow-sm text-success" role="status" aria-hidden="true"></span>
        <span class="fw-semibold small"><i class="bi bi-broadcast me-1 text-cyan"></i> Real-Time Live Order Dispatch Active</span>
      </div>
      <button class="btn btn-sm btn-styleva-outline fs-7" onclick="createDemoOrder()">
        <i class="bi bi-plus-circle me-1"></i> Add Demo Order
      </button>
    </div>
  ` + ordersState.map(ord => {
    // Sanitize item structures if missing fields
    if (!ord.items) ord.items = [];
    ord.items = ord.items.map((item, idx) => ({
      ...item,
      itemId: item.itemId || ('itm_' + ord.id + '_' + idx)
    }));
    
    return `
      <div class="order-card">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3 pb-2 border-bottom">
          <div>
            <span class="order-header-badge me-2">#${ord.id}</span>
            <span class="text-muted small">${ord.date}</span>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-xs btn-styleva-outline py-1 px-2 fs-7" onclick="advanceAllOrderItems('${ord.id}')" title="Advance all items to next stage">
              <i class="bi bi-fast-forward-fill text-warning me-1"></i> Advance Order Stage
            </button>
            <span class="badge border order-status-confirmed"><i class="bi bi-shield-check me-1"></i> ${ord.status || 'Processing'}</span>
            <span class="fw-bold text-rose fs-6">${formatPrice(ord.total)}</span>
          </div>
        </div>
        
        <!-- ITEM REAL-TIME TRACKING LIST -->
        <div class="space-y-3 mb-3">
          ${ord.items.map(item => {
            const currentStage = getItemCurrentStage(item, ord);
            let stageBadgeClass = 'stage-badge-processing';
            let stageIcon = 'bi-box-seam';
            let stageLabel = 'Processing';
            let progressWidth = '0%';
            let statusDetail = 'Warehouse team is inspecting & packing your item.';

            if (currentStage === 'Shipped') {
              stageBadgeClass = 'stage-badge-shipped';
              stageIcon = 'bi-truck';
              stageLabel = 'Shipped';
              progressWidth = '50%';
              statusDetail = `In transit via Styleva Express Courier • Waybill #${item.itemId ? item.itemId.slice(-6) : 'STV482'}`;
            } else if (currentStage === 'Delivered') {
              stageBadgeClass = 'stage-badge-delivered';
              stageIcon = 'bi-check-circle-fill';
              stageLabel = 'Delivered';
              progressWidth = '100%';
              statusDetail = `Delivered & signed for at ${ord.customer?.address || 'destination'}.`;
            }

            const isProcessingActive = currentStage === 'Processing';
            const isProcessingDone = currentStage === 'Shipped' || currentStage === 'Delivered';
            const isShippedActive = currentStage === 'Shipped';
            const isShippedDone = currentStage === 'Delivered';
            const isDeliveredActive = currentStage === 'Delivered';

            return `
              <div class="order-item-card">
                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2">
                  <div class="d-flex align-items-center gap-3">
                    <img src="${item.image}" alt="${item.name}" class="order-item-thumb" />
                    <div>
                      <h6 class="fw-bold mb-1 fs-6">${item.name}</h6>
                      <div class="text-muted small">
                        ${item.size ? 'Size: ' + item.size + ' • ' : ''}${item.color ? 'Color: ' + item.color + ' • ' : ''}Qty: ${item.qty} (${formatPrice(item.price)})
                      </div>
                    </div>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <span class="badge ${stageBadgeClass} px-2 py-1"><i class="bi ${stageIcon} me-1"></i> ${stageLabel}</span>
                    <button class="btn btn-sm btn-styleva-outline py-0 px-2 fs-7" onclick="advanceItemStage('${ord.id}', '${item.itemId}')" title="Advance item stage">
                      Stage <i class="bi bi-chevron-right"></i>
                    </button>
                  </div>
                </div>

                <!-- Item Progress Stepper -->
                <div class="item-stepper-wrapper">
                  <div class="item-stepper">
                    <div class="item-stepper-progress" style="width: ${progressWidth};"></div>
                    
                    <!-- Processing Node -->
                    <div class="stepper-node ${isProcessingDone ? 'completed' : ''} ${isProcessingActive ? 'active' : ''}">
                      <div class="stepper-icon-box">
                        <i class="bi ${isProcessingDone ? 'bi-check-lg' : 'bi-box-seam'}"></i>
                      </div>
                      <span>Processing</span>
                    </div>

                    <!-- Shipped Node -->
                    <div class="stepper-node shipped ${isShippedDone ? 'completed' : ''} ${isShippedActive ? 'active' : ''}">
                      <div class="stepper-icon-box">
                        <i class="bi ${isShippedDone ? 'bi-check-lg' : 'bi-truck'}"></i>
                      </div>
                      <span>Shipped</span>
                    </div>

                    <!-- Delivered Node -->
                    <div class="stepper-node ${isDeliveredActive ? 'completed active' : ''}">
                      <div class="stepper-icon-box">
                        <i class="bi bi-house-check"></i>
                      </div>
                      <span>Delivered</span>
                    </div>
                  </div>
                  <div class="d-flex align-items-center justify-content-between mt-2 pt-1 small text-muted">
                    <span class="text-truncate" style="max-width: 80%;"><i class="bi bi-info-circle me-1"></i> ${statusDetail}</span>
                    <span class="font-monospace fs-7 text-cyan"><i class="bi bi-broadcast me-1 text-success"></i> Live</span>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 border-top">
          <div class="small text-muted">
            <i class="bi bi-geo-alt me-1"></i> Deliver to: <strong>${ord.customer?.name || 'Customer'}</strong> (${ord.customer?.address || 'N/A'})
          </div>
          <button class="btn btn-sm btn-styleva-outline" onclick="reorderOrderItems('${ord.id}')">
            <i class="bi bi-arrow-repeat me-1"></i> Reorder All
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Live background timer to update tracking modal if open
setInterval(() => {
  const modalEl = document.getElementById('ordersModal');
  if (modalEl && modalEl.classList.contains('show')) {
    renderOrdersList();
  }
}, 8000);

function reorderOrderItems(orderId) {
  const order = ordersState.find(o => o.id === orderId);
  if (!order) return;
  
  order.items.forEach(item => {
    const existing = cartState.find(c => c.id === item.id);
    if (existing) {
      existing.qty += item.qty;
    } else {
      cartState.push({ ...item });
    }
  });
  
  saveCart();
  updateCartBadge();
  renderCartOffcanvas();
  showToast(`Added all ${order.items.length} items from order #${orderId} back to your bag!`);
  
  // Close orders modal and open cart
  const ordersModalEl = document.getElementById('ordersModal');
  if (ordersModalEl) {
    bootstrap.Modal.getInstance(ordersModalEl)?.hide();
  }
  
  const cartOffcanvasEl = document.getElementById('cartOffcanvas');
  if (cartOffcanvasEl) {
    const bsOffcanvas = new bootstrap.Offcanvas(cartOffcanvasEl);
    bsOffcanvas.show();
  }
}

// ==========================================
// 13. CONTACT FORM HANDLER
// ==========================================
function handleContactFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const subject = document.getElementById('contactSubject').value || 'Inquiry';
  const message = document.getElementById('contactMessage').value;
  
  if (name && email && message) {
    showToast(`Thank you, ${name}! Your direct message has been sent successfully.`);
    e.target.reset();
  }
}
