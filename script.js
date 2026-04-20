/* ═══════════════════════════════════════════
   DATA — PRODUCTS
═══════════════════════════════════════════ */
const PRODUCTS = [
  {
    id:1, name:'Wireless Noise-Cancelling Headphones', category:'electronics',
    price:249, oldPrice:329, rating:4.8, reviews:312, badge:'sale',
    img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
    desc:'Premium over-ear headphones with 40-hour battery life, industry-leading active noise cancellation, and Hi-Res Audio certification.',
    sizes:[], colors:['black','gold','white'],
    specs:{Battery:'40 hrs',Connectivity:'Bluetooth 5.3',Weight:'254g',Driver:'40mm'},
    inStock:true
  },
  {
    id:2, name:'Pro Smartwatch Series X', category:'electronics',
    price:399, oldPrice:499, rating:4.7, reviews:189, badge:'sale',
    img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
    desc:'Next-generation smartwatch with health monitoring, GPS, ECG sensor, and 14-day battery life in a premium titanium case.',
    sizes:['38mm','42mm','46mm'], colors:['black','gold','navy'],
    specs:{Display:'AMOLED',Battery:'14 days',GPS:'Yes',Water:'50m'},
    inStock:true
  },
  {
    id:3, name:'Merino Wool Cashmere Blend Coat', category:'fashion',
    price:189, oldPrice:null, rating:4.6, reviews:74, badge:'new',
    img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=600&fit=crop',
    desc:'Luxuriously soft merino-cashmere coat. Ethically sourced, naturally temperature-regulating, and timeless in design.',
    sizes:['XS','S','M','L','XL','XXL'], colors:['black','white','navy'],
    specs:{Material:'70% Merino, 30% Cashmere',Fit:'Relaxed',Care:'Dry Clean',Origin:'Italy'},
    inStock:true
  },
  {
    id:4, name:'Carbon Fibre Running Shoes', category:'sports',
    price:329, oldPrice:420, rating:4.9, reviews:503, badge:'hot',
    img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop',
    desc:'Race-day performance with carbon fibre plate technology. Engineered for speed with responsive cushioning for every stride.',
    sizes:['7','8','9','10','11','12','13'], colors:['black','red','gold'],
    specs:{Drop:'8mm',Weight:'195g',Upper:'Engineered Mesh',Stack:'34mm'},
    inStock:true
  },
  {
    id:5, name:'360° Wireless Portable Speaker', category:'electronics',
    price:149, oldPrice:199, rating:4.5, reviews:241, badge:'sale',
    img:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop',
    desc:'Omnidirectional sound with deep bass radiators, IPX7 waterproofing, and 24-hour battery. Perfect for any environment.',
    sizes:[], colors:['black','white','green'],
    specs:{Battery:'24 hrs',Watts:'30W',Waterproof:'IPX7',Range:'30m'},
    inStock:true
  },
  {
    id:6, name:'Scandinavian Marble Floor Lamp', category:'home',
    price:385, oldPrice:null, rating:4.4, reviews:58, badge:'new',
    img:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=600&fit=crop',
    desc:'Sculptural floor lamp with genuine marble base and hand-blown glass shade. Three-step dimmer with memory function.',
    sizes:[], colors:['white','black'],
    specs:{Height:'155cm',Bulb:'E27',Wattage:'60W max',Material:'Marble & Glass'},
    inStock:true
  },
  {
    id:7, name:'Slim-Fit Italian Denim Jacket', category:'fashion',
    price:229, oldPrice:289, rating:4.6, reviews:127, badge:'sale',
    img:'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop',
    desc:'Premium selvedge denim from Italian mills. Slim-fit silhouette with hand-finished seams and horn buttons.',
    sizes:['XS','S','M','L','XL'], colors:['navy','black'],
    specs:{Denim:'12oz Selvedge',Origin:'Made in Italy',Wash:'Enzyme Wash',Fit:'Slim'},
    inStock:true
  },
  {
    id:8, name:'Natural Cork Yoga Mat Pro', category:'sports',
    price:98, oldPrice:null, rating:4.8, reviews:89, badge:'new',
    img:'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=600&fit=crop',
    desc:'Anti-slip natural cork surface with 5mm natural rubber base. Antimicrobial, eco-certified, and designed for serious practice.',
    sizes:[], colors:['natural','black'],
    specs:{Thickness:'5mm',Material:'Cork + NR',Length:'183cm',Weight:'2.1kg'},
    inStock:true
  },
  {
    id:9, name:'Full-Grain Leather Backpack', category:'fashion',
    price:279, oldPrice:359, rating:4.7, reviews:163, badge:'sale',
    img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop',
    desc:'Full-grain leather that develops a beautiful patina over time. Fits 16" laptop, with hidden magnetic pockets.',
    sizes:[], colors:['black','gold'],
    specs:{Leather:'Full-Grain Vachetta',Capacity:'22L',Laptop:'Up to 16"',Hardware:'Gunmetal'},
    inStock:true
  },
  {
    id:10, name:'Cast Iron Precision Kitchen Scale', category:'home',
    price:79, oldPrice:110, rating:4.3, reviews:47, badge:'sale',
    img:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop',
    desc:'High-precision digital scale with 0.1g accuracy up to 5kg. Tare function, unit conversion, and minimal industrial design.',
    sizes:[], colors:['black','white'],
    specs:{Accuracy:'0.1g',Capacity:'5kg',Units:'g/oz/lb/ml',Battery:'2× AAA'},
    inStock:true
  },
  {
    id:11, name:'Mechanical Gaming Keyboard TKL', category:'electronics',
    price:189, oldPrice:239, rating:4.8, reviews:347, badge:'hot',
    img:'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=600&fit=crop',
    desc:'Tenkeyless RGB mechanical keyboard with hot-swappable switches, per-key lighting, and aircraft-grade aluminium frame.',
    sizes:[], colors:['black','white'],
    specs:{Layout:'TKL 87-key',Switches:'Hot-swap',Polling:'1000Hz',Cable:'Braided USB-C'},
    inStock:true
  },
  {
    id:12, name:'Luxury Weighted Blanket Set', category:'home',
    price:195, oldPrice:250, rating:4.9, reviews:92, badge:'new',
    img:'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=600&h=600&fit=crop',
    desc:'Glass-bead weighted blanket with double-layer cooling fabric and satin trim. Includes duvet cover in organic cotton.',
    sizes:['Single','Double','King'], colors:['white','navy','gold'],
    specs:{Weight:'6.8kg',Fill:'Glass Beads',Cover:'Organic Cotton',Care:'Machine Wash'},
    inStock:true
  },
];

