/**
 * FURNIVO — Product Details Modal, Shopping Cart & Quick Buy Workflow
 */

(function () {
  'use strict';

  const CART_STORAGE_KEY = 'furnivo_cart_v1';
  const REVIEWS_STORAGE_KEY = 'furnivo_reviews_v1';
  // Configurable WhatsApp business number (country code + digits)
  const WHATSAPP_BUSINESS_NUMBER = '918760114592';

  const DEFAULT_REVIEWS_BY_CATEGORY = {
    Sofas: [
      { author: 'Ananya R.', rating: 5, date: 'Nov 2026', comment: 'Deep, supportive cushions and rich upholstery texture. Anchors our entire living room effortlessly.' },
      { author: 'Karthik M.', rating: 5, date: 'Oct 2026', comment: 'Solid joinery with zero creaking and very comfortable lumbar posture for long evenings.' }
    ],
    Beds: [
      { author: 'Priya S.', rating: 5, date: 'Nov 2026', comment: 'The timber finish is silky smooth and the headboard upholstery feels plush and architectural.' },
      { author: 'Vikram D.', rating: 4, date: 'Oct 2026', comment: 'Sturdy silent slat frame and easy white-glove installation. Worth the investment.' }
    ],
    'Dining Tables': [
      { author: 'Meera K.', rating: 5, date: 'Nov 2026', comment: 'Heavy solid wood craftsmanship and the chamfered edges look even better in natural daylight.' },
      { author: 'Rohan V.', rating: 5, date: 'Sep 2026', comment: 'Hosted a dinner for eight comfortably—wipes clean easily without losing its matte sheen.' }
    ],
    Wardrobes: [
      { author: 'Divya N.', rating: 5, date: 'Nov 2026', comment: 'Soft-close channels glide quietly and the interior storage layout keeps everything organized.' },
      { author: 'Arjun P.', rating: 5, date: 'Oct 2026', comment: 'Tinted glass and warm timber tones give our dressing room a bespoke boutique feel.' }
    ],
    'Office Furniture': [
      { author: 'Siddharth G.', rating: 5, date: 'Nov 2026', comment: 'Refined workspace proportions with thoughtful cable management and rock-solid stability.' },
      { author: 'Neha T.', rating: 4, date: 'Oct 2026', comment: 'Comfortable for full workdays and elevates the look of our home study immediately.' }
    ],
    'TV Units': [
      { author: 'Rakesh B.', rating: 5, date: 'Nov 2026', comment: 'Concealed rear cable channels keep our wall spotless and the wood grain matches beautifully.' },
      { author: 'Shruti L.', rating: 5, date: 'Oct 2026', comment: 'Clean minimalist proportions with generous concealed storage for media consoles.' }
    ]
  };

  const loadUserReviews = () => {
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  };

  const saveUserReviews = (reviewsMap) => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviewsMap));
    } catch {
      // Ignore storage errors
    }
  };

  const PRODUCT_SPECS = {
    'Aurelia Linen Sectional': {
      dimensions: '310 × 175 × 78 cm',
      material: 'Kiln-dried beechwood, Italian bouclé linen, American walnut base',
      warranty: '10-Year Frame & Cushion Core Warranty'
    },
    'Verona Velvet Sofa': {
      dimensions: '228 × 94 × 76 cm',
      material: 'Solid oak frame, performance cotton velvet, brushed brass legs',
      warranty: '10-Year Structural Frame Warranty'
    },
    'Marlow Curved Loveseat': {
      dimensions: '172 × 88 × 74 cm',
      material: 'Steam-bent European oak, Belgian wool-blend upholstery',
      warranty: '10-Year Structural Frame Warranty'
    },
    'Solis Walnut Platform Bed': {
      dimensions: '220 × 205 × 104 cm (King)',
      material: 'Solid American walnut, Belgian linen headboard, silent steel slat rail',
      warranty: '10-Year Structural Joinery Warranty'
    },
    'Celeste Bouclé Bed': {
      dimensions: '214 × 174 × 116 cm (Queen)',
      material: 'Solid beech frame, oat-beige bouclé upholstery, walnut legs',
      warranty: '10-Year Frame & Slat System Warranty'
    },
    'Kensington Walnut Suite Bed': {
      dimensions: '218 × 198 × 106 cm (King)',
      material: 'Solid American walnut, natural linen upholstery, brass sconce prep',
      warranty: '10-Year Structural Frame Warranty'
    },
    'Montrose Oak Dining Table': {
      dimensions: '240 × 100 × 76 cm (8-Seater)',
      material: 'Solid smoked European oak, matte plant-oil seal',
      warranty: '10-Year Timber & Joinery Warranty'
    },
    'Palazzo Round Dining Table': {
      dimensions: '150 cm Diameter × 76 cm High',
      material: 'Tempered dark stone-gloss top, sculpted walnut pedestal',
      warranty: '10-Year Structural Warranty'
    },
    'Atelier Walnut Bench Table': {
      dimensions: '210 × 95 × 76 cm',
      material: 'Solid oiled walnut slab, brushed stainless steel legs',
      warranty: '10-Year Timber & Frame Warranty'
    },
    'Monarch Sliding Wardrobe': {
      dimensions: '240 × 62 × 235 cm',
      material: 'Fluted walnut veneer, tempered bronze glass, soft-close tracks',
      warranty: '10-Year Hardware & Structure Warranty'
    },
    'Elara Walk-In Closet': {
      dimensions: '300 × 60 × 240 cm (Modular)',
      material: 'Espresso oak cabinetry, faux-linen drawer liners, warm LED strips',
      warranty: '10-Year Cabinetry & Lighting Driver Warranty'
    },
    'Novara Glass-Front Wardrobe': {
      dimensions: '210 × 60 × 230 cm',
      material: 'Tinted tempered glass, espresso frame, warm LED shelf strips',
      warranty: '10-Year Structural & Hinge Warranty'
    },
    'Sovereign Executive Desk': {
      dimensions: '180 × 82 × 75 cm',
      material: 'Solid American walnut, full-grain leather inlay, brushed brass',
      warranty: '10-Year Structural Frame Warranty'
    },
    'Meridian Ergonomic Chair': {
      dimensions: '68 × 66 × 108–116 cm',
      material: 'Full-grain leather upholstery, brushed steel frame, quiet casters',
      warranty: '10-Year Mechanism & Frame Warranty'
    },
    'Libretto Modular Bookcase': {
      dimensions: '220 × 40 × 220 cm',
      material: 'Solid natural oak shelving, deep archive drawers, brushed pulls',
      warranty: '10-Year Structural Frame Warranty'
    },
    'Lumina Oak Media Console': {
      dimensions: '220 × 44 × 46 cm',
      material: 'Natural white oak top, matte cream cabinetry, warm LED shelf',
      warranty: '10-Year Cabinetry & Lighting Warranty'
    },
    'Vesper Lowboard Unit': {
      dimensions: '195 × 46 × 64 cm',
      material: 'Solid natural oak, sculpted drawer pulls, soft-close glides',
      warranty: '10-Year Structural Frame Warranty'
    },
    'Linea Media Wall System': {
      dimensions: '280 × 45 × 215 cm',
      material: 'Smoked dark walnut cabinetry, recessed display spotlights, brushed hardware',
      warranty: '10-Year Cabinetry & Hardware Warranty'
    }
  };

  const parsePrice = (priceText) => {
    const numeric = parseFloat(String(priceText || '').replace(/[^0-9.]/g, ''));
    return Number.isFinite(numeric) ? numeric : 0;
  };

  const formatCurrency = (amount) => {
    return '₹' + Math.round(amount).toLocaleString('en-IN');
  };

  const loadCart = () => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const saveCart = (items) => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    let cart = loadCart();
    let activeModalProduct = null;
    let checkoutMode = 'cart'; // 'cart' | 'buy-now'
    let buyNowItem = null;
    let toastTimer = null;

    // Ensure Cart Trigger exists inside #primaryNav right after Contact Us (before Login)
    const navMenu = document.querySelector('#primaryNav');
    let cartTrigger = document.querySelector('.cart-trigger');

    if (navMenu && !cartTrigger) {
      cartTrigger = document.createElement('button');
      cartTrigger.type = 'button';
      cartTrigger.className = 'cart-trigger';
      cartTrigger.setAttribute('aria-label', 'Open shopping cart');
      cartTrigger.setAttribute('aria-expanded', 'false');
      cartTrigger.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
          <path d="M3 6h18"></path>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
        <span class="cart-label">Cart</span>
        <span class="cart-count" id="cartCount">0</span>
      `;

      const loginLink = navMenu.querySelector('.nav-link--login');
      if (loginLink) {
        navMenu.insertBefore(cartTrigger, loginLink);
      } else {
        navMenu.appendChild(cartTrigger);
      }
    }

    // Inject Cart Drawer, Quick Buy Modal, and Toast once
    const cartBackdrop = document.createElement('div');
    cartBackdrop.id = 'cartDrawerBackdrop';
    cartBackdrop.className = 'cart-backdrop';
    cartBackdrop.setAttribute('aria-hidden', 'true');
    cartBackdrop.innerHTML = `
      <aside class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cartDrawerTitle">
        <div class="cart-drawer-header">
          <h2 id="cartDrawerTitle">Your Cart</h2>
          <button type="button" class="cart-drawer-close" aria-label="Close cart">&times;</button>
        </div>
        <div class="cart-drawer-body" id="cartDrawerBody"></div>
        <div class="cart-drawer-footer" id="cartDrawerFooter">
          <div class="cart-subtotal-row">
            <span>Subtotal</span>
            <strong id="cartSubtotal">₹0</strong>
          </div>
          <div class="cart-footer-actions">
            <button type="button" class="btn btn--outline btn--sm" id="clearCartBtn">Clear</button>
            <button type="button" class="btn btn--gold btn--sm" id="proceedBuyBtn">Buy Now</button>
          </div>
        </div>
      </aside>
    `;
    document.body.appendChild(cartBackdrop);

    const buyBackdrop = document.createElement('div');
    buyBackdrop.id = 'buyNowModal';
    buyBackdrop.className = 'modal-backdrop';
    buyBackdrop.setAttribute('aria-hidden', 'true');
    buyBackdrop.setAttribute('role', 'dialog');
    buyBackdrop.setAttribute('aria-modal', 'true');
    buyBackdrop.setAttribute('aria-labelledby', 'buyModalTitle');
    buyBackdrop.innerHTML = `
      <div class="buy-modal-dialog">
        <button type="button" class="modal-close buy-modal-close" aria-label="Close order checkout">&times;</button>
        <span class="eyebrow">Order Summary</span>
        <h3 id="buyModalTitle" class="modal-title" style="margin-bottom: 4px;">Complete Your Order</h3>
        <p style="font-size: 0.9rem; color: var(--color-text-muted);">
          Review your selected furniture and enter delivery details to confirm directly via WhatsApp.
        </p>

        <div class="buy-summary-box" id="buySummaryBox"></div>

        <form id="buyCheckoutForm" novalidate style="display: grid; gap: 14px;">
          <div class="form-group">
            <label for="buyerName" class="form-label">Full Name <span>*</span></label>
            <input type="text" id="buyerName" class="form-control" placeholder="Enter your full name" required>
            <span class="field-error" aria-live="polite"></span>
          </div>
          <div class="form-group">
            <label for="buyerMobile" class="form-label">Mobile Number <span>*</span></label>
            <input type="tel" id="buyerMobile" class="form-control" placeholder="Enter 10-digit mobile number" required>
            <span class="field-error" aria-live="polite"></span>
          </div>
          <div class="form-group">
            <label for="buyerAddress" class="form-label">Delivery City / Address <span>*</span></label>
            <textarea id="buyerAddress" class="form-control" style="min-height: 76px;" placeholder="Street, apartment, city &amp; PIN code" required></textarea>
            <span class="field-error" aria-live="polite"></span>
          </div>
          <button type="submit" class="btn btn--primary" style="width: 100%;">Confirm Order via WhatsApp</button>
          <div id="buyCheckoutFeedback" class="form-feedback" role="status" aria-live="polite"></div>
        </form>
      </div>
    `;
    document.body.appendChild(buyBackdrop);

    const toastEl = document.createElement('div');
    toastEl.className = 'cart-toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    toastEl.innerHTML = `
      <span id="cartToastMsg"></span>
      <button type="button" class="cart-toast-btn" id="cartToastOpenBtn">View Cart</button>
    `;
    document.body.appendChild(toastEl);

    const cartCountEl = document.getElementById('cartCount');
    const mobileCartCountEl = document.getElementById('mobileCartCount');
    const mobileCartTrigger = document.querySelector('.mobile-cart-trigger');
    const cartBodyEl = document.getElementById('cartDrawerBody');
    const cartFooterEl = document.getElementById('cartDrawerFooter');
    const cartSubtotalEl = document.getElementById('cartSubtotal');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const proceedBuyBtn = document.getElementById('proceedBuyBtn');
    const cartCloseBtn = cartBackdrop.querySelector('.cart-drawer-close');

    const buySummaryBox = document.getElementById('buySummaryBox');
    const buyForm = document.getElementById('buyCheckoutForm');
    const buyFeedback = document.getElementById('buyCheckoutFeedback');
    const buyCloseBtn = buyBackdrop.querySelector('.buy-modal-close');

    const showToast = (message) => {
      const msgEl = document.getElementById('cartToastMsg');
      if (msgEl) msgEl.textContent = message;
      toastEl.classList.add('is-visible');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.classList.remove('is-visible');
      }, 3200);
    };

    const getProductFromCard = (card) => {
      if (!card) return null;
      const d = card.dataset;
      const name = d.name || 'FURNIVO Piece';
      const category = d.category || 'Furniture';
      const specs = PRODUCT_SPECS[name] || {};
      const cardDescEl = card.querySelector('.product-description');
      const cardImgEl = card.querySelector('.product-media img');
      const brandLogo = document.querySelector('.brand-logo');
      const brandHref = brandLogo ? brandLogo.getAttribute('href') || 'index.html' : 'index.html';
      const basePath = brandHref.startsWith('../') ? '../' : '';
      const defaultEnquiryUrl = `${basePath}contact.html?category=${encodeURIComponent(category)}&product=${encodeURIComponent(name)}`;

      return {
        name,
        category,
        priceFormatted: d.price || '₹0',
        priceNum: parsePrice(d.price),
        image: d.image || (cardImgEl ? cardImgEl.getAttribute('src') || '' : ''),
        description: d.description || (cardDescEl ? cardDescEl.textContent.trim() : ''),
        dimensions: d.dimensions || specs.dimensions || 'Custom sizing available',
        material: d.material || specs.material || 'Solid hardwood & premium upholstery',
        warranty: d.warranty || specs.warranty || '10-Year Structural Warranty',
        enquiryUrl: d.enquiryUrl || defaultEnquiryUrl
      };
    };

    const updateCartUI = () => {
      const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
      const subtotal = cart.reduce((sum, item) => sum + item.priceNum * item.qty, 0);

      if (cartCountEl) cartCountEl.textContent = String(totalQty);
      if (mobileCartCountEl) {
        mobileCartCountEl.textContent = String(totalQty);
        mobileCartCountEl.hidden = totalQty === 0;
      }
      if (cartSubtotalEl) cartSubtotalEl.textContent = formatCurrency(subtotal);

      if (!cartBodyEl || !cartFooterEl) return;

      if (cart.length === 0) {
        cartBodyEl.innerHTML = `
          <div class="cart-empty">
            <strong>Your cart is currently empty</strong>
            <p>Browse our Sofas, Beds, Dining Tables, Wardrobes, Office Furniture, and TV Units to add pieces here.</p>
          </div>
        `;
        cartFooterEl.style.display = 'none';
        return;
      }

      cartFooterEl.style.display = 'grid';
      cartBodyEl.innerHTML = cart
        .map(
          (item, idx) => `
          <div class="cart-item" data-index="${idx}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
              <div class="cart-item-title">${item.name}</div>
              <div class="cart-item-meta">${item.category} &middot; ${formatCurrency(item.priceNum)}</div>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn js-cart-dec" data-index="${idx}" aria-label="Decrease quantity">-</button>
                  <span class="qty-val">${item.qty}</span>
                  <button type="button" class="qty-btn js-cart-inc" data-index="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="cart-remove-btn js-cart-remove" data-index="${idx}">Remove</button>
              </div>
            </div>
          </div>
        `
        )
        .join('');
    };

    const addToCart = (product, triggerBtn) => {
      if (!product) return;
      const existing = cart.find((item) => item.name === product.name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          name: product.name,
          category: product.category,
          priceNum: product.priceNum,
          priceFormatted: product.priceFormatted,
          image: product.image,
          qty: 1
        });
      }
      saveCart(cart);
      updateCartUI();
      showToast(`${product.name} added to cart`);

      if (triggerBtn) {
        const originalText = triggerBtn.dataset.originalLabel || triggerBtn.textContent;
        triggerBtn.dataset.originalLabel = originalText;
        triggerBtn.textContent = 'Added ✓';
        setTimeout(() => {
          triggerBtn.textContent = originalText;
        }, 1400);
      }
    };

    const openCartDrawer = () => {
      updateCartUI();
      cartBackdrop.classList.add('is-open');
      cartBackdrop.setAttribute('aria-hidden', 'false');
      if (cartTrigger) cartTrigger.setAttribute('aria-expanded', 'true');
      if (mobileCartTrigger) mobileCartTrigger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      toastEl.classList.remove('is-visible');
    };

    const closeCartDrawer = () => {
      cartBackdrop.classList.remove('is-open');
      cartBackdrop.setAttribute('aria-hidden', 'true');
      if (cartTrigger) cartTrigger.setAttribute('aria-expanded', 'false');
      if (mobileCartTrigger) mobileCartTrigger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    const renderBuySummary = () => {
      const items = checkoutMode === 'buy-now' && buyNowItem ? [buyNowItem] : cart;
      const total = items.reduce((sum, item) => sum + item.priceNum * item.qty, 0);

      buySummaryBox.innerHTML =
        items
          .map(
            (item) => `
          <div class="buy-summary-item">
            <div>
              <strong style="color: var(--color-primary);">${item.name}</strong>
              <div style="font-size: 0.82rem; color: var(--color-text-muted);">${item.category} &middot; ${formatCurrency(item.priceNum)} &times; ${item.qty}</div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              ${
                checkoutMode === 'buy-now'
                  ? `<div class="qty-stepper">
                      <button type="button" class="qty-btn js-buy-dec" aria-label="Decrease quantity">-</button>
                      <span class="qty-val">${item.qty}</span>
                      <button type="button" class="qty-btn js-buy-inc" aria-label="Increase quantity">+</button>
                    </div>`
                  : ''
              }
              <strong>${formatCurrency(item.priceNum * item.qty)}</strong>
            </div>
          </div>
        `
          )
          .join('') +
        `
        <div class="buy-summary-total">
          <span>Estimated Total</span>
          <span>${formatCurrency(total)}</span>
        </div>
      `;
    };

    const openBuyModal = (mode, item = null) => {
      checkoutMode = mode;
      buyNowItem = item ? { ...item, qty: 1 } : null;
      if (buyFeedback) {
        buyFeedback.className = 'form-feedback';
        buyFeedback.textContent = '';
      }
      renderBuySummary();
      closeCartDrawer();
      closeProductModal();
      buyBackdrop.classList.add('is-open');
      buyBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const buyerNameEl = document.getElementById('buyerName');
      if (buyerNameEl) buyerNameEl.focus();
    };

    const closeBuyModal = () => {
      buyBackdrop.classList.remove('is-open');
      buyBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    // Cart Drawer Events
    if (cartTrigger) {
      cartTrigger.addEventListener('click', openCartDrawer);
    }
    if (mobileCartTrigger) {
      mobileCartTrigger.addEventListener('click', openCartDrawer);
    }
    const toastOpenBtn = document.getElementById('cartToastOpenBtn');
    if (toastOpenBtn) {
      toastOpenBtn.addEventListener('click', openCartDrawer);
    }
    if (cartCloseBtn) {
      cartCloseBtn.addEventListener('click', closeCartDrawer);
    }
    cartBackdrop.addEventListener('click', (event) => {
      if (event.target === cartBackdrop) closeCartDrawer();
    });

    cartBodyEl.addEventListener('click', (event) => {
      const decBtn = event.target.closest('.js-cart-dec');
      const incBtn = event.target.closest('.js-cart-inc');
      const remBtn = event.target.closest('.js-cart-remove');

      if (decBtn) {
        const idx = Number(decBtn.dataset.index);
        if (cart[idx]) {
          cart[idx].qty -= 1;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
          saveCart(cart);
          updateCartUI();
        }
      } else if (incBtn) {
        const idx = Number(incBtn.dataset.index);
        if (cart[idx]) {
          cart[idx].qty += 1;
          saveCart(cart);
          updateCartUI();
        }
      } else if (remBtn) {
        const idx = Number(remBtn.dataset.index);
        cart.splice(idx, 1);
        saveCart(cart);
        updateCartUI();
      }
    });

    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', () => {
        cart = [];
        saveCart(cart);
        updateCartUI();
      });
    }

    if (proceedBuyBtn) {
      proceedBuyBtn.addEventListener('click', () => {
        if (cart.length > 0) openBuyModal('cart');
      });
    }

    // Buy Now Modal Events
    if (buyCloseBtn) {
      buyCloseBtn.addEventListener('click', closeBuyModal);
    }
    buyBackdrop.addEventListener('click', (event) => {
      if (event.target === buyBackdrop) closeBuyModal();
    });

    buySummaryBox.addEventListener('click', (event) => {
      if (!buyNowItem) return;
      if (event.target.closest('.js-buy-inc')) {
        buyNowItem.qty += 1;
        renderBuySummary();
      } else if (event.target.closest('.js-buy-dec') && buyNowItem.qty > 1) {
        buyNowItem.qty -= 1;
        renderBuySummary();
      }
    });

    if (buyForm) {
      const buyerName = document.getElementById('buyerName');
      const buyerMobile = document.getElementById('buyerMobile');
      const buyerAddress = document.getElementById('buyerAddress');

      const setBuyError = (input, msg) => {
        const errEl = input.closest('.form-group')?.querySelector('.field-error');
        if (msg) {
          input.classList.add('is-invalid');
          if (errEl) errEl.textContent = msg;
        } else {
          input.classList.remove('is-invalid');
          if (errEl) errEl.textContent = '';
        }
      };

      [buyerName, buyerMobile, buyerAddress].forEach((el) => {
        if (el) el.addEventListener('input', () => setBuyError(el, ''));
      });

      buyForm.addEventListener('submit', (event) => {
        event.preventDefault();
        let valid = true;

        if (!buyerName.value.trim() || buyerName.value.trim().length < 2) {
          setBuyError(buyerName, 'Please enter your full name.');
          valid = false;
        }
        const digits = buyerMobile.value.trim().replace(/[\s\-()+]/g, '');
        if (!/^\d{10,15}$/.test(digits)) {
          setBuyError(buyerMobile, 'Please enter a valid 10 to 15 digit mobile number.');
          valid = false;
        }
        if (!buyerAddress.value.trim() || buyerAddress.value.trim().length < 5) {
          setBuyError(buyerAddress, 'Please enter your delivery address.');
          valid = false;
        }

        if (!valid) {
          buyFeedback.textContent = 'Please complete the required delivery details.';
          buyFeedback.className = 'form-feedback is-visible form-feedback--error';
          return;
        }

        const items = checkoutMode === 'buy-now' && buyNowItem ? [buyNowItem] : cart;
        const total = items.reduce((sum, item) => sum + item.priceNum * item.qty, 0);
        const lines = items.map(
          (item, i) => `${i + 1}. ${item.name} (${item.category}) × ${item.qty} = ${formatCurrency(item.priceNum * item.qty)}`
        );

        const orderText = [
          'Hello FURNIVO,',
          'I would like to place an order for the following furniture:',
          '',
          ...lines,
          '',
          `*Total Amount:* ${formatCurrency(total)}`,
          `*Customer Name:* ${buyerName.value.trim()}`,
          `*Mobile Number:* ${buyerMobile.value.trim()}`,
          `*Delivery Address:* ${buyerAddress.value.trim()}`
        ].join('\n');

        const whatsappTarget = WHATSAPP_BUSINESS_NUMBER.replace(/[^0-9A-Za-z_]/g, '');
        const whatsappUrl = `https://wa.me/${whatsappTarget}?text=${encodeURIComponent(orderText)}`;
        const whatsappWindow = window.open(whatsappUrl, '_blank');
        if (whatsappWindow) {
          whatsappWindow.opener = null;
        } else {
          window.location.assign(whatsappUrl);
        }

        buyFeedback.textContent =
          'WhatsApp has been opened with your itemized order summary. Please review and send the message there. ';
        const directLink = document.createElement('a');
        directLink.href = whatsappUrl;
        directLink.target = '_blank';
        directLink.rel = 'noopener noreferrer';
        directLink.textContent = 'Open WhatsApp';
        directLink.style.fontWeight = '700';
        directLink.style.textDecoration = 'underline';
        buyFeedback.appendChild(directLink);
        buyFeedback.className = 'form-feedback is-visible form-feedback--info';
      });
    }

    // Product Card Button Listeners (Add to Cart & View Details)
    document.querySelectorAll('.js-add-to-cart').forEach((button) => {
      button.addEventListener('click', () => {
        const product = getProductFromCard(button.closest('.product-card'));
        addToCart(product, button);
      });
    });

    const isProductsPage = /(?:^|\/)services\//i.test(window.location.pathname);

    const CATEGORY_PAGE_MAP = {
      Sofas: 'services/sofas.html',
      Beds: 'services/beds.html',
      'Dining Tables': 'services/dining-tables.html',
      Wardrobes: 'services/wardrobes.html',
      'Office Furniture': 'services/office-furniture.html',
      'TV Units': 'services/tv-units.html'
    };

    // Product Details Modal (create dynamically if not present in HTML)
    let modal = document.getElementById('productModal');
    if (!modal && document.querySelector('.js-view-details')) {
      modal = document.createElement('div');
      modal.id = 'productModal';
      modal.className = 'modal-backdrop';
      modal.setAttribute('aria-hidden', 'true');
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'productModalTitle');
      const modalActionsMarkup = isProductsPage
        ? `
              <button type="button" class="btn btn--primary btn--sm modal-buy-now-btn">Buy Now</button>
              <button type="button" class="btn btn--outline btn--sm modal-add-cart-btn">Add to Cart</button>
              <a href="contact.html" class="btn btn--gold btn--sm modal-enquiry-btn">Enquire Now</a>
            `
        : `
              <a href="services/all-products.html" class="btn btn--primary btn--sm modal-view-product-btn">View in Products</a>
              <a href="contact.html" class="btn btn--gold btn--sm modal-enquiry-btn">Enquire Now</a>
            `;
      modal.innerHTML = `
        <div class="modal-dialog">
          <button type="button" class="modal-close" aria-label="Close product details">&times;</button>
          <div class="modal-media">
            <img src="" alt="">
          </div>
          <div class="modal-content">
            <span class="modal-category"></span>
            <h3 id="productModalTitle" class="modal-title"></h3>
            <div class="modal-price"></div>
            <p class="modal-desc"></p>
            <div class="modal-specs">
              <div><span>Dimensions</span><strong data-spec="dimensions" style="text-align: right;"></strong></div>
              <div><span>Material</span><strong data-spec="material" style="text-align: right;"></strong></div>
              <div><span>Warranty</span><strong data-spec="warranty" style="text-align: right;"></strong></div>
            </div>
            <div class="modal-reviews" id="modalReviewsSection">
              <div class="modal-reviews-header">
                <div class="modal-reviews-summary">
                  <span class="modal-reviews-heading">Reviews</span>
                  <span class="modal-reviews-rating" id="modalReviewRating"></span>
                </div>
                <button type="button" class="modal-write-review-btn" id="modalWriteReviewBtn">+ Write Review</button>
              </div>
              <form class="modal-review-form" id="modalReviewForm" hidden novalidate>
                <div class="modal-review-form-row">
                  <input type="text" id="reviewAuthorInput" class="form-control" placeholder="Your name" required>
                  <select id="reviewRatingInput" class="form-control" aria-label="Star rating">
                    <option value="5">5 &#9733;</option>
                    <option value="4">4 &#9733;</option>
                    <option value="3">3 &#9733;</option>
                    <option value="2">2 &#9733;</option>
                    <option value="1">1 &#9733;</option>
                  </select>
                </div>
                <textarea id="reviewCommentInput" class="form-control" rows="2" placeholder="Share your experience with this piece..." required></textarea>
                <div class="modal-review-form-actions">
                  <span class="modal-review-error" id="modalReviewError" aria-live="polite"></span>
                  <button type="submit" class="btn btn--primary btn--sm">Post Review</button>
                </div>
              </form>
              <div class="modal-reviews-list" id="modalReviewsList"></div>
            </div>
            <div class="modal-actions">${modalActionsMarkup}</div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    let lastFocusedElement = null;

    function closeProductModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    if (modal) {
      const modalImg = modal.querySelector('.modal-media img');
      const modalCategory = modal.querySelector('.modal-category');
      const modalTitle = modal.querySelector('.modal-title');
      const modalPrice = modal.querySelector('.modal-price');
      const modalDesc = modal.querySelector('.modal-desc');
      const modalDimensions = modal.querySelector('[data-spec="dimensions"]');
      const modalMaterial = modal.querySelector('[data-spec="material"]');
      const modalWarranty = modal.querySelector('[data-spec="warranty"]');
      const modalEnquiryLink = modal.querySelector('.modal-enquiry-btn');
      const closeBtn = modal.querySelector('.modal-close');

      const modalActions = modal.querySelector('.modal-actions');
      let modalReviewsSection = modal.querySelector('#modalReviewsSection');
      if (modalActions && !modalReviewsSection) {
        modalReviewsSection = document.createElement('div');
        modalReviewsSection.className = 'modal-reviews';
        modalReviewsSection.id = 'modalReviewsSection';
        modalReviewsSection.innerHTML = `
          <div class="modal-reviews-header">
            <div class="modal-reviews-summary">
              <span class="modal-reviews-heading">Reviews</span>
              <span class="modal-reviews-rating" id="modalReviewRating"></span>
            </div>
            <button type="button" class="modal-write-review-btn" id="modalWriteReviewBtn">+ Write Review</button>
          </div>
          <form class="modal-review-form" id="modalReviewForm" hidden novalidate>
            <div class="modal-review-form-row">
              <input type="text" id="reviewAuthorInput" class="form-control" placeholder="Your name" required>
              <select id="reviewRatingInput" class="form-control" aria-label="Star rating">
                <option value="5">5 &#9733;</option>
                <option value="4">4 &#9733;</option>
                <option value="3">3 &#9733;</option>
                <option value="2">2 &#9733;</option>
                <option value="1">1 &#9733;</option>
              </select>
            </div>
            <textarea id="reviewCommentInput" class="form-control" rows="2" placeholder="Share your experience with this piece..." required></textarea>
            <div class="modal-review-form-actions">
              <span class="modal-review-error" id="modalReviewError" aria-live="polite"></span>
              <button type="submit" class="btn btn--primary btn--sm">Post Review</button>
            </div>
          </form>
          <div class="modal-reviews-list" id="modalReviewsList"></div>
        `;
        modalActions.parentNode.insertBefore(modalReviewsSection, modalActions);
      }

      const reviewRatingEl = modal.querySelector('#modalReviewRating');
      const reviewListEl = modal.querySelector('#modalReviewsList');
      const writeReviewBtn = modal.querySelector('#modalWriteReviewBtn');
      const reviewForm = modal.querySelector('#modalReviewForm');
      const reviewAuthorInput = modal.querySelector('#reviewAuthorInput');
      const reviewRatingInput = modal.querySelector('#reviewRatingInput');
      const reviewCommentInput = modal.querySelector('#reviewCommentInput');
      const reviewErrorEl = modal.querySelector('#modalReviewError');
      let userReviewsMap = loadUserReviews();

      const escapeHtml = (str) =>
        String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');

      const renderStars = (rating) => {
        const clamped = Math.max(1, Math.min(5, Math.round(rating)));
        return '&#9733;'.repeat(clamped) + '&#9734;'.repeat(5 - clamped);
      };

      const renderProductReviews = (product) => {
        if (!product || !reviewListEl || !reviewRatingEl) return;
        const custom = Array.isArray(userReviewsMap[product.name]) ? userReviewsMap[product.name] : [];
        const defaults = DEFAULT_REVIEWS_BY_CATEGORY[product.category] || DEFAULT_REVIEWS_BY_CATEGORY.Sofas;
        const allReviews = [...custom, ...defaults];
        const avg = allReviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / allReviews.length;

        reviewRatingEl.innerHTML = `<span class="modal-review-stars">&#9733;</span> ${avg.toFixed(1)} <span>(${allReviews.length})</span>`;
        reviewListEl.innerHTML = allReviews
          .map(
            (r) => `
            <article class="modal-review-card">
              <div class="modal-review-top">
                <strong class="modal-review-author">${escapeHtml(r.author)}</strong>
                <span class="modal-review-stars" aria-label="${Number(r.rating) || 5} out of 5 stars">${renderStars(Number(r.rating) || 5)}</span>
              </div>
              <p class="modal-review-comment">${escapeHtml(r.comment)}</p>
              <span class="modal-review-date">${escapeHtml(r.date || 'Verified Buyer')}</span>
            </article>
          `
          )
          .join('');
      };

      if (writeReviewBtn && reviewForm) {
        writeReviewBtn.addEventListener('click', () => {
          reviewForm.hidden = !reviewForm.hidden;
          if (!reviewForm.hidden && reviewAuthorInput) {
            reviewAuthorInput.focus();
          }
          if (reviewErrorEl) reviewErrorEl.textContent = '';
        });
      }

      if (reviewForm) {
        reviewForm.addEventListener('submit', (event) => {
          event.preventDefault();
          if (!activeModalProduct) return;
          const author = reviewAuthorInput ? reviewAuthorInput.value.trim() : '';
          const comment = reviewCommentInput ? reviewCommentInput.value.trim() : '';
          const rating = reviewRatingInput ? Number(reviewRatingInput.value) || 5 : 5;

          if (!author || !comment) {
            if (reviewErrorEl) reviewErrorEl.textContent = 'Please enter your name and review.';
            return;
          }

          if (reviewErrorEl) reviewErrorEl.textContent = '';
          const existing = Array.isArray(userReviewsMap[activeModalProduct.name])
            ? userReviewsMap[activeModalProduct.name]
            : [];
          userReviewsMap[activeModalProduct.name] = [
            { author, rating, comment, date: 'Just now' },
            ...existing
          ];
          saveUserReviews(userReviewsMap);
          renderProductReviews(activeModalProduct);
          reviewForm.reset();
          reviewForm.hidden = true;
          showToast('Review added — thank you!');
        });
      }

      const modalBuyNowBtn = modal.querySelector('.modal-buy-now-btn');
      const modalAddCartBtn = modal.querySelector('.modal-add-cart-btn');
      const modalViewProductBtn = modal.querySelector('.modal-view-product-btn');

      if (modalBuyNowBtn) {
        modalBuyNowBtn.addEventListener('click', () => {
          if (activeModalProduct) openBuyModal('buy-now', activeModalProduct);
        });
      }

      if (modalAddCartBtn) {
        modalAddCartBtn.addEventListener('click', () => {
          if (activeModalProduct) addToCart(activeModalProduct, modalAddCartBtn);
        });
      }

      const openProductModal = (trigger) => {
        const card = trigger.closest('.product-card');
        const product = getProductFromCard(card);
        if (!product) return;
        activeModalProduct = product;

        if (modalImg) {
          modalImg.src = product.image;
          modalImg.alt = product.name;
        }
        if (modalCategory) modalCategory.textContent = product.category;
        if (modalTitle) modalTitle.textContent = product.name;
        if (modalPrice) modalPrice.textContent = product.priceFormatted;
        if (modalDesc) modalDesc.textContent = product.description;
        if (modalDimensions) modalDimensions.textContent = product.dimensions;
        if (modalMaterial) modalMaterial.textContent = product.material;
        if (modalWarranty) modalWarranty.textContent = product.warranty;
        if (modalEnquiryLink) modalEnquiryLink.setAttribute('href', product.enquiryUrl);
        if (modalViewProductBtn) {
          const categoryPage = CATEGORY_PAGE_MAP[product.category] || 'services/all-products.html';
          modalViewProductBtn.setAttribute('href', categoryPage);
        }
        if (reviewForm) {
          reviewForm.reset();
          reviewForm.hidden = true;
        }
        if (reviewErrorEl) reviewErrorEl.textContent = '';
        renderProductReviews(product);

        lastFocusedElement = document.activeElement;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (closeBtn) closeBtn.focus();
      };

      document.querySelectorAll('.js-view-details').forEach((button) => {
        button.addEventListener('click', () => openProductModal(button));
      });

      if (closeBtn) closeBtn.addEventListener('click', closeProductModal);
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeProductModal();
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (buyBackdrop.classList.contains('is-open')) closeBuyModal();
        else if (cartBackdrop.classList.contains('is-open')) closeCartDrawer();
        else if (modal && modal.classList.contains('is-open')) closeProductModal();
      }
    });

    // Category Filter Pills (All Products Page)
    const filterPills = document.querySelectorAll('.filter-pill');
    if (filterPills.length > 0) {
      const cards = document.querySelectorAll('#allProductsGrid .product-card');
      filterPills.forEach((pill) => {
        pill.addEventListener('click', () => {
          const selected = pill.dataset.filter || 'all';
          filterPills.forEach((p) => {
            const active = p === pill;
            p.classList.toggle('is-active', active);
            p.setAttribute('aria-pressed', String(active));
          });
          cards.forEach((card) => {
            const matches = selected === 'all' || card.dataset.category === selected;
            card.style.display = matches ? '' : 'none';
          });
        });
      });
    }

    // Initialize cart count badge on load
    updateCartUI();
  });
})();
