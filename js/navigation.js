/**
 * FURNIVO — Navigation, Services Dropdown, Mobile App-Style Header & Footer Quick Switch
 */

(function () {
  'use strict';

  const CATALOG_ITEMS = [
    { name: 'Aurelia Linen Sectional', category: 'Sofas', price: '₹2,850', page: 'services/sofas.html', image: 'assets/images/sofas/aurelia-linen-sectional.jpg' },
    { name: 'Verona Velvet Sofa', category: 'Sofas', price: '₹2,190', page: 'services/sofas.html', image: 'assets/images/sofas/verona-velvet-sofa.jpg' },
    { name: 'Marlow Curved Loveseat', category: 'Sofas', price: '₹1,740', page: 'services/sofas.html', image: 'assets/images/sofas/marlow-curved-loveseat.jpg' },
    { name: 'Solis Walnut Platform Bed', category: 'Beds', price: '₹2,490', page: 'services/beds.html', image: 'assets/images/beds/solis-walnut-platform-bed.jpg' },
    { name: 'Celeste Bouclé Bed', category: 'Beds', price: '₹2,120', page: 'services/beds.html', image: 'assets/images/beds/celeste-boucle-bed.jpg' },
    { name: 'Kensington Walnut Suite Bed', category: 'Beds', price: '₹2,890', page: 'services/beds.html', image: 'assets/images/beds/kensington-canopy-bed.jpg' },
    { name: 'Montrose Oak Dining Table', category: 'Dining Tables', price: '₹2,790', page: 'services/dining-tables.html', image: 'assets/images/dining-tables/montrose-oak-dining-table.jpg' },
    { name: 'Palazzo Round Dining Table', category: 'Dining Tables', price: '₹3,150', page: 'services/dining-tables.html', image: 'assets/images/dining-tables/palazzo-travertine-table.jpg' },
    { name: 'Atelier Walnut Bench Table', category: 'Dining Tables', price: '₹2,450', page: 'services/dining-tables.html', image: 'assets/images/dining-tables/atelier-extendable-table.jpg' },
    { name: 'Monarch Sliding Wardrobe', category: 'Wardrobes', price: '₹3,680', page: 'services/wardrobes.html', image: 'assets/images/wardrobes/monarch-sliding-wardrobe.jpg' },
    { name: 'Elara Walk-In Closet', category: 'Wardrobes', price: '₹4,250', page: 'services/wardrobes.html', image: 'assets/images/wardrobes/elara-walkin-closet.jpg' },
    { name: 'Novara Glass-Front Wardrobe', category: 'Wardrobes', price: '₹2,890', page: 'services/wardrobes.html', image: 'assets/images/wardrobes/novara-hinged-armoire.jpg' },
    { name: 'Sovereign Executive Desk', category: 'Office Furniture', price: '₹1,980', page: 'services/office-furniture.html', image: 'assets/images/office-furniture/sovereign-executive-desk.jpg' },
    { name: 'Meridian Ergonomic Chair', category: 'Office Furniture', price: '₹1,190', page: 'services/office-furniture.html', image: 'assets/images/office-furniture/meridian-ergonomic-chair.jpg' },
    { name: 'Libretto Modular Bookcase', category: 'Office Furniture', price: '₹1,760', page: 'services/office-furniture.html', image: 'assets/images/office-furniture/libretto-modular-bookcase.jpg' },
    { name: 'Lumina Oak Media Console', category: 'TV Units', price: '₹1,640', page: 'services/tv-units.html', image: 'assets/images/tv-units/lumina-floating-tv-console.jpg' },
    { name: 'Vesper Lowboard Unit', category: 'TV Units', price: '₹1,390', page: 'services/tv-units.html', image: 'assets/images/tv-units/vesper-lowboard-unit.jpg' },
    { name: 'Linea Media Wall System', category: 'TV Units', price: '₹3,420', page: 'services/tv-units.html', image: 'assets/images/tv-units/linea-media-wall-system.jpg' }
  ];

  const SHOP_CATEGORIES = [
    { label: 'View All Products', page: 'services/all-products.html', tab: 'ALL' },
    { label: 'Sofas', page: 'services/sofas.html', tab: 'SOFAS' },
    { label: 'Beds', page: 'services/beds.html', tab: 'BEDS' },
    { label: 'Dining Tables', page: 'services/dining-tables.html', tab: 'DINING' },
    { label: 'Wardrobes', page: 'services/wardrobes.html', tab: 'WARDROBES' },
    { label: 'Office Furniture', page: 'services/office-furniture.html', tab: 'OFFICE' },
    { label: 'TV Units', page: 'services/tv-units.html', tab: 'TV UNITS' }
  ];

  const SAVED_STORAGE_KEY = 'furnivo_saved_v1';
  const USER_STORAGE_KEY = 'furnivo_user_v1';

  const loadUser = () => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === 'object' && parsed.name ? parsed : null;
    } catch {
      return null;
    }
  };

  const clearUser = () => {
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const escapeHtml = (value) =>
    String(value || '').replace(/[&<>"']/g, (ch) => {
      switch (ch) {
        case '&':
          return '&amp;';
        case '<':
          return '&lt;';
        case '>':
          return '&gt;';
        case '"':
          return '&quot;';
        case "'":
          return '&#39;';
        default:
          return ch;
      }
    });

  const loadSaved = () => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const saveSaved = (items) => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    const navbar = document.querySelector('.site-header .navbar');
    const brandLogo = document.querySelector('.brand-logo');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const dropdownItem = document.querySelector('.nav-item--dropdown');
    const dropdownToggle = document.querySelector('.services-toggle');

    // Determine relative base path from existing brand link ("index.html" vs "../index.html")
    const brandHref = brandLogo ? brandLogo.getAttribute('href') || 'index.html' : 'index.html';
    const basePath = brandHref.startsWith('../') ? '../' : '';
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    // Back to Top floating button
    let backToTopBtn = document.querySelector('.back-to-top');
    if (!backToTopBtn) {
      backToTopBtn = document.createElement('button');
      backToTopBtn.type = 'button';
      backToTopBtn.className = 'back-to-top';
      backToTopBtn.setAttribute('aria-label', 'Back to top');
      backToTopBtn.setAttribute('title', 'Back to top');
      backToTopBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      `;
      document.body.appendChild(backToTopBtn);
    }

    backToTopBtn.addEventListener('click', () => {
      const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });

    // Sticky header elevation & Back to Top visibility on scroll
    const handleScroll = () => {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', window.scrollY > 300);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Services dropdown toggle (click + keyboard accessible)
    const setDropdownOpen = (isOpen) => {
      if (!dropdownItem || !dropdownToggle) return;
      dropdownItem.classList.toggle('is-open', isOpen);
      dropdownToggle.setAttribute('aria-expanded', String(isOpen));
    };

    if (dropdownToggle && dropdownItem) {
      dropdownToggle.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const currentlyOpen = dropdownItem.classList.contains('is-open');
        setDropdownOpen(!currentlyOpen);
      });

      dropdownItem.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          setDropdownOpen(false);
          dropdownToggle.focus();
        }
      });
    }

    // Mobile drawer backdrop & close header inside #primaryNav
    const drawerBackdrop = document.createElement('div');
    drawerBackdrop.className = 'mobile-nav-backdrop';
    drawerBackdrop.setAttribute('aria-hidden', 'true');
    if (navbar && navMenu && navMenu.parentNode === navbar) {
      navbar.insertBefore(drawerBackdrop, navMenu);
    } else {
      document.body.appendChild(drawerBackdrop);
    }

    if (navMenu && !navMenu.querySelector('.mobile-drawer-head')) {
      const drawerHead = document.createElement('div');
      drawerHead.className = 'mobile-drawer-head';
      drawerHead.innerHTML = `
        <a href="${basePath}index.html" class="mobile-drawer-brand" aria-label="FURNIVO Home">
          <img src="${basePath}assets/images/logo/furnivo-logo.svg" alt="FURNIVO Logo">
        </a>
        <button type="button" class="mobile-drawer-close" aria-label="Close navigation menu">&times;</button>
      `;
      navMenu.prepend(drawerHead);
    }

    const drawerCloseBtn = navMenu ? navMenu.querySelector('.mobile-drawer-close') : null;

    // Mobile hamburger drawer toggle
    const setMobileMenuOpen = (isOpen) => {
      if (!navToggle || !navMenu) return;
      if (header) header.classList.toggle('is-drawer-open', isOpen);
      navToggle.classList.toggle('is-active', isOpen);
      navMenu.classList.toggle('is-open', isOpen);
      drawerBackdrop.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (!isOpen) {
        setDropdownOpen(false);
      }
    };

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = navMenu.classList.contains('is-open');
        setMobileMenuOpen(!isOpen);
      });

      if (drawerCloseBtn) {
        drawerCloseBtn.addEventListener('click', () => setMobileMenuOpen(false));
      }

      drawerBackdrop.addEventListener('click', () => setMobileMenuOpen(false));

      // Close mobile menu when any direct link or cart button inside nav is clicked
      navMenu.addEventListener('click', (event) => {
        const clickedItem = event.target.closest('a, .cart-trigger');
        if (!clickedItem) return;
        if (clickedItem.classList.contains('nav-link--login') && clickedItem.classList.contains('is-logged-in')) {
          return;
        }
        if (window.innerWidth <= 860) {
          setMobileMenuOpen(false);
        }
      });
    }

    // Build Mobile App-Style Navigation Structure inside .site-header
    let mobileShopWrap = null;
    let mobileShopBtn = null;
    let mobileSearchWrap = null;
    let mobileSearchResults = null;

    if (header && navbar) {
      // 1. Top-right circular icon buttons (Saved/Wishlist + Cart)
      if (!navbar.querySelector('.mobile-header-actions')) {
        const actionsWrap = document.createElement('div');
        actionsWrap.className = 'mobile-header-actions';
        actionsWrap.innerHTML = `
          <button type="button" class="mobile-icon-btn mobile-wishlist-trigger" aria-label="Saved furniture pieces" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span class="mobile-icon-badge" id="mobileSavedCount" hidden>0</span>
          </button>
          <button type="button" class="mobile-icon-btn mobile-cart-trigger" aria-label="Open shopping cart" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
              <path d="M3 6h18"></path>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span class="mobile-icon-badge" id="mobileCartCount" hidden>0</span>
          </button>
        `;
        navbar.appendChild(actionsWrap);
      }

      // 2. Second Row: Search Input Pill + "Shop" Dropdown Pill
      if (!header.querySelector('.mobile-search-row')) {
        const searchRow = document.createElement('div');
        searchRow.className = 'mobile-search-row';
        searchRow.innerHTML = `
          <div class="mobile-search-box">
            <div class="mobile-search-field">
              <svg class="mobile-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="search"
                class="mobile-search-input"
                placeholder="Explore our Furniture Collection"
                aria-label="Explore our Furniture Collection"
                autocomplete="off"
              >
              <button type="button" class="mobile-search-clear" aria-label="Clear search" hidden>&times;</button>
            </div>
            <div class="mobile-search-results" role="listbox" aria-label="Search results" hidden></div>
          </div>

          <div class="mobile-shop-dropdown-wrap">
            <button type="button" class="mobile-shop-pill" aria-expanded="false" aria-haspopup="true" aria-controls="mobileShopMenu">
              <span>Shop</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            <ul id="mobileShopMenu" class="mobile-shop-menu" role="menu">
              ${SHOP_CATEGORIES.map((cat) => {
                const file = cat.page.split('/').pop().toLowerCase();
                const activeCls = currentFile === file ? ' is-active' : '';
                return `<li role="none"><a href="${basePath}${cat.page}" class="mobile-shop-menu-link${activeCls}" role="menuitem">${cat.label}</a></li>`;
              }).join('')}
            </ul>
          </div>
        `;
        header.appendChild(searchRow);
      }

      // 3. Third Row: Horizontal Category Tabs Strip
      if (!header.querySelector('.mobile-category-tabs')) {
        const tabsRow = document.createElement('nav');
        tabsRow.className = 'mobile-category-tabs';
        tabsRow.setAttribute('aria-label', 'Furniture categories');
        tabsRow.innerHTML = SHOP_CATEGORIES.map((cat) => {
          const targetFile = cat.page.split('/').pop().toLowerCase();
          const isAllActive = cat.tab === 'ALL' && (currentFile === 'index.html' || currentFile === '' || currentFile === 'all-products.html');
          const isMatch = isAllActive || currentFile === targetFile;
          return `<a href="${basePath}${cat.page}" class="mobile-tab-link${isMatch ? ' is-active' : ''}">${cat.tab}</a>`;
        }).join('');
        header.appendChild(tabsRow);

        const activeTab = tabsRow.querySelector('.mobile-tab-link.is-active');
        if (activeTab && typeof activeTab.scrollIntoView === 'function') {
          requestAnimationFrame(() => {
            activeTab.scrollIntoView({ inline: 'center', block: 'nearest' });
          });
        }
      }

      // Wire Mobile Shop Pill Dropdown
      mobileShopWrap = header.querySelector('.mobile-shop-dropdown-wrap');
      mobileShopBtn = header.querySelector('.mobile-shop-pill');
      if (mobileShopWrap && mobileShopBtn) {
        mobileShopBtn.addEventListener('click', (event) => {
          event.stopPropagation();
          const isOpen = mobileShopWrap.classList.toggle('is-open');
          mobileShopBtn.setAttribute('aria-expanded', String(isOpen));
        });
      }

      // Wire Live Mobile Search
      mobileSearchWrap = header.querySelector('.mobile-search-box');
      const searchInput = header.querySelector('.mobile-search-input');
      const searchClear = header.querySelector('.mobile-search-clear');
      mobileSearchResults = header.querySelector('.mobile-search-results');

      const renderSearchResults = (query) => {
        if (!mobileSearchResults) return;
        const trimmed = query.trim().toLowerCase();
        if (!trimmed) {
          mobileSearchResults.hidden = true;
          mobileSearchResults.innerHTML = '';
          return;
        }

        const matchedCats = SHOP_CATEGORIES.filter((c) => c.label.toLowerCase().includes(trimmed));
        const matchedProducts = CATALOG_ITEMS.filter(
          (item) =>
            item.name.toLowerCase().includes(trimmed) ||
            item.category.toLowerCase().includes(trimmed)
        ).slice(0, 6);

        if (matchedCats.length === 0 && matchedProducts.length === 0) {
          mobileSearchResults.innerHTML = `
            <div class="mobile-search-empty">
              No pieces found for &ldquo;${query.replace(/[<>&"]/g, '')}&rdquo;.
              <a href="${basePath}services/all-products.html">Browse all products &rarr;</a>
            </div>
          `;
          mobileSearchResults.hidden = false;
          return;
        }

        const catHtml = matchedCats
          .slice(0, 3)
          .map(
            (cat) => `
            <a href="${basePath}${cat.page}" class="mobile-search-item mobile-search-item--cat" role="option">
              <span class="mobile-search-cat-tag">Category</span>
              <span class="mobile-search-item-title">${cat.label}</span>
            </a>
          `
          )
          .join('');

        const prodHtml = matchedProducts
          .map(
            (item) => `
            <a href="${basePath}${item.page}" class="mobile-search-item" role="option">
              <img src="${basePath}${item.image}" alt="${item.name}" class="mobile-search-thumb">
              <div class="mobile-search-meta">
                <strong>${item.name}</strong>
                <span>${item.category} &middot; ${item.price}</span>
              </div>
            </a>
          `
          )
          .join('');

        mobileSearchResults.innerHTML = catHtml + prodHtml;
        mobileSearchResults.hidden = false;
      };

      if (searchInput && searchClear) {
        searchInput.addEventListener('input', () => {
          const val = searchInput.value;
          searchClear.hidden = val.length === 0;
          renderSearchResults(val);
        });

        searchInput.addEventListener('focus', () => {
          if (searchInput.value.trim().length > 0) {
            renderSearchResults(searchInput.value);
          }
        });

        searchClear.addEventListener('click', () => {
          searchInput.value = '';
          searchClear.hidden = true;
          renderSearchResults('');
          searchInput.focus();
        });
      }
    }

    // 4. Bottom Fixed Mobile Navigation Bar
    if (!document.querySelector('.mobile-bottom-nav')) {
      const isHome = currentFile === 'index.html' || currentFile === '';
      const isProducts = [
        'all-products.html',
        'sofas.html',
        'beds.html',
        'dining-tables.html',
        'wardrobes.html',
        'office-furniture.html',
        'tv-units.html'
      ].includes(currentFile);
      const isContact = currentFile === 'contact.html';
      const isAccount = currentFile === 'login.html';

      const bottomNav = document.createElement('nav');
      bottomNav.className = 'mobile-bottom-nav';
      bottomNav.setAttribute('aria-label', 'Mobile bottom navigation');
      bottomNav.innerHTML = `
        <a href="${basePath}services/all-products.html" class="mobile-bottom-link${isProducts ? ' is-active' : ''}">
          <span class="mobile-bottom-pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
              <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
              <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
              <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
            </svg>
          </span>
          <span class="mobile-bottom-label">Products</span>
        </a>
        <a href="${basePath}index.html" class="mobile-bottom-link${isHome ? ' is-active' : ''}">
          <span class="mobile-bottom-pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1V9.5z"></path>
            </svg>
          </span>
          <span class="mobile-bottom-label">Home</span>
        </a>
        <a href="${basePath}contact.html" class="mobile-bottom-link${isContact ? ' is-active' : ''}">
          <span class="mobile-bottom-pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </span>
          <span class="mobile-bottom-label">Contact</span>
        </a>
        <a href="${basePath}login.html" class="mobile-bottom-link${isAccount ? ' is-active' : ''}">
          <span class="mobile-bottom-pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </span>
          <span class="mobile-bottom-label">Account</span>
        </a>
      `;
      document.body.appendChild(bottomNav);
    }

    // 5. Saved / Curated Wishlist Drawer for Top-Right Heart Button
    const wishlistBtn = document.querySelector('.mobile-wishlist-trigger');
    const savedBadge = document.getElementById('mobileSavedCount');
    let savedItems = loadSaved();

    const wishlistBackdrop = document.createElement('div');
    wishlistBackdrop.className = 'mobile-wishlist-backdrop';
    wishlistBackdrop.setAttribute('aria-hidden', 'true');
    wishlistBackdrop.innerHTML = `
      <aside class="mobile-wishlist-drawer" role="dialog" aria-modal="true" aria-labelledby="wishlistTitle">
        <div class="cart-drawer-header">
          <h2 id="wishlistTitle">Curated Picks</h2>
          <button type="button" class="cart-drawer-close mobile-wishlist-close" aria-label="Close saved items">&times;</button>
        </div>
        <div class="cart-drawer-body" id="mobileWishlistBody"></div>
      </aside>
    `;
    document.body.appendChild(wishlistBackdrop);

    const wishlistBody = document.getElementById('mobileWishlistBody');
    const wishlistCloseBtn = wishlistBackdrop.querySelector('.mobile-wishlist-close');

    const renderWishlist = () => {
      if (savedBadge) {
        savedBadge.textContent = String(savedItems.length);
        savedBadge.hidden = savedItems.length === 0;
      }
      if (!wishlistBody) return;

      const listToShow = savedItems.length > 0 ? savedItems : CATALOG_ITEMS.slice(0, 4);
      const isShowingCurated = savedItems.length === 0;

      wishlistBody.innerHTML =
        (isShowingCurated
          ? '<p class="mobile-wishlist-note">Signature pieces selected from the FURNIVO gallery. Tap any piece to explore.</p>'
          : '') +
        listToShow
          .map(
            (item, idx) => `
          <div class="cart-item">
            <img src="${basePath}${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
              <div class="cart-item-title">${item.name}</div>
              <div class="cart-item-meta">${item.category} &middot; ${item.price}</div>
              <div class="cart-item-controls">
                <a href="${basePath}${item.page}" class="btn btn--outline btn--sm">View Piece</a>
                ${
                  isShowingCurated
                    ? `<button type="button" class="cart-remove-btn js-save-curated" data-name="${item.name}" style="color: var(--color-primary);">Save</button>`
                    : `<button type="button" class="cart-remove-btn js-remove-saved" data-index="${idx}">Remove</button>`
                }
              </div>
            </div>
          </div>
        `
          )
          .join('');
    };

    const setWishlistOpen = (isOpen) => {
      if (isOpen) renderWishlist();
      wishlistBackdrop.classList.toggle('is-open', isOpen);
      wishlistBackdrop.setAttribute('aria-hidden', String(!isOpen));
      if (wishlistBtn) wishlistBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    if (wishlistBtn) {
      wishlistBtn.addEventListener('click', () => setWishlistOpen(true));
    }
    if (wishlistCloseBtn) {
      wishlistCloseBtn.addEventListener('click', () => setWishlistOpen(false));
    }
    wishlistBackdrop.addEventListener('click', (event) => {
      if (event.target === wishlistBackdrop) setWishlistOpen(false);
    });
    if (wishlistBody) {
      wishlistBody.addEventListener('click', (event) => {
        const saveBtn = event.target.closest('.js-save-curated');
        const remBtn = event.target.closest('.js-remove-saved');
        if (saveBtn) {
          const item = CATALOG_ITEMS.find((p) => p.name === saveBtn.dataset.name);
          if (item && !savedItems.some((s) => s.name === item.name)) {
            savedItems.push(item);
            saveSaved(savedItems);
            renderWishlist();
          }
        } else if (remBtn) {
          const idx = Number(remBtn.dataset.index);
          if (Number.isInteger(idx)) {
            savedItems.splice(idx, 1);
            saveSaved(savedItems);
            renderWishlist();
          }
        }
      });
    }

    renderWishlist();

    // 6. Logged-in User Name on Login Button & Account Menu
    const loginNavBtn = navMenu ? navMenu.querySelector('.nav-link--login') : null;
    const mobileAccountLabel = document.querySelector('.mobile-bottom-nav a[href$="login.html"] .mobile-bottom-label');
    let userMenuEl = null;

    if (navMenu && loginNavBtn && !navMenu.querySelector('.nav-user-menu')) {
      userMenuEl = document.createElement('div');
      userMenuEl.className = 'nav-user-menu';
      userMenuEl.setAttribute('role', 'menu');
      userMenuEl.setAttribute('aria-label', 'Account menu');
      userMenuEl.hidden = true;
      navMenu.appendChild(userMenuEl);
    } else if (navMenu) {
      userMenuEl = navMenu.querySelector('.nav-user-menu');
    }

    const setUserMenuOpen = (isOpen) => {
      if (!userMenuEl || !loginNavBtn) return;
      const shouldOpen = Boolean(isOpen && loginNavBtn.classList.contains('is-logged-in'));
      userMenuEl.classList.toggle('is-open', shouldOpen);
      userMenuEl.hidden = !shouldOpen;
      loginNavBtn.setAttribute('aria-expanded', String(shouldOpen));
    };

    const renderUserAuthUI = () => {
      const currentUser = loadUser();

      if (loginNavBtn) {
        if (currentUser) {
          const safeName = escapeHtml(currentUser.name);
          const safeIdentifier = escapeHtml(currentUser.identifier || '');
          const roleLabel = currentUser.role === 'admin' ? 'Admin' : 'User';

          loginNavBtn.classList.add('is-logged-in');
          loginNavBtn.setAttribute('aria-haspopup', 'true');
          loginNavBtn.setAttribute('aria-expanded', 'false');
          loginNavBtn.setAttribute('title', `Signed in as ${currentUser.name}`);
          loginNavBtn.setAttribute('aria-label', `Signed in as ${currentUser.name}. Open account menu`);
          loginNavBtn.innerHTML = `
            <svg class="nav-user-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span class="nav-user-name">${safeName}</span>
            <svg class="dropdown-chevron nav-user-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          `;

          if (userMenuEl) {
            userMenuEl.innerHTML = `
              <div class="nav-user-menu-header">
                <strong>${safeName}</strong>
                <span>${safeIdentifier || roleLabel}${safeIdentifier ? ` &middot; ${roleLabel}` : ''}</span>
              </div>
              <a href="${basePath}login.html" class="nav-user-menu-item" role="menuitem">Switch Account</a>
              <button type="button" class="nav-user-menu-item nav-user-menu-logout" role="menuitem">Logout</button>
            `;
            const logoutBtn = userMenuEl.querySelector('.nav-user-menu-logout');
            if (logoutBtn) {
              logoutBtn.addEventListener('click', () => {
                clearUser();
                setUserMenuOpen(false);
                renderUserAuthUI();
                if (window.innerWidth <= 860) {
                  setMobileMenuOpen(false);
                }
              });
            }
          }
        } else {
          loginNavBtn.classList.remove('is-logged-in');
          loginNavBtn.removeAttribute('aria-haspopup');
          loginNavBtn.removeAttribute('aria-expanded');
          loginNavBtn.removeAttribute('title');
          loginNavBtn.removeAttribute('aria-label');
          loginNavBtn.textContent = 'Login';
          setUserMenuOpen(false);
        }
      }

      if (mobileAccountLabel) {
        if (currentUser) {
          const firstName = currentUser.name.trim().split(/\s+/)[0] || currentUser.name;
          mobileAccountLabel.textContent = firstName;
        } else {
          mobileAccountLabel.textContent = 'Account';
        }
      }
    };

    if (loginNavBtn) {
      loginNavBtn.addEventListener('click', (event) => {
        if (!loginNavBtn.classList.contains('is-logged-in')) return;
        event.preventDefault();
        event.stopPropagation();
        const isCurrentlyOpen = userMenuEl && userMenuEl.classList.contains('is-open');
        setUserMenuOpen(!isCurrentlyOpen);
      });
    }

    renderUserAuthUI();

    window.addEventListener('storage', (event) => {
      if (event.key === USER_STORAGE_KEY) {
        renderUserAuthUI();
      }
    });

    // Close dropdowns / search popovers / mobile menu when clicking outside or pressing Escape
    document.addEventListener('click', (event) => {
      if (dropdownItem && !dropdownItem.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (
        userMenuEl &&
        loginNavBtn &&
        !userMenuEl.contains(event.target) &&
        !loginNavBtn.contains(event.target)
      ) {
        setUserMenuOpen(false);
      }
      if (mobileShopWrap && mobileShopBtn && !mobileShopWrap.contains(event.target)) {
        mobileShopWrap.classList.remove('is-open');
        mobileShopBtn.setAttribute('aria-expanded', 'false');
      }
      if (mobileSearchWrap && mobileSearchResults && !mobileSearchWrap.contains(event.target)) {
        mobileSearchResults.hidden = true;
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setUserMenuOpen(false);
        setMobileMenuOpen(false);
        setWishlistOpen(false);
        if (mobileShopWrap && mobileShopBtn) {
          mobileShopWrap.classList.remove('is-open');
          mobileShopBtn.setAttribute('aria-expanded', 'false');
        }
        if (mobileSearchResults) {
          mobileSearchResults.hidden = true;
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && navMenu && navMenu.classList.contains('is-open')) {
        setMobileMenuOpen(false);
      }
    });
  });
})();