/* ═══════════════════════════════════════════
   STATE
═══════════════════════════════════════════ */
let state = {
  query: '',
  category: 'all',
  maxPrice: 500,
  minRating: 0,
  sort: 'default',
  view: 'grid',
  page: 1,
  itemsPerPage: 8,
  wishlist: new Set(JSON.parse(localStorage.getItem('luxe_wish') || '[]')),
  cart: JSON.parse(localStorage.getItem('luxe_cart') || '[]'),
  selectedColor: null,
  filtered: [],
};

/* ═══════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════ */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

function fmt(n) {
  return new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', minimumFractionDigits:0 }).format(n);
}

function stars(r) {
  const full = Math.floor(r);
  const half = r % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
}

function debounce(fn, ms) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
}

function clamp(val, min, max) { return Math.min(Math.max(val, min), max); }

function saveLocal() {
  localStorage.setItem('luxe_wish', JSON.stringify([...state.wishlist]));
  localStorage.setItem('luxe_cart', JSON.stringify(state.cart));
}

function escHtml(str) {
  return str.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function escRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/* ═══════════════════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════════════════ */
const dot  = $('cursor-dot');
const ring = $('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
})();

/* ═══════════════════════════════════════════
   SCROLL PROGRESS BAR
═══════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const total = document.body.scrollHeight - innerHeight;
  const pct   = total > 0 ? (scrollY / total) * 100 : 0;
  const bar = $('readProgress');
  bar.style.width = pct + '%';
  bar.setAttribute('aria-valuenow', Math.round(pct));
});

/* ═══════════════════════════════════════════
   COUNTER ANIMATION
═══════════════════════════════════════════ */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const step = target / 60;
  const tick = () => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + suffix;
    if (start < target) requestAnimationFrame(tick);
  };
  tick();
}

