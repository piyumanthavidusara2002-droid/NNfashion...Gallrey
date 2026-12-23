/* =========================================================
   NN FASHION GALLERY — Page Controllers
   Handles Home, Shop, Product, Collections, Cart, Checkout, Contact
   ========================================================= */

window.NNPages = {
  /* ---------- HOME PAGE ---------- */
  home() {
    const grid = document.getElementById('home-featured-grid');
    const bestGrid = document.getElementById('home-bestsellers-grid');
    const tabs = document.querySelectorAll('#home-filter-tabs .filter-tab');
    let activeCat = 'all';

    const renderFeatured = () => {
      if (!grid) return;
      const items = activeCat === 'all'
        ? NN_PRODUCTS.slice(0, 8)
        : NN_PRODUCTS.filter(p => p.category === activeCat).slice(0, 8);
      grid.innerHTML = items.map(p => NNApp.renderProductCard(p)).join('');
      NNApp.observeReveals();
    };

    const renderBest = () => {
      if (!bestGrid) return;
      bestGrid.innerHTML = NN_PRODUCTS.filter(p => p.isBestSeller).slice(0, 3).map(p => NNApp.renderProductCard(p)).join('');
      NNApp.observeReveals();
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeCat = tab.dataset.cat;
        renderFeatured();
      });
    });

    renderFeatured();
    renderBest();
    document.addEventListener('nn:currency-changed', () => {
      renderFeatured();
      renderBest();
    });
  },

  /* ---------- SHOP PAGE ---------- */
  shop() {
    const grid = document.getElementById('shop-products-grid');
    const countEl = document.getElementById('shop-result-count');
    const chipsEl = document.getElementById('active-filter-chips');
    const priceSlider = document.getElementById('filter-price');
    const priceMaxLabel = document.getElementById('filter-price-label');
    const sortSelect = document.getElementById('shop-sort');
    const searchInput = document.getElementById('shop-search');
    const sidebar = document.getElementById('shop-sidebar');

    const params = new URLSearchParams(window.location.search);
    const state = {
      category: params.get('category') || 'all',
      collection: params.get('collection') || 'all',
      size: 'all',
      saleOnly: params.get('sale') === 'true',
      maxPrice: 30000,
      sort: 'featured',
      query: params.get('q') || ''
    };

    if (searchInput) searchInput.value = state.query;

    const getFiltered = () => {
      let list = [...NN_PRODUCTS];
      if (state.category !== 'all') list = list.filter(p => p.category === state.category);
      if (state.collection !== 'all') list = list.filter(p => p.collection === state.collection);
      if (state.size !== 'all') list = list.filter(p => p.sizes.includes(state.size));
      if (state.saleOnly) list = list.filter(p => p.comparePrice && p.comparePrice > p.price);
      list = list.filter(p => p.price <= state.maxPrice);
      if (state.query.trim()) {
        const q = state.query.trim().toLowerCase();
        list = list.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }

      switch (state.sort) {
        case 'price-asc': list.sort((a, b) => a.price - b.price); break;
        case 'price-desc': list.sort((a, b) => b.price - a.price); break;
        case 'newest': list.sort((a, b) => Number(b.isNew) - Number(a.isNew)); break;
        case 'rating': list.sort((a, b) => b.rating - a.rating); break;
        default: list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
      }
      return list;
    };

    const renderChips = () => {
      if (!chipsEl) return;
      const chips = [];
      if (state.category !== 'all') chips.push({ label: `Category: ${state.category}`, clear: () => state.category = 'all' });
      if (state.collection !== 'all') chips.push({ label: state.collection, clear: () => state.collection = 'all' });
      if (state.size !== 'all') chips.push({ label: `Size: ${state.size}`, clear: () => state.size = 'all' });
      if (state.saleOnly) chips.push({ label: 'On Sale', clear: () => state.saleOnly = false });
      if (state.query.trim()) chips.push({ label: `"${state.query}"`, clear: () => { state.query = ''; if (searchInput) searchInput.value = ''; } });

      chipsEl.innerHTML = chips.map((c, idx) =>
        `<span class="chip">${c.label} <button data-chip="${idx}" aria-label="Remove filter">×</button></span>`
      ).join('') + (chips.length > 0 ? `<button class="remove-link" id="clear-all-chips" style="margin-left:6px">Clear all</button>` : '');

      chipsEl.querySelectorAll('[data-chip]').forEach(btn => {
        btn.addEventListener('click', () => {
          chips[Number(btn.dataset.chip)].clear();
          syncButtons();
          render();
        });
      });
      document.getElementById('clear-all-chips')?.addEventListener('click', resetAll);
    };

    const syncButtons = () => {
      document.querySelectorAll('[data-filter-cat]').forEach(b => b.classList.toggle('active', b.dataset.filterCat === state.category));
      document.querySelectorAll('[data-filter-col]').forEach(b => b.classList.toggle('active', b.dataset.filterCol === state.collection));
      document.querySelectorAll('[data-filter-size]').forEach(b => b.classList.toggle('active', b.dataset.filterSize === state.size));
      const saleCheck = document.getElementById('filter-sale-only');
      if (saleCheck) saleCheck.checked = state.saleOnly;
      if (priceMaxLabel) priceMaxLabel.textContent = NNApp.formatPrice(state.maxPrice);
    };

    const resetAll = () => {
      state.category = 'all';
      state.collection = 'all';
      state.size = 'all';
      state.saleOnly = false;
      state.maxPrice = 30000;
      state.query = '';
      if (priceSlider) priceSlider.value = 30000;
      if (searchInput) searchInput.value = '';
      syncButtons();
      render();
    };

    const render = () => {
      const items = getFiltered();
      if (countEl) countEl.textContent = `${items.length} piece${items.length === 1 ? '' : 's'} shown`;
      if (!grid) return;

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>No pieces match those filters</h3>
            <p>Try widening your price range or clearing a category filter.</p>
            <button class="btn btn-primary btn-sm" id="empty-reset-btn">Reset All Filters</button>
          </div>`;
        document.getElementById('empty-reset-btn')?.addEventListener('click', resetAll);
      } else {
        grid.innerHTML = items.map(p => NNApp.renderProductCard(p)).join('');
        NNApp.observeReveals();
      }
      renderChips();
    };

    document.querySelectorAll('[data-filter-cat]').forEach(btn => {
      btn.addEventListener('click', () => { state.category = btn.dataset.filterCat; syncButtons(); render(); });
    });
    document.querySelectorAll('[data-filter-col]').forEach(btn => {
      btn.addEventListener('click', () => { state.collection = btn.dataset.filterCol; syncButtons(); render(); });
    });
    document.querySelectorAll('[data-filter-size]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.size = state.size === btn.dataset.filterSize ? 'all' : btn.dataset.filterSize;
        syncButtons();
        render();
      });
    });

    document.getElementById('filter-sale-only')?.addEventListener('change', (e) => {
      state.saleOnly = e.target.checked;
      render();
    });

    priceSlider?.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      if (priceMaxLabel) priceMaxLabel.textContent = NNApp.formatPrice(state.maxPrice);
      render();
    });

    sortSelect?.addEventListener('change', (e) => { state.sort = e.target.value; render(); });
    searchInput?.addEventListener('input', (e) => { state.query = e.target.value; render(); });

    document.querySelectorAll('[data-grid-cols]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-grid-cols]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        grid.className = 'product-grid ' + (btn.dataset.gridCols === '4' ? '' : `cols-${btn.dataset.gridCols}`);
      });
    });

    document.getElementById('mobile-filter-open')?.addEventListener('click', () => sidebar?.classList.add('open'));
    document.getElementById('mobile-filter-close')?.addEventListener('click', () => sidebar?.classList.remove('open'));
    document.getElementById('sidebar-reset-btn')?.addEventListener('click', resetAll);

    syncButtons();
    render();
    document.addEventListener('nn:currency-changed', () => {
      if (priceMaxLabel) priceMaxLabel.textContent = NNApp.formatPrice(state.maxPrice);
      render();
    });
  },

  /* ---------- PRODUCT DETAIL PAGE ---------- */
  product() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || NN_PRODUCTS[0].id;
    const p = NNApp.getProductById(id) || NN_PRODUCTS[0];
    document.title = `${p.name} — NN Fashion Gallery`;

    let selColor = p.colors[0].name;
    let selSize = p.sizes[0];
    let qty = 1;

    const mount = document.getElementById('pdp-mount');
    const breadcrumb = document.getElementById('pdp-breadcrumb');
    const relatedGrid = document.getElementById('pdp-related-grid');

    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> <span>/</span>
        <a href="shop.html">Shop</a> <span>/</span>
        <a href="shop.html?category=${p.category}">${p.category}</a> <span>/</span>
        <span style="color:var(--text-primary)">${p.name}</span>
      `;
    }

    const renderPDP = () => {
      const hasSale = p.comparePrice && p.comparePrice > p.price;
      const pct = hasSale ? Math.round((1 - p.price / p.comparePrice) * 100) : 0;
      const wish = NNApp.isWishlisted(p.id);
      const waText = `Hello NN Fashion Gallery! I would like to order:\n• ${p.name} (${p.sku})\n• Color: ${selColor}\n• Size: ${selSize}\n• Qty: ${qty}\n• Price: ${NNApp.formatPrice(p.price * qty)}`;

      mount.innerHTML = `
        <div class="pdp-gallery">
          <div class="pdp-thumbs">
            ${p.images.map((img, i) => `
              <button class="pdp-thumb ${i === 0 ? 'active' : ''}" data-img="${img}">
                <img src="${img}" alt="${p.name} view ${i + 1}">
              </button>
            `).join('')}
          </div>
          <div class="pdp-main-img">
            <img id="pdp-main-photo" src="${p.images[0]}" alt="${p.name}">
          </div>
        </div>

        <div class="pdp-info">
          <span class="eyebrow">${p.collection} · ${p.sku}</span>
          <h1 class="pdp-title">${p.name}</h1>
          <div class="pdp-rating-row">
            <span class="stars">★★★★★</span>
            <span>${p.rating} (${NNApp.getReviewsForProduct(p.id).length + p.reviewsCount} reviews)</span>
          </div>
          <div class="pdp-price">
            <span>${NNApp.formatPrice(p.price)}</span>
            ${hasSale ? `<span class="old-price">${NNApp.formatPrice(p.comparePrice)}</span><span class="save-pill">Save ${pct}%</span>` : ''}
          </div>
          <p class="pdp-desc">${p.description}</p>
          <span class="stock-note"><span class="stock-dot"></span>In Stock — ${p.stock} pieces ready to ship from Colombo</span>

          <div>
            <div class="option-label"><span>Color</span><strong id="pdp-color-label">${selColor}</strong></div>
            <div style="display:flex;gap:10px">
              ${p.colors.map((c, i) => `
                <button class="color-pill ${c.name === selColor ? 'active' : ''}" data-color="${c.name}" title="${c.name}">
                  <span style="background:${c.hex}"></span>
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="option-label">
              <span>Size: <strong id="pdp-size-label">${selSize}</strong></span>
              <button class="remove-link" onclick="NNApp.openSizeGuide()">Size Guide</button>
            </div>
            <div class="size-pills">
              ${p.sizes.map(s => `
                <button class="size-pill ${s === selSize ? 'active' : ''}" data-size="${s}">${s}</button>
              `).join('')}
            </div>
          </div>

          <div class="pdp-cta-row">
            <div class="qty-control" style="height:50px">
              <button id="pdp-qty-minus" style="width:40px;height:100%">−</button>
              <span id="pdp-qty-val" style="min-width:34px">${qty}</span>
              <button id="pdp-qty-plus" style="width:40px;height:100%">+</button>
            </div>
            <button class="btn btn-primary" id="pdp-add-btn">Add to Bag — ${NNApp.formatPrice(p.price * qty)}</button>
          </div>

          <div class="pdp-secondary-ctas">
            <button class="btn btn-outline" id="pdp-buy-now">Buy Now</button>
            <a id="pdp-wa-link" href="${NNApp.buildWhatsAppLink(waText)}" target="_blank" rel="noopener" class="btn btn-whatsapp">
              ${NNApp.ICONS.whatsapp} Order on WhatsApp
            </a>
          </div>

          <button class="btn btn-outline btn-sm" data-wishlist-id="${p.id}" onclick="NNApp.toggleWishlist('${p.id}')" style="align-self:flex-start">
            ${wish ? NNApp.ICONS.heartFilled : NNApp.ICONS.heart} <span class="wish-label">${wish ? 'Saved to Wishlist' : 'Save to Wishlist'}</span>
          </button>

          <div class="pdp-trust-strip">
            <div><strong>Island-Wide Delivery</strong>2–4 business days</div>
            <div><strong>Cash on Delivery</strong>Pay safely at your door</div>
            <div><strong>7-Day Exchange</strong>Hassle-free size swap</div>
          </div>

          <div class="accordion">
            <div class="accordion-item open">
              <button class="accordion-trigger"><span>Fabric &amp; Care</span><span>+</span></button>
              <div class="accordion-content" style="max-height:200px">
                <div class="accordion-content-inner">
                  <strong>Fabric:</strong> ${p.fabric}<br>
                  <strong>Care:</strong> ${p.care}
                </div>
              </div>
            </div>
            <div class="accordion-item">
              <button class="accordion-trigger"><span>Size &amp; Fit</span><span>+</span></button>
              <div class="accordion-content"><div class="accordion-content-inner">${p.fit}</div></div>
            </div>
            <div class="accordion-item">
              <button class="accordion-trigger"><span>Delivery &amp; Exchanges</span><span>+</span></button>
              <div class="accordion-content"><div class="accordion-content-inner">Same-day express courier available within Colombo 01–15. Standard island-wide delivery takes 2–4 working days. Free shipping on orders over Rs. 15,000. Exchanges accepted within 7 days with tags attached.</div></div>
            </div>
          </div>
        </div>
      `;

      // Thumbnail switching
      mount.querySelectorAll('.pdp-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
          mount.querySelectorAll('.pdp-thumb').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          document.getElementById('pdp-main-photo').src = btn.dataset.img;
        });
      });

      const updateDynamicLabels = () => {
        const msg = `Hello NN Fashion Gallery! I would like to order:\n• ${p.name} (${p.sku})\n• Color: ${selColor}\n• Size: ${selSize}\n• Qty: ${qty}\n• Price: ${NNApp.formatPrice(p.price * qty)}`;
        const wa = document.getElementById('pdp-wa-link');
        if (wa) wa.href = NNApp.buildWhatsAppLink(msg);
        const addBtn = document.getElementById('pdp-add-btn');
        if (addBtn) addBtn.textContent = `Add to Bag — ${NNApp.formatPrice(p.price * qty)}`;
      };

      mount.querySelectorAll('.color-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          mount.querySelectorAll('.color-pill').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          selColor = btn.dataset.color;
          document.getElementById('pdp-color-label').textContent = selColor;
          updateDynamicLabels();
        });
      });

      mount.querySelectorAll('.size-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          mount.querySelectorAll('.size-pill').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          selSize = btn.dataset.size;
          document.getElementById('pdp-size-label').textContent = selSize;
          updateDynamicLabels();
        });
      });

      document.getElementById('pdp-qty-minus')?.addEventListener('click', () => {
        if (qty > 1) qty--;
        document.getElementById('pdp-qty-val').textContent = qty;
        updateDynamicLabels();
      });
      document.getElementById('pdp-qty-plus')?.addEventListener('click', () => {
        if (qty < p.stock) qty++;
        document.getElementById('pdp-qty-val').textContent = qty;
        updateDynamicLabels();
      });

      document.getElementById('pdp-add-btn')?.addEventListener('click', () => {
        NNApp.addToCart(p.id, { size: selSize, color: selColor, qty });
      });

      document.getElementById('pdp-buy-now')?.addEventListener('click', () => {
        NNApp.addToCart(p.id, { size: selSize, color: selColor, qty, openDrawer: false });
        window.location.href = 'checkout.html';
      });
    };

    const renderReviews = () => {
      const list = document.getElementById('pdp-reviews-list');
      if (!list) return;
      const reviews = NNApp.getReviewsForProduct(p.id);
      if (reviews.length === 0) {
        list.innerHTML = `<div class="review-card"><p style="color:var(--text-secondary)">Be the first to share your thoughts on this piece!</p></div>`;
        return;
      }
      list.innerHTML = reviews.map(r => `
        <div class="review-card">
          <div class="review-head">
            <div>
              <strong>${r.name}</strong>
              <span style="font-size:0.76rem;color:var(--text-muted);margin-left:8px">${r.location || 'Verified Buyer'}</span>
            </div>
            <span class="stars">${'★'.repeat(r.rating)}</span>
          </div>
          <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.65">${r.comment}</p>
          <p style="font-size:0.72rem;color:var(--text-muted);margin-top:8px">${r.date}</p>
        </div>
      `).join('');
    };

    const renderRelated = () => {
      if (!relatedGrid) return;
      const rel = NN_PRODUCTS.filter(x => x.id !== p.id && (x.category === p.category || x.collection === p.collection)).slice(0, 4);
      relatedGrid.innerHTML = rel.map(x => NNApp.renderProductCard(x)).join('');
      NNApp.observeReveals();
    };

    document.getElementById('review-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rev-name').value.trim();
      const location = document.getElementById('rev-location').value.trim();
      const rating = Number(document.getElementById('rev-rating').value);
      const comment = document.getElementById('rev-comment').value.trim();
      if (!name || !comment) return;
      NNApp.addReview({ productId: p.id, name, location, rating, comment });
      e.target.reset();
      renderReviews();
      NNApp.showToast('Thank you for your review!');
    });

    renderPDP();
    renderReviews();
    renderRelated();
    document.addEventListener('nn:currency-changed', () => {
      renderPDP();
      renderRelated();
    });
  },

  /* ---------- COLLECTIONS PAGE ---------- */
  collections() {
    const colMount = document.getElementById('collections-showcase-mount');
    const lookMount = document.getElementById('lookbook-grid-mount');

    if (colMount) {
      colMount.innerHTML = NN_COLLECTIONS.map((c, idx) => `
        <div class="collection-showcase reveal ${idx % 2 === 1 ? 'reverse' : ''}">
          <div class="collection-media">
            <img src="${c.image}" alt="${c.title}" loading="lazy">
          </div>
          <div class="collection-copy">
            <span class="eyebrow">${c.subtitle}</span>
            <h2>${c.title}</h2>
            <p>${c.description}</p>
            <a href="${c.filterLink}" class="btn btn-primary">Explore Collection</a>
          </div>
        </div>
      `).join('');
    }

    if (lookMount) {
      lookMount.innerHTML = NN_LOOKBOOK.map(item => `
        <div class="look-card reveal" onclick="NNApp.openLightbox('${item.image}', '${item.title}', '${item.productId}')">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
          <div class="look-card-overlay">
            <h4>${item.title}</h4>
            <p>${item.tag} →</p>
          </div>
        </div>
      `).join('');
    }
    NNApp.observeReveals();
  },

  /* ---------- CART & WISHLIST PAGE ---------- */
  cart() {
    const render = () => {
      const itemsEl = document.getElementById('cart-page-items');
      const summaryEl = document.getElementById('cart-page-summary');
      const wishEl = document.getElementById('wishlist-page-grid');
      const cartData = NNApp.getCart();
      const subtotal = NNApp.getCartSubtotal();
      const discount = NNApp.getDiscountAmount(subtotal);
      const shipping = NNApp.getShippingCost(subtotal);
      const total = Math.max(0, subtotal - discount + shipping);

      if (itemsEl) {
        if (cartData.length === 0) {
          itemsEl.innerHTML = `
            <div style="text-align:center;padding:48px 16px">
              <h3 class="display-title" style="font-size:2rem;margin-bottom:10px">Your bag is empty</h3>
              <p style="color:var(--text-secondary);margin-bottom:22px">Discover our new-season linen dresses, tailored menswear, and festive sarees.</p>
              <a href="shop.html" class="btn btn-primary">Start Shopping</a>
            </div>`;
        } else {
          itemsEl.innerHTML = cartData.map((item, idx) => {
            const p = NNApp.getProductById(item.id);
            if (!p) return '';
            return `
              <div class="cart-row">
                <a href="product.html?id=${p.id}"><img src="${p.images[0]}" alt="${p.name}"></a>
                <div>
                  <span class="product-card-category">${p.collection}</span>
                  <a href="product.html?id=${p.id}" style="display:block;font-family:var(--font-display);font-size:1.35rem;font-weight:500">${p.name}</a>
                  <p style="font-size:0.84rem;color:var(--text-secondary);margin:4px 0 10px">${item.color} · Size ${item.size}</p>
                  <div class="qty-control">
                    <button onclick="NNApp.updateCartQty(${idx}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="NNApp.updateCartQty(${idx}, 1)">+</button>
                  </div>
                </div>
                <div class="cart-row-right">
                  <strong style="font-size:1.05rem">${NNApp.formatPrice(p.price * item.qty)}</strong>
                  <span style="font-size:0.78rem;color:var(--text-muted)">${NNApp.formatPrice(p.price)} each</span>
                  <button class="remove-link" onclick="NNApp.removeFromCart(${idx})">Remove</button>
                </div>
              </div>
            `;
          }).join('');
        }
      }

      if (summaryEl) {
        const promo = NNApp.getAppliedPromo();
        summaryEl.innerHTML = `
          <h3>Order Summary</h3>
          <div class="summary-line"><span>Subtotal</span><span>${NNApp.formatPrice(subtotal)}</span></div>
          ${discount > 0 ? `<div class="summary-line" style="color:var(--accent-sage)"><span>Discount (${promo})</span><span>−${NNApp.formatPrice(discount)}</span></div>` : ''}
          <div class="summary-line"><span>Island-Wide Delivery</span><span>${shipping === 0 && subtotal > 0 ? 'FREE' : NNApp.formatPrice(shipping)}</span></div>
          <div class="summary-total"><span>Total</span><span>${NNApp.formatPrice(total)}</span></div>

          <form class="promo-form" id="cart-promo-form">
            <input type="text" id="promo-code-input" class="form-input" placeholder="Promo code (e.g. WELCOME15)" value="${promo || ''}">
            <button type="submit" class="btn btn-outline btn-sm">Apply</button>
          </form>
          <p id="promo-feedback" style="font-size:0.78rem;color:var(--text-muted)">Try codes: <strong>NN10</strong>, <strong>WELCOME15</strong>, or <strong>FREESHIP</strong></p>

          ${cartData.length > 0 ? `<a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>` : ''}
          <a href="shop.html" class="btn btn-outline btn-block btn-sm">Continue Shopping</a>
        `;

        document.getElementById('cart-promo-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const code = document.getElementById('promo-code-input').value;
          const res = NNApp.applyPromo(code);
          const fb = document.getElementById('promo-feedback');
          if (fb) {
            fb.textContent = res.message;
            fb.style.color = res.ok ? 'var(--accent-sage)' : 'var(--accent-terracotta)';
          }
        });
      }

      if (wishEl) {
        const wIds = NNApp.getWishlist();
        if (wIds.length === 0) {
          wishEl.innerHTML = `<p style="grid-column:1/-1;color:var(--text-muted)">You haven't saved any pieces to your wishlist yet. Tap the heart icon on any product to save it here.</p>`;
        } else {
          wishEl.innerHTML = wIds.map(id => {
            const p = NNApp.getProductById(id);
            return p ? NNApp.renderProductCard(p) : '';
          }).join('');
          NNApp.observeReveals();
        }
      }
    };

    render();
    document.addEventListener('nn:cart-updated', render);
    document.addEventListener('nn:wishlist-updated', render);
    document.addEventListener('nn:currency-changed', render);
  },

  /* ---------- CHECKOUT PAGE ---------- */
  checkout() {
    const formWrap = document.getElementById('checkout-form-wrap');
    const summaryEl = document.getElementById('checkout-summary');
    const districtSel = document.getElementById('co-district');
    let shippingMethod = 'standard';
    let paymentMethod = 'cod';

    if (districtSel) {
      districtSel.innerHTML = NN_CONFIG.districts.map(d => `<option value="${d}">${d}</option>`).join('');
    }

    const renderSummary = () => {
      if (!summaryEl) return;
      const cartData = NNApp.getCart();
      const subtotal = NNApp.getCartSubtotal();
      const discount = NNApp.getDiscountAmount(subtotal);
      const shipping = NNApp.getShippingCost(subtotal, shippingMethod);
      const total = Math.max(0, subtotal - discount + shipping);

      if (cartData.length === 0) {
        summaryEl.innerHTML = `
          <h3>Your Bag Is Empty</h3>
          <p style="font-size:0.88rem;color:var(--text-secondary)">Add items before completing checkout.</p>
          <a href="shop.html" class="btn btn-primary btn-block">Browse Shop</a>
        `;
        return;
      }

      summaryEl.innerHTML = `
        <h3>Order Summary (${NNApp.getCartCount()})</h3>
        <div style="display:flex;flex-direction:column;gap:12px;max-height:280px;overflow-y:auto">
          ${cartData.map(item => {
            const p = NNApp.getProductById(item.id);
            if (!p) return '';
            return `
              <div style="display:grid;grid-template-columns:56px 1fr auto;gap:10px;align-items:center">
                <img src="${p.images[0]}" alt="${p.name}" style="width:56px;height:72px;object-fit:cover;border-radius:2px">
                <div>
                  <div style="font-size:0.86rem;font-weight:600;line-height:1.2">${p.name}</div>
                  <div style="font-size:0.74rem;color:var(--text-muted)">${item.color} · ${item.size} × ${item.qty}</div>
                </div>
                <div style="font-size:0.86rem;font-weight:600">${NNApp.formatPrice(p.price * item.qty)}</div>
              </div>
            `;
          }).join('')}
        </div>
        <div style="border-top:1px solid var(--border-light);padding-top:14px;display:flex;flex-direction:column;gap:8px">
          <div class="summary-line"><span>Subtotal</span><span>${NNApp.formatPrice(subtotal)}</span></div>
          ${discount > 0 ? `<div class="summary-line" style="color:var(--accent-sage)"><span>Discount (${NNApp.getAppliedPromo()})</span><span>−${NNApp.formatPrice(discount)}</span></div>` : ''}
          <div class="summary-line"><span>Delivery (${shippingMethod === 'express' ? 'Express' : 'Standard'})</span><span>${shipping === 0 ? 'FREE' : NNApp.formatPrice(shipping)}</span></div>
          <div class="summary-total"><span>Total Due</span><span>${NNApp.formatPrice(total)}</span></div>
        </div>
      `;
    };

    document.querySelectorAll('input[name="shipping-method"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        shippingMethod = e.target.value;
        document.querySelectorAll('[data-ship-opt]').forEach(l => l.classList.toggle('selected', l.dataset.shipOpt === shippingMethod));
        renderSummary();
      });
    });

    document.querySelectorAll('input[name="payment-method"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        paymentMethod = e.target.value;
        document.querySelectorAll('[data-pay-opt]').forEach(l => l.classList.toggle('selected', l.dataset.payOpt === paymentMethod));
        const cardFields = document.getElementById('card-preview-fields');
        if (cardFields) cardFields.style.display = paymentMethod === 'card' ? 'grid' : 'none';
      });
    });

    document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const cartData = NNApp.getCart();
      if (cartData.length === 0) {
        NNApp.showToast('Your shopping bag is empty.');
        return;
      }

      const name = document.getElementById('co-name').value.trim();
      const phone = document.getElementById('co-phone').value.trim();
      const email = document.getElementById('co-email').value.trim();
      const address = document.getElementById('co-address').value.trim();
      const district = document.getElementById('co-district').value;
      const notes = document.getElementById('co-notes').value.trim();

      const subtotal = NNApp.getCartSubtotal();
      const discount = NNApp.getDiscountAmount(subtotal);
      const shipping = NNApp.getShippingCost(subtotal, shippingMethod);
      const total = Math.max(0, subtotal - discount + shipping);
      const orderId = `NN-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      const itemsSummary = cartData.map(i => {
        const p = NNApp.getProductById(i.id);
        return `• ${p.name} (${i.color}, Size ${i.size}) x${i.qty}`;
      }).join('\n');

      NNApp.saveOrder({ orderId, name, phone, email, address, district, paymentMethod, shippingMethod, total, items: cartData, createdAt: new Date().toISOString() });

      const waMsg = `Hello NN Fashion Gallery! I just placed order *${orderId}*:\n\n${itemsSummary}\n\nTotal: ${NNApp.formatPrice(total)}\nPayment: ${paymentMethod.toUpperCase()}\nDeliver to: ${name}, ${address}, ${district}\nPhone: ${phone}`;

      NNApp.clearCart();
      document.getElementById('checkout-layout-grid').innerHTML = `
        <div class="order-confirm-card" style="grid-column:1/-1">
          <div class="confirm-icon">${NNApp.ICONS.check}</div>
          <span class="eyebrow eyebrow-center">Order Confirmed</span>
          <h1 class="display-title" style="font-size:clamp(2.2rem,4vw,3.1rem);margin-bottom:10px">Thank you, ${name}!</h1>
          <p style="color:var(--text-secondary);max-width:500px;margin:0 auto 24px">
            Your order <strong>${orderId}</strong> has been received. Our Colombo dispatch team will confirm delivery to <strong>${district}</strong> via SMS/WhatsApp shortly.
          </p>
          <div style="background:var(--bg-soft);padding:20px;border-radius:4px;text-align:left;max-width:460px;margin:0 auto 28px;font-size:0.88rem;line-height:1.8">
            <div><strong>Order Total:</strong> ${NNApp.formatPrice(total)}</div>
            <div><strong>Payment:</strong> ${paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'bank' ? 'Bank Transfer' : 'Card Payment (Demo)'}</div>
            <div><strong>Delivery Address:</strong> ${address}, ${district}</div>
            ${notes ? `<div><strong>Notes:</strong> ${notes}</div>` : ''}
          </div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <a href="${NNApp.buildWhatsAppLink(waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp">
              ${NNApp.ICONS.whatsapp} Send Order on WhatsApp
            </a>
            <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
          </div>
        </div>
      `;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    renderSummary();
    document.addEventListener('nn:currency-changed', renderSummary);
  },

  /* ---------- CONTACT PAGE ---------- */
  contact() {
    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ct-name').value.trim();
      const feedback = document.getElementById('contact-feedback');
      if (feedback) {
        feedback.style.display = 'block';
        feedback.textContent = `Thank you, ${name}! Our concierge team at Ward Place will reply within 2 business hours.`;
      }
      NNApp.showToast('Message sent to NN Fashion Gallery');
      e.target.reset();
    });
  }
};
