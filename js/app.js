/* =========================================================
   NN FASHION GALLERY — Shared App Engine & State Manager
   Pure Vanilla JS (Zero Dependencies / Zero Node.js)
   ========================================================= */

const NNApp = (() => {
  const STORAGE_KEYS = {
    cart: 'nn_fashion_cart_v1',
    wishlist: 'nn_fashion_wishlist_v1',
    currency: 'nn_fashion_currency_v1',
    promo: 'nn_fashion_promo_v1',
    reviews: 'nn_fashion_reviews_v1',
    orders: 'nn_fashion_orders_v1',
    newsletter: 'nn_fashion_newsletter_v1'
  };

  // Safe localStorage helpers
  const load = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const save = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  };

  // State
  let cart = load(STORAGE_KEYS.cart, []);
  let wishlist = load(STORAGE_KEYS.wishlist, []);
  let currency = load(STORAGE_KEYS.currency, 'LKR');
  let appliedPromo = load(STORAGE_KEYS.promo, null);
  let userReviews = load(STORAGE_KEYS.reviews, []);

  // SVG Icons
  const ICONS = {
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg>`,
    heartFilled: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg>`,
    bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.8-3.2-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.4 4.7 2 .8 2.8.9 3.8.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>`,
    map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><path d="M12 21s-7-5.7-7-11a7 7 0 0 1 14 0c0 5.3-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M15 3h3v4h-3a1 1 0 0 0-1 1v3h4l-1 4h-3v6h-4v-6H7v-4h3V8a5 5 0 0 1 5-5z"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`
  };

  // Format currency
  const formatPrice = (lkrAmount) => {
    if (currency === 'USD') {
      const usd = Math.round(lkrAmount / NN_CONFIG.usdRate);
      return `$${usd.toLocaleString('en-US')}`;
    }
    return `Rs. ${Number(lkrAmount).toLocaleString('en-LK')}`;
  };

  const getProductById = (id) => NN_PRODUCTS.find(p => p.id === id);

  const getCartCount = () => cart.reduce((sum, item) => sum + item.qty, 0);

  const getCartSubtotal = () => cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const getDiscountAmount = (subtotal) => {
    if (!appliedPromo) return 0;
    const rule = NN_CONFIG.promoCodes[appliedPromo];
    if (!rule) return 0;
    if (rule.type === 'percent') return Math.round(subtotal * (rule.value / 100));
    return 0;
  };

  const getShippingCost = (subtotal, method = 'standard') => {
    if (subtotal === 0) return 0;
    if (appliedPromo === 'FREESHIP') return 0;
    if (method === 'standard' && subtotal >= NN_CONFIG.freeShippingLKR) return 0;
    return method === 'express' ? NN_CONFIG.expressShippingLKR : NN_CONFIG.standardShippingLKR;
  };

  // Toast notifications
  const showToast = (message) => {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color:#DFC092;display:inline-flex;width:16px">${ICONS.check}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  };

  // Cart Actions
  const addToCart = (id, { size, color, qty = 1, openDrawer = true } = {}) => {
    const product = getProductById(id);
    if (!product) return;
    const chosenSize = size || product.sizes[0];
    const chosenColor = color || product.colors[0].name;
    const existing = cart.find(i => i.id === id && i.size === chosenSize && i.color === chosenColor);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id, size: chosenSize, color: chosenColor, qty });
    }
    save(STORAGE_KEYS.cart, cart);
    syncBadges();
    renderCartDrawer();
    showToast(`Added "${product.name}" to bag`);
    if (openDrawer) openCartDrawer();
  };

  const updateCartQty = (index, delta) => {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    save(STORAGE_KEYS.cart, cart);
    syncBadges();
    renderCartDrawer();
    document.dispatchEvent(new CustomEvent('nn:cart-updated'));
  };

  const removeFromCart = (index) => {
    cart.splice(index, 1);
    save(STORAGE_KEYS.cart, cart);
    syncBadges();
    renderCartDrawer();
    document.dispatchEvent(new CustomEvent('nn:cart-updated'));
  };

  const clearCart = () => {
    cart = [];
    appliedPromo = null;
    save(STORAGE_KEYS.cart, cart);
    save(STORAGE_KEYS.promo, null);
    syncBadges();
    renderCartDrawer();
    document.dispatchEvent(new CustomEvent('nn:cart-updated'));
  };

  // Wishlist Actions
  const isWishlisted = (id) => wishlist.includes(id);

  const toggleWishlist = (id) => {
    const product = getProductById(id);
    if (!product) return;
    const idx = wishlist.indexOf(id);
    if (idx > -1) {
      wishlist.splice(idx, 1);
      showToast(`Removed from wishlist`);
    } else {
      wishlist.push(id);
      showToast(`Saved "${product.name}" to wishlist`);
    }
    save(STORAGE_KEYS.wishlist, wishlist);
    syncBadges();
    document.querySelectorAll(`[data-wishlist-id="${id}"]`).forEach(btn => {
      const active = isWishlisted(id);
      btn.classList.toggle('active', active);
      const label = btn.querySelector('.wish-label');
      if (label) {
        btn.innerHTML = `${active ? ICONS.heartFilled : ICONS.heart} <span class="wish-label">${active ? 'Saved to Wishlist' : 'Save to Wishlist'}</span>`;
      } else {
        btn.innerHTML = active ? ICONS.heartFilled : ICONS.heart;
      }
    });
    document.dispatchEvent(new CustomEvent('nn:wishlist-updated'));
  };

  // Promo Code
  const applyPromo = (code) => {
    const clean = (code || '').trim().toUpperCase();
    if (!clean) {
      appliedPromo = null;
      save(STORAGE_KEYS.promo, null);
      document.dispatchEvent(new CustomEvent('nn:cart-updated'));
      return { ok: false, message: 'Please enter a promo code.' };
    }
    const rule = NN_CONFIG.promoCodes[clean];
    if (!rule) {
      return { ok: false, message: 'Invalid code. Try NN10, WELCOME15, or FREESHIP.' };
    }
    appliedPromo = clean;
    save(STORAGE_KEYS.promo, clean);
    document.dispatchEvent(new CustomEvent('nn:cart-updated'));
    showToast(`Promo ${clean} applied!`);
    return { ok: true, message: `${clean} applied — ${rule.label}` };
  };

  // Currency Toggle
  const toggleCurrency = () => {
    currency = currency === 'LKR' ? 'USD' : 'LKR';
    save(STORAGE_KEYS.currency, currency);
    document.querySelectorAll('.currency-btn').forEach(btn => {
      btn.textContent = currency === 'LKR' ? 'LKR / Rs.' : 'USD / $';
    });
    renderCartDrawer();
    document.dispatchEvent(new CustomEvent('nn:currency-changed'));
    showToast(`Prices updated to ${currency}`);
  };

  // WhatsApp Order Builder
  const buildWhatsAppLink = (message) => {
    return `https://wa.me/${NN_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  // Reviews
  const getReviewsForProduct = (productId) => {
    const all = [...userReviews, ...NN_DEFAULT_REVIEWS];
    return all.filter(r => r.productId === productId);
  };

  const addReview = (review) => {
    userReviews.unshift({
      ...review,
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    });
    save(STORAGE_KEYS.reviews, userReviews);
  };

  // Orders
  const saveOrder = (order) => {
    const orders = load(STORAGE_KEYS.orders, []);
    orders.unshift(order);
    save(STORAGE_KEYS.orders, orders);
  };

  // Newsletter
  const subscribeNewsletter = (email) => {
    const list = load(STORAGE_KEYS.newsletter, []);
    if (!list.includes(email)) {
      list.push(email);
      save(STORAGE_KEYS.newsletter, list);
    }
  };

  // Render Header & Footer
  const currentPageName = () => {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path.toLowerCase();
  };

  const renderChrome = () => {
    const page = currentPageName();
    const navItems = [
      { href: 'index.html', label: 'Home' },
      { href: 'shop.html', label: 'Shop' },
      { href: 'collections.html', label: 'Collections' },
      { href: 'about.html', label: 'About' },
      { href: 'contact.html', label: 'Contact' }
    ];

    const headerMount = document.getElementById('site-header-mount');
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="announcement-bar">
          <div class="announcement-inner">
            <span>Free Island-Wide Delivery Over <strong>Rs. 15,000</strong></span>
            <span class="announcement-sep announcement-extra">•</span>
            <span class="announcement-extra">Use Code <strong>WELCOME15</strong> for 15% Off</span>
            <span class="announcement-sep announcement-extra">•</span>
            <span class="announcement-extra">Cash on Delivery &amp; WhatsApp Orders Available</span>
          </div>
        </div>
        <header class="site-header" id="site-header">
          <div class="container header-inner">
            <button class="icon-btn mobile-menu-btn" id="mobile-menu-open" aria-label="Open menu">
              ${ICONS.menu}
            </button>

            <a href="index.html" class="brand-logo" aria-label="NN Fashion Gallery Home">
              <span class="brand-logo-main">NN Fashion</span>
              <span class="brand-logo-sub">Gallery · Colombo</span>
            </a>

            <nav class="nav-links" aria-label="Primary Navigation">
              ${navItems.map(n => `
                <a href="${n.href}" class="nav-link ${page === n.href ? 'active' : ''}">${n.label}</a>
              `).join('')}
            </nav>

            <div class="header-actions">
              <button class="currency-btn" id="currency-toggle" title="Switch currency">
                ${currency === 'LKR' ? 'LKR / Rs.' : 'USD / $'}
              </button>
              <button class="icon-btn" id="search-open-btn" aria-label="Search products">
                ${ICONS.search}
              </button>
              <a href="cart.html#wishlist" class="icon-btn" aria-label="Wishlist">
                ${ICONS.heart}
                <span class="badge-count empty" id="wishlist-badge">0</span>
              </a>
              <button class="icon-btn" id="cart-open-btn" aria-label="Shopping Bag">
                ${ICONS.bag}
                <span class="badge-count empty" id="cart-badge">0</span>
              </button>
            </div>
          </div>
        </header>

        <!-- Mobile Drawer -->
        <div class="mobile-nav-drawer" id="mobile-nav-drawer" aria-hidden="true">
          <div class="drawer-backdrop" data-close="mobile-nav-drawer"></div>
          <div class="mobile-nav-panel">
            <div class="mobile-nav-head">
              <a href="index.html" class="brand-logo">
                <span class="brand-logo-main">NN Fashion</span>
                <span class="brand-logo-sub">Gallery</span>
              </a>
              <button class="icon-btn" data-close="mobile-nav-drawer" aria-label="Close menu">${ICONS.close}</button>
            </div>
            <div class="mobile-nav-links">
              ${navItems.map(n => `<a href="${n.href}">${n.label} <span style="width:16px;display:inline-flex">${ICONS.arrowRight}</span></a>`).join('')}
              <a href="cart.html">Shopping Bag <span style="width:16px;display:inline-flex">${ICONS.arrowRight}</span></a>
            </div>
            <div class="mobile-nav-footer">
              <a href="${buildWhatsAppLink('Hello NN Fashion Gallery! I would like to inquire about your latest collection.')}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-block">
                ${ICONS.whatsapp} Chat on WhatsApp
              </a>
              <p style="font-size:0.78rem;color:var(--text-muted);text-align:center">${NN_CONFIG.hours}</p>
            </div>
          </div>
        </div>

        <!-- Cart Drawer -->
        <div class="cart-drawer" id="cart-drawer" aria-hidden="true">
          <div class="drawer-backdrop" data-close="cart-drawer"></div>
          <aside class="cart-panel" aria-label="Shopping Bag">
            <div class="cart-head">
              <h3>Your Bag (<span id="drawer-cart-count">0</span>)</h3>
              <button class="icon-btn" data-close="cart-drawer" aria-label="Close bag">${ICONS.close}</button>
            </div>
            <div class="shipping-progress-box" id="shipping-progress-box"></div>
            <div class="cart-items-list" id="drawer-cart-items"></div>
            <div class="cart-foot" id="drawer-cart-foot"></div>
          </aside>
        </div>

        <!-- Search Overlay -->
        <div class="search-overlay" id="search-overlay" aria-hidden="true">
          <div class="search-panel">
            <div class="container">
              <div class="search-bar-wrap">
                <span style="width:22px;display:inline-flex;opacity:0.6">${ICONS.search}</span>
                <input type="search" id="global-search-input" placeholder="Search linen dresses, sarees, kurtas, leather totes..." autocomplete="off">
                <button class="icon-btn" id="search-close-btn" aria-label="Close search">${ICONS.close}</button>
              </div>
              <div class="search-results-grid" id="global-search-results"></div>
            </div>
          </div>
        </div>

        <!-- Quick View & Generic Modal -->
        <div class="modal-overlay" id="global-modal" aria-hidden="true">
          <div class="modal-card" id="global-modal-card">
            <button class="modal-close" id="global-modal-close" aria-label="Close modal">${ICONS.close}</button>
            <div id="global-modal-content"></div>
          </div>
        </div>
      `;
    }

    const footerMount = document.getElementById('site-footer-mount');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-brand">
                <a href="index.html" class="brand-logo">
                  <span class="brand-logo-main">NN Fashion</span>
                  <span class="brand-logo-sub">Gallery · Colombo</span>
                </a>
                <p class="footer-about">
                  Contemporary luxury attire crafted for tropical elegance. Breathable European linens, luminous evening silks, and modern Sri Lankan heritage — delivered island-wide.
                </p>
                <div class="social-row">
                  <a href="#" class="social-link" aria-label="Instagram">${ICONS.instagram}</a>
                  <a href="#" class="social-link" aria-label="Facebook">${ICONS.facebook}</a>
                  <a href="${buildWhatsAppLink('Hello NN Fashion Gallery!')}" target="_blank" rel="noopener" class="social-link" aria-label="WhatsApp">${ICONS.whatsapp}</a>
                </div>
              </div>

              <div class="footer-col">
                <h4>Shop</h4>
                <ul>
                  <li><a href="shop.html">All Arrivals</a></li>
                  <li><a href="shop.html?category=women">Women's Edit</a></li>
                  <li><a href="shop.html?category=men">Menswear</a></li>
                  <li><a href="shop.html?category=ethnic">Ethnic &amp; Festive</a></li>
                  <li><a href="shop.html?category=capsule">Signature Capsule</a></li>
                  <li><a href="shop.html?sale=true">Archive Sale</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Explore</h4>
                <ul>
                  <li><a href="collections.html">Collections &amp; Lookbook</a></li>
                  <li><a href="about.html">Our Story &amp; Craft</a></li>
                  <li><a href="contact.html">Store &amp; FAQs</a></li>
                  <li><a href="cart.html">Shopping Bag &amp; Wishlist</a></li>
                  <li><a href="checkout.html">Checkout</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Flagship Boutique</h4>
                <div class="footer-contact-item">${ICONS.map}<span>${NN_CONFIG.address}</span></div>
                <div class="footer-contact-item">${ICONS.phone}<a href="tel:+94771234567">${NN_CONFIG.phoneDisplay}</a></div>
                <div class="footer-contact-item">${ICONS.mail}<a href="mailto:${NN_CONFIG.email}">${NN_CONFIG.email}</a></div>
                <p style="font-size:0.8rem;color:#9A9085;margin-top:8px">${NN_CONFIG.hours}</p>
              </div>
            </div>

            <div class="footer-bottom">
              <p>© 2026 NN Fashion Gallery. All rights reserved. Crafted with elegance in Colombo.</p>
              <div class="payment-pills">
                <span class="payment-pill">Cash on Delivery</span>
                <span class="payment-pill">Visa</span>
                <span class="payment-pill">Mastercard</span>
                <span class="payment-pill">Bank Transfer</span>
              </div>
            </div>
          </div>
        </footer>
      `;
    }
  };

  const syncBadges = () => {
    const cCount = getCartCount();
    const wCount = wishlist.length;
    const cBadge = document.getElementById('cart-badge');
    const wBadge = document.getElementById('wishlist-badge');
    if (cBadge) {
      cBadge.textContent = cCount;
      cBadge.classList.toggle('empty', cCount === 0);
    }
    if (wBadge) {
      wBadge.textContent = wCount;
      wBadge.classList.toggle('empty', wCount === 0);
    }
  };

  // Product Card HTML generator
  const renderProductCard = (product) => {
    const wish = isWishlisted(product.id);
    const hasSale = product.comparePrice && product.comparePrice > product.price;
    const discountPct = hasSale ? Math.round((1 - product.price / product.comparePrice) * 100) : 0;

    return `
      <article class="product-card reveal">
        <div class="product-card-media">
          <a href="product.html?id=${product.id}">
            <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
          </a>
          <div class="product-badges">
            ${product.isNew ? '<span class="tag-badge new">New</span>' : ''}
            ${hasSale ? `<span class="tag-badge sale">-${discountPct}%</span>` : ''}
          </div>
          <div class="product-card-actions">
            <button class="card-icon-btn ${wish ? 'active' : ''}" data-wishlist-id="${product.id}" onclick="NNApp.toggleWishlist('${product.id}')" aria-label="Save to wishlist">
              ${wish ? ICONS.heartFilled : ICONS.heart}
            </button>
            <button class="card-icon-btn" onclick="NNApp.openQuickView('${product.id}')" aria-label="Quick view">
              ${ICONS.eye}
            </button>
          </div>
          <button class="card-quick-add" onclick="NNApp.addToCart('${product.id}')">
            + Quick Add (${product.sizes[0]})
          </button>
        </div>
        <div class="product-card-meta">
          <span class="product-card-category">${product.collection}</span>
          <a href="product.html?id=${product.id}" class="product-card-title">${product.name}</a>
          <div class="product-card-row">
            <div class="product-price">
              <span>${formatPrice(product.price)}</span>
              ${hasSale ? `<span class="old-price">${formatPrice(product.comparePrice)}</span>` : ''}
            </div>
            <div class="color-swatches" title="${product.colors.map(c => c.name).join(', ')}">
              ${product.colors.slice(0, 3).map(c => `<span class="swatch-dot" style="background:${c.hex}"></span>`).join('')}
            </div>
          </div>
        </div>
      </article>
    `;
  };

  // Cart Drawer
  const renderCartDrawer = () => {
    const countEl = document.getElementById('drawer-cart-count');
    const progEl = document.getElementById('shipping-progress-box');
    const listEl = document.getElementById('drawer-cart-items');
    const footEl = document.getElementById('drawer-cart-foot');
    if (!listEl) return;

    const count = getCartCount();
    const subtotal = getCartSubtotal();
    if (countEl) countEl.textContent = count;

    if (progEl) {
      const remaining = Math.max(0, NN_CONFIG.freeShippingLKR - subtotal);
      const pct = Math.min(100, (subtotal / NN_CONFIG.freeShippingLKR) * 100);
      progEl.innerHTML = remaining > 0
        ? `Add <strong>${formatPrice(remaining)}</strong> more for complimentary island-wide delivery.<div class="shipping-bar"><div class="shipping-bar-fill" style="width:${pct}%"></div></div>`
        : `<strong style="color:var(--accent-sage)">Congratulations!</strong> You unlocked free island-wide delivery.<div class="shipping-bar"><div class="shipping-bar-fill" style="width:100%;background:var(--accent-sage)"></div></div>`;
    }

    if (cart.length === 0) {
      listEl.innerHTML = `
        <div class="cart-empty">
          ${ICONS.bag}
          <p>Your shopping bag is currently empty.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Explore Collection</a>
        </div>`;
      footEl.innerHTML = '';
      return;
    }

    listEl.innerHTML = cart.map((item, idx) => {
      const p = getProductById(item.id);
      if (!p) return '';
      return `
        <div class="drawer-item">
          <a href="product.html?id=${p.id}"><img src="${p.images[0]}" alt="${p.name}"></a>
          <div class="drawer-item-info">
            <div>
              <a href="product.html?id=${p.id}" class="drawer-item-title">${p.name}</a>
              <p class="drawer-item-meta">${item.color} · Size ${item.size}</p>
            </div>
            <div class="drawer-item-bottom">
              <div class="qty-control">
                <button onclick="NNApp.updateCartQty(${idx}, -1)" aria-label="Decrease">−</button>
                <span>${item.qty}</span>
                <button onclick="NNApp.updateCartQty(${idx}, 1)" aria-label="Increase">+</button>
              </div>
              <div style="text-align:right">
                <div style="font-weight:600;font-size:0.88rem">${formatPrice(p.price * item.qty)}</div>
                <button class="remove-link" onclick="NNApp.removeFromCart(${idx})">Remove</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const discount = getDiscountAmount(subtotal);
    footEl.innerHTML = `
      <div class="cart-subtotal-row">
        <span>Subtotal</span>
        <strong>${formatPrice(subtotal - discount)}</strong>
      </div>
      <p class="cart-foot-note">
        ${discount > 0 ? `Promo ${appliedPromo} saved ${formatPrice(discount)}. ` : ''}Taxes included. Shipping calculated at checkout.
      </p>
      <div class="cart-foot-actions">
        <a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>
        <a href="cart.html" class="btn btn-outline btn-block btn-sm">View Full Bag &amp; Promo</a>
      </div>
    `;
  };

  const openCartDrawer = () => {
    renderCartDrawer();
    document.getElementById('cart-drawer')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeOverlay = (id) => {
    document.getElementById(id)?.classList.remove('open');
    document.body.style.overflow = '';
  };

  // Search Overlay
  const renderSearchResults = (query = '') => {
    const grid = document.getElementById('global-search-results');
    if (!grid) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? NN_PRODUCTS.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        )
      : NN_PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);

    if (matches.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-muted);padding:16px 0">No items matched "${query}". Try "linen", "saree", "blazer", or "leather".</p>`;
      return;
    }

    grid.innerHTML = matches.slice(0, 8).map(p => `
      <a href="product.html?id=${p.id}" class="search-hit">
        <img src="${p.images[0]}" alt="${p.name}">
        <div>
          <h4>${p.name}</h4>
          <p>${formatPrice(p.price)} · ${p.category.toUpperCase()}</p>
        </div>
      </a>
    `).join('');
  };

  // Quick View Modal
  const openQuickView = (id) => {
    const p = getProductById(id);
    if (!p) return;
    let selColor = p.colors[0].name;
    let selSize = p.sizes[0];
    const hasSale = p.comparePrice && p.comparePrice > p.price;

    const content = document.getElementById('global-modal-content');
    content.innerHTML = `
      <div class="qv-grid">
        <div class="qv-media"><img src="${p.images[0]}" alt="${p.name}"></div>
        <div class="qv-body">
          <span class="eyebrow">${p.collection}</span>
          <h2 class="qv-title">${p.name}</h2>
          <div class="pdp-rating-row">
            <span class="stars">★★★★★</span>
            <span>${p.rating} (${p.reviewsCount} reviews)</span>
          </div>
          <div class="pdp-price">
            <span>${formatPrice(p.price)}</span>
            ${hasSale ? `<span class="old-price">${formatPrice(p.comparePrice)}</span>` : ''}
          </div>
          <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.65">${p.description}</p>

          <div>
            <div class="option-label"><span>Color</span><strong id="qv-color-label">${selColor}</strong></div>
            <div style="display:flex;gap:8px">
              ${p.colors.map((c, i) => `
                <button class="color-pill ${i === 0 ? 'active' : ''}" data-color="${c.name}" title="${c.name}">
                  <span style="background:${c.hex}"></span>
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="option-label"><span>Size</span><strong id="qv-size-label">${selSize}</strong></div>
            <div class="size-pills">
              ${p.sizes.map((s, i) => `
                <button class="size-pill ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
              `).join('')}
            </div>
          </div>

          <div style="display:grid;gap:10px;margin-top:8px">
            <button class="btn btn-primary btn-block" id="qv-add-btn">Add to Bag</button>
            <a href="product.html?id=${p.id}" class="btn btn-outline btn-block btn-sm">View Full Details</a>
          </div>
        </div>
      </div>
    `;

    content.querySelectorAll('.color-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('.color-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selColor = btn.dataset.color;
        content.querySelector('#qv-color-label').textContent = selColor;
      });
    });

    content.querySelectorAll('.size-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('.size-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selSize = btn.dataset.size;
        content.querySelector('#qv-size-label').textContent = selSize;
      });
    });

    content.querySelector('#qv-add-btn').addEventListener('click', () => {
      closeOverlay('global-modal');
      addToCart(p.id, { size: selSize, color: selColor });
    });

    document.getElementById('global-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  // Size Guide Modal
  const openSizeGuide = () => {
    const content = document.getElementById('global-modal-content');
    content.innerHTML = `
      <div class="size-table-wrap">
        <span class="eyebrow">Fit Reference</span>
        <h2 class="display-title" style="font-size:2.2rem">NN Fashion Size Guide</h2>
        <p style="font-size:0.88rem;color:var(--text-secondary);margin-top:6px">Measurements are in inches. For relaxed linen styles, choose your usual size.</p>
        <table class="size-table">
          <thead>
            <tr><th>Size</th><th>Bust / Chest</th><th>Waist</th><th>Hip</th><th>SL / UK</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>XS</strong></td><td>32 – 33</td><td>25 – 26</td><td>35 – 36</td><td>UK 6</td></tr>
            <tr><td><strong>S</strong></td><td>34 – 35</td><td>27 – 28</td><td>37 – 38</td><td>UK 8</td></tr>
            <tr><td><strong>M</strong></td><td>36 – 38</td><td>29 – 31</td><td>39 – 41</td><td>UK 10–12</td></tr>
            <tr><td><strong>L</strong></td><td>39 – 41</td><td>32 – 34</td><td>42 – 44</td><td>UK 14</td></tr>
            <tr><td><strong>XL</strong></td><td>42 – 44</td><td>35 – 37</td><td>45 – 47</td><td>UK 16</td></tr>
            <tr><td><strong>XXL</strong></td><td>45 – 47</td><td>38 – 40</td><td>48 – 50</td><td>UK 18</td></tr>
          </tbody>
        </table>
      </div>
    `;
    document.getElementById('global-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  // Lightbox Modal
  const openLightbox = (imgSrc, title, productId) => {
    const content = document.getElementById('global-modal-content');
    content.innerHTML = `
      <div style="position:relative;background:#1A1715">
        <img src="${imgSrc}" alt="${title}" style="width:100%;max-height:78vh;object-fit:contain;margin:0 auto">
        <div style="padding:18px 24px;display:flex;align-items:center;justify-content:space-between;color:#FAF8F5;flex-wrap:wrap;gap:12px">
          <h3 style="font-family:var(--font-display);font-size:1.5rem;font-weight:500">${title}</h3>
          ${productId ? `<a href="product.html?id=${productId}" class="btn btn-gold btn-sm">Shop This Look</a>` : ''}
        </div>
      </div>
    `;
    document.getElementById('global-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  // Scroll Reveal Observer
  const observeReveals = () => {
    const els = document.querySelectorAll('.reveal:not(.visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach(el => io.observe(el));
  };

  // Bind Global Events
  const bindEvents = () => {
    document.getElementById('mobile-menu-open')?.addEventListener('click', () => {
      document.getElementById('mobile-nav-drawer').classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    document.getElementById('cart-open-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('currency-toggle')?.addEventListener('click', toggleCurrency);

    document.getElementById('search-open-btn')?.addEventListener('click', () => {
      document.getElementById('search-overlay').classList.add('open');
      renderSearchResults('');
      setTimeout(() => document.getElementById('global-search-input')?.focus(), 120);
      document.body.style.overflow = 'hidden';
    });

    document.getElementById('search-close-btn')?.addEventListener('click', () => closeOverlay('search-overlay'));
    document.getElementById('search-overlay')?.addEventListener('click', (e) => {
      if (e.target.id === 'search-overlay') closeOverlay('search-overlay');
    });

    document.getElementById('global-search-input')?.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });

    document.getElementById('global-modal-close')?.addEventListener('click', () => closeOverlay('global-modal'));
    document.getElementById('global-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'global-modal') closeOverlay('global-modal');
    });

    document.querySelectorAll('[data-close]').forEach(el => {
      el.addEventListener('click', () => closeOverlay(el.dataset.close));
    });

    window.addEventListener('scroll', () => {
      document.getElementById('site-header')?.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['cart-drawer', 'mobile-nav-drawer', 'search-overlay', 'global-modal'].forEach(closeOverlay);
      }
    });

    // Global newsletter form binding
    document.querySelectorAll('.newsletter-form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (input && input.value.trim()) {
          subscribeNewsletter(input.value.trim());
          showToast('Welcome to the NN VIP Circle! Use code WELCOME15.');
          form.reset();
        }
      });
    });

    // Accordions
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.accordion-trigger');
      if (!trigger) return;
      const item = trigger.parentElement;
      const content = item.querySelector('.accordion-content');
      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      if (content) {
        content.style.maxHeight = !isOpen ? `${content.scrollHeight}px` : '0px';
      }
    });
  };

  // Init
  const init = () => {
    renderChrome();
    syncBadges();
    renderCartDrawer();
    bindEvents();
    observeReveals();
  };

  return {
    init,
    ICONS,
    formatPrice,
    getProductById,
    getCart: () => [...cart],
    getWishlist: () => [...wishlist],
    getAppliedPromo: () => appliedPromo,
    getCartCount,
    getCartSubtotal,
    getDiscountAmount,
    getShippingCost,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    isWishlisted,
    toggleWishlist,
    applyPromo,
    toggleCurrency,
    buildWhatsAppLink,
    getReviewsForProduct,
    addReview,
    saveOrder,
    renderProductCard,
    openCartDrawer,
    openQuickView,
    openSizeGuide,
    openLightbox,
    observeReveals,
    showToast
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  NNApp.init();
  if (typeof window.NNPageInit === 'function') {
    window.NNPageInit();
  }
});