/* ═══════════════════════════════════════════
   MARQUEE BUILD
═══════════════════════════════════════════ */
function buildMarquee() {
  const items = [
    'Free Shipping Over $100',
    'New Arrivals Weekly',
    '30-Day Returns',
    'Member Exclusive Access',
    'Sustainably Sourced',
    'Handcrafted Quality'
  ];
  const double = [...items, ...items];
  const track  = $('marqueeTrack');
  track.innerHTML = double.map(t =>
    `<span class="marquee-item">${t}<span class="marquee-dot"></span></span>`
  ).join('');
}

/* ═══════════════════════════════════════════
   FILTER & SORT
═══════════════════════════════════════════ */
function applyFilters() {
  const ratingChecks = ['r5','r4','r3']
    .filter(id => $(id) && $(id).checked)
    .map(id => parseInt($(id).value));
  const minR = ratingChecks.length ? Math.min(...ratingChecks) : 0;
  state.minRating = minR;

  let list = PRODUCTS.filter(p => {
    const catOk   = state.category === 'all' || p.category === state.category;
    const priceOk = p.price <= state.maxPrice;
    const rateOk  = p.rating >= state.minRating;
    const qOk     = !state.query
      || p.name.toLowerCase().includes(state.query.toLowerCase())
      || p.category.toLowerCase().includes(state.query.toLowerCase());
    return catOk && priceOk && rateOk && qOk;
  });

  if (state.sort === 'price-asc')  list.sort((a,b) => a.price - b.price);
  else if (state.sort === 'price-desc') list.sort((a,b) => b.price - a.price);
  else if (state.sort === 'rating') list.sort((a,b) => b.rating - a.rating);
  else if (state.sort === 'name')   list.sort((a,b) => a.name.localeCompare(b.name));

  state.filtered = list;
  state.page = 1;
  renderGrid();
  updateCounts();
}

function updateCounts() {
  const cats = ['all','electronics','fashion','home','sports'];
  cats.forEach(c => {
    const el = $('cnt-' + c);
    if (!el) return;
    const n = c === 'all'
      ? PRODUCTS.length
      : PRODUCTS.filter(p => p.category === c).length;
    el.textContent = n;
  });
}

function filterCategory(cat, btn) {
  state.category = cat;
  $$('.cat-pill').forEach(b => b.classList.remove('active'));
  if (btn) {
    btn.classList.add('active');
  } else {
    const target = document.querySelector(`.cat-pill[data-cat="${cat}"]`);
    if (target) target.classList.add('active');
  }
  applyFilters();
}

function onPriceChange(val) {
  state.maxPrice = parseInt(val);
  $('priceDisplay').textContent = '$' + val;
  applyFilters();
}

function onSort(val) {
  state.sort = val;
  const sel = $('sortSelect');
  if (sel) sel.value = val;
  $$('input[name="sortR"]').forEach(r => { if (r.value === val) r.checked = true; });
  applyFilters();
}

function resetAllFilters() {
  state.category  = 'all';
  state.maxPrice  = 500;
  state.minRating = 0;
  state.sort      = 'default';
  state.query     = '';
  $('searchInput').value    = '';
  $('priceRange').value     = 500;
  $('priceDisplay').textContent = '$500';
  $$('.cat-pill').forEach(b => b.classList.remove('active'));
  const allPill = document.querySelector('.cat-pill[data-cat="all"]');
  if (allPill) allPill.classList.add('active');
  ['r5','r4','r3'].forEach(id => { if ($(id)) $(id).checked = false; });
  const sel = $('sortSelect');
  if (sel) sel.value = 'default';
  const defRadio = document.querySelector('input[name="sortR"][value="default"]');
  if (defRadio) defRadio.checked = true;
  applyFilters();
  showToast('✓', 'Filters reset', 'All filters cleared', 'success');
}

function toggleSwatch(el, color) {
  $$('.swatch').forEach(s => s.classList.remove('active'));
  if (state.selectedColor === color) {
    state.selectedColor = null;
  } else {
    state.selectedColor = color;
    el.classList.add('active');
  }
}

function scrollToShop() {
  $('shopSection').scrollIntoView({ behavior:'smooth' });
}

/* ═══════════════════════════════════════════
   SEARCH
═══════════════════════════════════════════ */
const searchInput    = $('searchInput');
const searchClear    = $('searchClear');
const searchDropdown = $('searchDropdown');

function doSearch(val) {
  state.query = val.trim();
  searchClear.classList.toggle('visible', val.length > 0);
  if (val.length > 0) showSearchDropdown(val);
  else closeSearchDropdown();
  applyFilters();
}

function showSearchDropdown(q) {
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.category.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 6);

  if (matches.length === 0) {
    searchDropdown.innerHTML = `<div class="search-no-result">No products found for "<strong>${escHtml(q)}</strong>"</div>`;
  } else {
    searchDropdown.innerHTML = matches.map(p => {
      const highlighted = p.name.replace(
        new RegExp(`(${escRegex(q)})`, 'gi'),
        '<mark>$1</mark>'
      );
      return `<div class="search-result-item" role="option"
                   onclick="pickSearchResult(${p.id})" tabindex="0"
                   onkeydown="if(event.key==='Enter')pickSearchResult(${p.id})">
        <img src="${p.img}" alt="${p.name}" class="search-result-img" loading="lazy" />
        <div class="search-result-info">
          <div class="search-result-name">${highlighted}</div>
          <div class="search-result-price">${fmt(p.price)}</div>
        </div>
      </div>`;
    }).join('');
  }
  searchDropdown.classList.add('open');
}

function closeSearchDropdown() {
  searchDropdown.classList.remove('open');
}

function pickSearchResult(id) {
  closeSearchDropdown();
  searchInput.value = '';
  state.query = '';
  searchClear.classList.remove('visible');
  applyFilters();
  openModal(id);
}

searchInput.addEventListener('input', debounce(e => doSearch(e.target.value), 180));
searchInput.addEventListener('focus', () => {
  if (searchInput.value) showSearchDropdown(searchInput.value);
});
searchClear.addEventListener('click', () => {
  searchInput.value = '';
  doSearch('');
  searchInput.focus();
});
document.addEventListener('click', e => {
  if (!e.target.closest('.nav-search')) closeSearchDropdown();
});
searchInput.addEventListener('keydown', e => {
  if (e.key === 'Escape') { searchInput.blur(); closeSearchDropdown(); }
});

/* ═══════════════════════════════════════════
   RENDER GRID
═══════════════════════════════════════════ */
function renderGrid() {
  const grid   = $('productGrid');
  const total  = state.filtered.length;
  const start  = (state.page - 1) * state.itemsPerPage;
  const slice  = state.filtered.slice(start, start + state.itemsPerPage);
  const isList = state.view === 'list';

  $('resultInfo').innerHTML = `Showing <strong>${slice.length}</strong> of <strong>${total}</strong> products`;

  if (slice.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" role="status">
        <div class="empty-icon-wrap" aria-hidden="true">🔍</div>
        <h3>No products found</h3>
        <p>Try adjusting your filters or search query.</p>
      </div>`;
    $('pagination').innerHTML = '';
    return;
  }

  grid.className = isList ? 'list-view' : '';
  grid.style.gridTemplateColumns = isList ? '1fr' : '';

  grid.innerHTML = slice.map((p, idx) => {
    const isWished = state.wishlist.has(p.id);
    const disc = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const delay = idx * 60;
    const listClass = isList ? ' list-view-card' : '';
    return `
    <article class="product-card${listClass}" style="animation-delay:${delay}ms"
             onclick="openModal(${p.id})" tabindex="0" role="article"
             aria-label="${p.name}"
             onkeydown="if(event.key==='Enter')openModal(${p.id})">
      <div class="card-media">
        <img src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="400" />
        ${p.badge ? `<span class="card-badge badge-${p.badge}">${p.badge.toUpperCase()}</span>` : ''}
        <button class="wish-btn ${isWished ? 'active' : ''}"
                onclick="toggleWish(event,${p.id})"
                aria-label="${isWished ? 'Remove from wishlist' : 'Add to wishlist'}">
          <svg viewBox="0 0 24 24" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <div class="card-quick-add">
          <button class="quick-add-btn" onclick="quickAdd(event,${p.id})">+ Add to Cart</button>
        </div>
      </div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-name">${p.name}</h3>
        <div class="card-rating-row">
          <span class="stars-gold" aria-label="${p.rating} out of 5 stars">${stars(p.rating)}</span>
          <span class="rating-num">${p.rating} (${p.reviews})</span>
        </div>
        <div class="card-price-row">
          <span class="price-current">${fmt(p.price)}</span>
          ${p.oldPrice
            ? `<span class="price-was">${fmt(p.oldPrice)}</span>
               <span class="price-off-tag">-${disc}%</span>`
            : ''}
        </div>
      </div>
    </article>`;
  }).join('');

  renderPagination(total);
  observeCards();
}

/* ═══════════════════════════════════════════
   PAGINATION
═══════════════════════════════════════════ */
function renderPagination(total) {
  const pages = Math.ceil(total / state.itemsPerPage);
  const pg = $('pagination');
  if (pages <= 1) { pg.innerHTML = ''; return; }

  let html = `<button class="pg-btn" onclick="goPage(${state.page - 1})"
    ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page">‹</button>`;

  for (let i = 1; i <= pages; i++) {
    html += `<button class="pg-btn ${i === state.page ? 'active' : ''}"
      onclick="goPage(${i})" aria-label="Page ${i}"
      aria-current="${i === state.page ? 'page' : 'false'}">${i}</button>`;
  }

  html += `<button class="pg-btn" onclick="goPage(${state.page + 1})"
    ${state.page === pages ? 'disabled' : ''} aria-label="Next page">›</button>`;

  pg.innerHTML = html;
}

function goPage(n) {
  state.page = n;
  renderGrid();
  $('shopSection').scrollIntoView({ behavior:'smooth' });
}

/* ═══════════════════════════════════════════
   VIEW TOGGLE
═══════════════════════════════════════════ */
function setView(mode) {
  state.view = mode;
  $('gridViewBtn').classList.toggle('active', mode === 'grid');
  $('listViewBtn').classList.toggle('active', mode === 'list');
  $('gridViewBtn').setAttribute('aria-pressed', mode === 'grid');
  $('listViewBtn').setAttribute('aria-pressed', mode === 'list');
  renderGrid();
}

/* ═══════════════════════════════════════════
   WISHLIST
═══════════════════════════════════════════ */
function toggleWish(e, id) {
  e.stopPropagation();
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    showToast('♡', 'Removed', 'Removed from wishlist', 'info');
  } else {
    state.wishlist.add(id);
    showToast('♥', 'Wishlisted', 'Added to your wishlist', 'success');
  }
  const el = $('wishCount');
  el.textContent = state.wishlist.size;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 400);
  saveLocal();
  renderGrid();
}

/* ═══════════════════════════════════════════
   CART
═══════════════════════════════════════════ */
function addToCart(id, qty = 1, size = '') {
  const key  = id + (size ? '_' + size : '');
  const item = state.cart.find(x => x.key === key);
  if (item) {
    item.qty = clamp(item.qty + qty, 1, 99);
  } else {
    const p = PRODUCTS.find(x => x.id === id);
    state.cart.push({ key, id, name: p.name, price: p.price, img: p.img, qty, size });
  }
  saveLocal();
  updateCartBadge();
}

function removeCartItem(key) {
  state.cart = state.cart.filter(x => x.key !== key);
  saveLocal();
  updateCartBadge();
  renderCartList();
}

function changeQty(key, delta) {
  const item = state.cart.find(x => x.key === key);
  if (!item) return;
  item.qty = clamp(item.qty + delta, 1, 99);
  if (item.qty <= 0) {
    removeCartItem(key);
  } else {
    saveLocal();
    renderCartList();
  }
  updateCartBadge();
}

function updateCartBadge() {
  const n  = state.cart.reduce((s, x) => s + x.qty, 0);
  const el = $('cartCount');
  el.textContent = n;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 400);
}

function openCart() {
  $('cartOverlay').classList.add('open');
  $('cartDrawer').classList.add('open');
  $('cartOverlay').setAttribute('aria-hidden', 'false');
  renderCartList();
}

function closeCart() {
  $('cartOverlay').classList.remove('open');
  $('cartDrawer').classList.remove('open');
  $('cartOverlay').setAttribute('aria-hidden', 'true');
}

function renderCartList() {
  const list   = $('cartList');
  const footer = $('cartFooter');

  if (state.cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <p>Your cart is empty.<br/>Add something beautiful.</p>
      </div>`;
    footer.innerHTML = '';
    return;
  }

  list.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" class="cart-thumb" loading="lazy" />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        ${item.size ? `<p class="cart-item-variant">Size: ${item.size}</p>` : ''}
        <p class="cart-item-price">${fmt(item.price)}</p>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty('${item.key}',-1)" aria-label="Decrease quantity">−</button>
          <span class="qty-num" aria-label="Quantity: ${item.qty}">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}',1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="item-remove" onclick="removeCartItem('${item.key}')" aria-label="Remove ${item.name}">×</button>
    </div>`
  ).join('');

  const subtotal = state.cart.reduce((s, x) => s + x.price * x.qty, 0);
  const count    = state.cart.reduce((s, x) => s + x.qty, 0);

  footer.innerHTML = `
    <div class="cart-subtotal">
      <span class="subtotal-label">Subtotal (${count} item${count > 1 ? 's' : ''})</span>
      <span class="subtotal-val">${fmt(subtotal)}</span>
    </div>
    <p class="cart-note">Taxes & shipping calculated at checkout. Free shipping on orders over $100.</p>
    <button class="checkout-btn" onclick="handleCheckout()">Proceed to Checkout</button>`;
}

function handleCheckout() {
  const totalItems = state.cart.reduce((s, x) => s + x.qty, 0);
  const totalAmt   = state.cart.reduce((s, x) => s + x.price * x.qty, 0);
  showToast('🎉', 'Order Placed!', `${totalItems} items — ${fmt(totalAmt)}`, 'success');
  state.cart = [];
  saveLocal();
  updateCartBadge();
  renderCartList();
  closeCart();
}

function quickAdd(e, id) {
  e.stopPropagation();
  addToCart(id, 1);
  const p = PRODUCTS.find(x => x.id === id);
  showToast('🛍', 'Added to Cart', p.name, 'success');
}

/* ═══════════════════════════════════════════
   PRODUCT MODAL
═══════════════════════════════════════════ */
let modalState = { qty: 1, size: '', product: null };

function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  modalState = { qty: 1, size: '', product: p };
  renderModal();
  $('modalOverlay').classList.add('open');
  $('modalOverlay').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  $('modalOverlay').classList.remove('open');
  $('modalOverlay').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderModal() {
  const p    = modalState.product;
  const disc = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  $('modalGallery').innerHTML = `
    <button class="modal-close" onclick="closeModal()" aria-label="Close">✕</button>
    <img src="${p.img}" alt="${p.name}" loading="eager" />
    ${p.badge
      ? `<div class="modal-gallery-badge">
           <span class="card-badge badge-${p.badge}">${p.badge.toUpperCase()}</span>
         </div>`
      : ''}
  `;

  const colorMap = {
    black:'#1a1a1a', gold:'#c9a84c', white:'#f0ece4',
    navy:'#1e3456',  red:'#e05252', green:'#3a7a5a', natural:'#c8a96e'
  };
  const specEntries = Object.entries(p.specs);

  $('modalContent').innerHTML = `
    <p class="modal-cat">${p.category}</p>
    <h2 class="modal-name">${p.name}</h2>
    <div class="modal-rating-row">
      <span class="stars-gold" aria-label="${p.rating} stars">${stars(p.rating)}</span>
      <span class="rating-num">${p.rating} · ${p.reviews} reviews</span>
    </div>
    <div class="modal-price-row">
      <span class="modal-price-main">${fmt(p.price)}</span>
      ${p.oldPrice
        ? `<span class="modal-price-was">${fmt(p.oldPrice)}</span>
           <span class="price-off-tag">-${disc}%</span>`
        : ''}
    </div>
    <p class="modal-desc">${p.desc}</p>
    ${p.sizes && p.sizes.length ? `
      <div>
        <p class="modal-label">Size</p>
        <div class="size-grid">
          ${p.sizes.map(s =>
            `<button class="size-opt" onclick="selectSize('${s}',this)">${s}</button>`
          ).join('')}
        </div>
      </div>` : ''}
    ${p.colors && p.colors.length ? `
      <div>
        <p class="modal-label">Color</p>
        <div class="color-row">
          ${p.colors.map(c =>
            `<div class="swatch" style="background:${colorMap[c]||c}"
                  title="${c}" aria-label="${c}"></div>`
          ).join('')}
        </div>
      </div>` : ''}
    <div>
      <p class="modal-label">Quantity</p>
      <div class="modal-qty-row">
        <div class="modal-qty-box">
          <button class="mqty-btn" onclick="changeModalQty(-1)" aria-label="Decrease">−</button>
          <span class="mqty-val" id="mqtyVal" aria-live="polite">1</span>
          <button class="mqty-btn" onclick="changeModalQty(1)" aria-label="Increase">+</button>
        </div>
        <button class="modal-atc" onclick="modalAddToCart()">Add to Cart</button>
      </div>
    </div>
    ${specEntries.length ? `
      <div class="modal-specs">
        ${specEntries.map(([k, v]) =>
          `<div class="spec-item">
             <span class="spec-key">${k}</span>
             <span class="spec-val">${v}</span>
           </div>`
        ).join('')}
      </div>` : ''}
  `;
}

function changeModalQty(delta) {
  modalState.qty = clamp(modalState.qty + delta, 1, 20);
  const el = $('mqtyVal');
  if (el) el.textContent = modalState.qty;
}

function selectSize(s, btn) {
  modalState.size = s;
  $$('.size-opt').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function modalAddToCart() {
  const p = modalState.product;
  if (p.sizes && p.sizes.length && !modalState.size) {
    showToast('⚠', 'Select a Size', 'Please choose a size before adding to cart.', 'warn');
    return;
  }
  addToCart(p.id, modalState.qty, modalState.size);
  showToast('🛍', 'Added to Cart', `${p.name}${modalState.size ? ' — ' + modalState.size : ''} × ${modalState.qty}`, 'success');
  closeModal();
}

/* ═══════════════════════════════════════════
   TOAST NOTIFICATIONS
═══════════════════════════════════════════ */
function showToast(icon, title, sub = '', type = 'info') {
  const wrap = $('toastWrap');
  const t = document.createElement('div');
  t.className = 'toast';
  t.setAttribute('role', 'status');
  t.innerHTML = `
    <span class="toast-icon" aria-hidden="true">${icon}</span>
    <div class="toast-text">
      <div class="toast-title">${title}</div>
      ${sub ? `<div class="toast-sub">${sub}</div>` : ''}
    </div>
    <button class="toast-dismiss" onclick="this.closest('.toast').remove()" aria-label="Dismiss">×</button>
  `;
  wrap.appendChild(t);
  setTimeout(() => {
    t.style.opacity    = '0';
    t.style.transform  = 'translateX(30px)';
    t.style.transition = '0.3s ease';
    setTimeout(() => t.remove(), 300);
  }, 3200);
}

/* ═══════════════════════════════════════════
   NEWSLETTER
═══════════════════════════════════════════ */
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  if (!input.value || !input.validity.valid) { input.focus(); return; }
  showToast('📬', 'Subscribed!', `Welcome, ${input.value.split('@')[0]}. Check your inbox.`, 'success');
  input.value = '';
}

/* ═══════════════════════════════════════════
   KEYBOARD SHORTCUTS
═══════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeCart(); closeSearchDropdown(); }
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
    e.preventDefault();
    searchInput.focus();
  }
});

$('cartOverlay').addEventListener('click', closeCart);
$('modalOverlay').addEventListener('click', e => {
  if (e.target === $('modalOverlay')) closeModal();
});

/* ═══════════════════════════════════════════
   EVENT WIRING
═══════════════════════════════════════════ */
$('cartBtn').addEventListener('click', openCart);
$('wishBtn').addEventListener('click', () =>
  showToast('❤️', 'Wishlist',
    `${state.wishlist.size} saved item${state.wishlist.size !== 1 ? 's' : ''}`, 'info')
);

/* ═══════════════════════════════════════════
   INTERSECTION OBSERVER — LAZY REVEAL
═══════════════════════════════════════════ */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeCards() {
  $$('.product-card').forEach(c => observer.observe(c));
}

/* ═══════════════════════════════════════════
   INIT / BOOT
═══════════════════════════════════════════ */
(function init() {
  buildMarquee();
  updateCounts();
  applyFilters();
  updateCartBadge();
  $('wishCount').textContent = state.wishlist.size;

  // Hero stat counters
  setTimeout(() => {
    animateCounter($('counterProducts'), 500, '+');
    animateCounter($('counterBrands'), 80, '+');
    animateCounter($('counterClients'), 12000, '+');
  }, 1800);

  // Hide loader
  setTimeout(() => {
    $('loader').classList.add('hidden');
    setTimeout(() => {
      $('loader').style.display = 'none';
      observeCards();
    }, 500);
  }, 1400);
})();