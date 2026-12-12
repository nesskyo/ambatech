"use strict";

document.addEventListener("DOMContentLoaded", () => {
  if (!Array.isArray(window.products)) {
    console.error("Product data is unavailable.");
    const catalogGrid = document.querySelector("#catalog-grid");
    const catalogCount = document.querySelector("#catalog-count");
    if (catalogGrid) {
      catalogGrid.innerHTML = '<p class="catalog-error">Catalog data could not be loaded. Refresh to try again.</p>';
    }
    if (catalogCount) {
      catalogCount.textContent = "Catalog unavailable";
    }
    return;
  }

  document.querySelectorAll(".ransom").forEach((title) => {
    const label = title.textContent.trim();
    title.setAttribute("aria-label", label);
    title.innerHTML = [...label].map((character, index) => {
      if (character === " ") {
        return '<span aria-hidden="true">&nbsp;</span>';
      }
      const tilt = (((index * 7) % 11) - 5).toFixed(1);
      const variant = index % 3 === 0 ? "dark" : "light";
      return `<span class="${variant}" style="--r:${tilt}deg" aria-hidden="true">${character}</span>`;
    }).join("");
  });

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) {
        closeMenu();
      }
    });
  }

  const state = {
    search: "",
    brand: "all",
    category: "all",
    ram: "all",
    maxPrice: 25000000,
    sort: "default",
    cart: []
  };

  const formatRupiah = (value) => new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

  const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
    : null;

  document.querySelectorAll("main section > .container").forEach((element) => {
    element.classList.add("reveal");
    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add("is-visible");
    }
  });

  const catalogGrid = document.querySelector("#catalog-grid");
  const catalogCount = document.querySelector("#catalog-count");
  const searchInput = document.querySelector("#catalog-search");
  const brandSelect = document.querySelector("#catalog-brand");
  const categorySelect = document.querySelector("#catalog-category");
  const ramSelect = document.querySelector("#catalog-ram");
  const priceInput = document.querySelector("#catalog-price");
  const priceOutput = document.querySelector("#catalog-price-output");
  const sortSelect = document.querySelector("#catalog-sort");
  const resetButton = document.querySelector("#catalog-reset");

  const uniqueBrands = [...new Set(window.products.map((product) => product.brand))]
    .sort((a, b) => a.localeCompare(b));

  const featuredProduct = window.products[0];
  if (featuredProduct) {
    const featuredImage = document.querySelector("#featured-image");
    const featuredBrand = document.querySelector("#featured-brand");
    const featuredCpu = document.querySelector("#featured-cpu");
    const featuredRam = document.querySelector("#featured-ram");
    const featuredStorage = document.querySelector("#featured-storage");
    const featuredPrice = document.querySelector("#featured-price");
    if (featuredImage) {
      featuredImage.src = featuredProduct.image;
      featuredImage.alt = `${featuredProduct.name} featured laptop placeholder`;
    }
    if (featuredBrand) featuredBrand.textContent = featuredProduct.brand;
    if (featuredCpu) featuredCpu.textContent = featuredProduct.cpu;
    if (featuredRam) featuredRam.textContent = `${featuredProduct.ram} GB`;
    if (featuredStorage) featuredStorage.textContent = featuredProduct.storage;
    if (featuredPrice) featuredPrice.textContent = formatRupiah(featuredProduct.price);
  }

  if (brandSelect) {
    uniqueBrands.forEach((brand) => {
      const option = document.createElement("option");
      option.value = brand;
      option.textContent = brand;
      brandSelect.append(option);
    });
  }

  const getFilteredProducts = () => {
    const query = state.search.trim().toLocaleLowerCase();
    const filtered = window.products.filter((product) => {
      const matchesSearch = !query
        || product.name.toLocaleLowerCase().includes(query)
        || product.brand.toLocaleLowerCase().includes(query);
      const matchesBrand = state.brand === "all" || product.brand === state.brand;
      const matchesCategory = state.category === "all" || product.category === state.category;
      const matchesRam = state.ram === "all" || String(product.ram) === state.ram;
      const matchesPrice = product.price <= state.maxPrice;
      return matchesSearch && matchesBrand && matchesCategory && matchesRam && matchesPrice;
    });

    if (state.sort === "price-low") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (state.sort === "price-high") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (state.sort === "name") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  };

  const renderProducts = (products) => {
    if (!catalogGrid) {
      return;
    }

    if (products.length === 0) {
      catalogGrid.innerHTML = '<p class="catalog-empty">No treasure found. Try a wider filter.</p>';
      return;
    }

    catalogGrid.innerHTML = products.map((product) => `
      <article class="product-card reveal">
        <img class="product-card-image" src="${product.image}" width="800" height="500" loading="lazy" alt="${product.name} laptop placeholder">
        <div class="product-card-content">
          <span class="product-card-category">${product.category}</span>
          <h3>${product.name}</h3>
          <p class="product-card-brand">${product.brand}</p>
          <p class="product-card-price">${formatRupiah(product.price)}</p>
          <dl class="product-specs">
            <div><dt>CPU</dt><dd>${product.cpu}</dd></div>
            <div><dt>RAM</dt><dd>${product.ram} GB</dd></div>
            <div><dt>Storage</dt><dd>${product.storage}</dd></div>
          </dl>
          <div class="product-card-actions">
            <button class="card-action secondary" type="button" data-details="${product.id}">Details</button>
            <button class="card-action" type="button" data-add="${product.id}">Add to Heist</button>
          </div>
        </div>
      </article>
    `).join("");
  };

  const updateCatalog = () => {
    const products = getFilteredProducts();
    renderProducts(products);
    document.querySelectorAll(".product-card.reveal").forEach((card) => {
      if (revealObserver) {
        revealObserver.observe(card);
      } else {
        card.classList.add("is-visible");
      }
    });
    if (catalogCount) {
      catalogCount.textContent = `${products.length} ${products.length === 1 ? "laptop" : "laptops"} found`;
    }
  };

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      updateCatalog();
    });
  }

  if (brandSelect) {
    brandSelect.addEventListener("change", () => {
      state.brand = brandSelect.value;
      updateCatalog();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      state.category = categorySelect.value;
      updateCatalog();
    });
  }

  if (ramSelect) {
    ramSelect.addEventListener("change", () => {
      state.ram = ramSelect.value;
      updateCatalog();
    });
  }

  if (priceInput && priceOutput) {
    priceInput.addEventListener("input", () => {
      state.maxPrice = Number(priceInput.value);
      priceOutput.textContent = formatRupiah(state.maxPrice);
      updateCatalog();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      updateCatalog();
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      state.search = "";
      state.brand = "all";
      state.category = "all";
      state.ram = "all";
      state.maxPrice = 25000000;
      state.sort = "default";
      if (searchInput) searchInput.value = "";
      if (brandSelect) brandSelect.value = "all";
      if (categorySelect) categorySelect.value = "all";
      if (ramSelect) ramSelect.value = "all";
      if (priceInput) priceInput.value = "25000000";
      if (priceOutput) priceOutput.textContent = formatRupiah(state.maxPrice);
      if (sortSelect) sortSelect.value = "default";
      updateCatalog();
      if (searchInput) searchInput.focus();
    });
  }

  const filterToggle = document.querySelector(".filter-toggle");
  const catalogFilters = document.querySelector("#catalog-filters");

  if (filterToggle && catalogFilters) {
    filterToggle.addEventListener("click", () => {
      const isOpen = catalogFilters.classList.toggle("is-open");
      filterToggle.setAttribute("aria-expanded", String(isOpen));
      filterToggle.textContent = isOpen ? "Hide filters" : "Filters";
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && catalogFilters.classList.contains("is-open")) {
        catalogFilters.classList.remove("is-open");
        filterToggle.setAttribute("aria-expanded", "false");
        filterToggle.textContent = "Filters";
        filterToggle.focus();
      }
    });
  }

  const cartPanel = document.querySelector("#cart-panel");
  const cartBackdrop = document.querySelector("#cart-backdrop");
  const cartTrigger = document.querySelector(".cart-trigger");
  const cartCount = document.querySelector(".cart-count");
  const productModal = document.querySelector("#product-modal");

  const addToCart = (id) => {
    const existingItem = state.cart.find((item) => item.id === id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      state.cart.push({ id, quantity: 1 });
    }
    renderCart();
  };

  const removeFromCart = (id) => {
    state.cart = state.cart.filter((item) => item.id !== id);
    renderCart();
  };

  const changeQty = (id, delta) => {
    const item = state.cart.find((cartItem) => cartItem.id === id);
    if (!item) {
      return;
    }
    item.quantity = Math.max(1, item.quantity + delta);
    renderCart();
  };

  const getCartDetails = () => state.cart
    .map((item) => {
      const product = window.products.find((candidate) => candidate.id === item.id);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  const renderCart = () => {
    if (!cartPanel) {
      return;
    }

    const cartItems = getCartDetails();
    const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    if (cartCount) {
      cartCount.textContent = String(totalQuantity);
      cartCount.setAttribute("aria-label", `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`);
    }

    const itemsMarkup = cartItems.length
      ? cartItems.map((item) => `
        <article class="cart-item" data-cart-id="${item.id}">
          <img class="cart-item-image" src="${item.image}" width="800" height="500" alt="${item.name} laptop placeholder">
          <div>
            <h3>${item.name}</h3>
            <p class="cart-item-price">${formatRupiah(item.price * item.quantity)}</p>
            <div class="cart-item-controls" aria-label="Quantity for ${item.name}">
              <button class="quantity-button" type="button" data-qty="-1" data-id="${item.id}" aria-label="Decrease ${item.name} quantity">-</button>
              <span class="cart-quantity" aria-label="Quantity ${item.quantity}">${item.quantity}</span>
              <button class="quantity-button" type="button" data-qty="1" data-id="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
              <button class="remove-button" type="button" data-remove="${item.id}">Remove</button>
            </div>
          </div>
        </article>
      `).join("")
      : '<p class="cart-empty">Your bag is empty.</p>';

    cartPanel.innerHTML = `
      <div class="cart-header">
        <h2 id="cart-title">Heist Bag</h2>
        <button class="panel-close" type="button" aria-label="Close heist bag">X</button>
      </div>
      <div class="cart-body">
        ${itemsMarkup}
        ${cartItems.length ? `
          <div class="cart-total"><span>Total</span><strong>${formatRupiah(totalPrice)}</strong></div>
          <button class="clear-cart" type="button">Clear Bag</button>
        ` : ""}
      </div>
    `;
  };

  const openCart = () => {
    if (!cartPanel || !cartBackdrop) {
      return;
    }
    renderCart();
    cartPanel.hidden = false;
    cartBackdrop.hidden = false;
    cartPanel.setAttribute("aria-hidden", "false");
    if (cartTrigger) cartTrigger.setAttribute("aria-expanded", "true");
    document.body.classList.add("panel-open");
    const closeButton = cartPanel.querySelector(".panel-close");
    if (closeButton) closeButton.focus();
  };

  const closeCart = () => {
    if (!cartPanel || !cartBackdrop) {
      return;
    }
    cartPanel.hidden = true;
    cartBackdrop.hidden = true;
    cartPanel.setAttribute("aria-hidden", "true");
    if (cartTrigger) {
      cartTrigger.setAttribute("aria-expanded", "false");
      cartTrigger.focus();
    }
    document.body.classList.remove("panel-open");
  };

  const openProductModal = (id) => {
    const product = window.products.find((candidate) => candidate.id === id);
    if (!product || !productModal) {
      return;
    }

    productModal.innerHTML = `
      <div class="modal-header">
        <h2 id="product-modal-title">${product.name}</h2>
        <button class="modal-close" type="button" aria-label="Close laptop details">X</button>
      </div>
      <div class="modal-layout">
        <img class="modal-image" src="${product.image}" width="800" height="500" alt="${product.name} laptop placeholder">
        <div class="modal-details">
          <h3>${product.brand}</h3>
          <p class="modal-price">${formatRupiah(product.price)}</p>
          <dl class="product-specs">
            <div><dt>CPU</dt><dd>${product.cpu}</dd></div>
            <div><dt>RAM</dt><dd>${product.ram} GB</dd></div>
            <div><dt>Storage</dt><dd>${product.storage}</dd></div>
            <div><dt>Screen</dt><dd>${product.screen}</dd></div>
          </dl>
          <p>${product.description}</p>
          <div class="modal-actions">
            <button class="modal-action" type="button" data-modal-add="${product.id}">Add to Heist</button>
          </div>
        </div>
      </div>
    `;
    productModal.showModal();
  };

  if (catalogGrid) {
    catalogGrid.addEventListener("click", (event) => {
      const detailsButton = event.target.closest("[data-details]");
      const addButton = event.target.closest("[data-add]");
      if (detailsButton) openProductModal(Number(detailsButton.dataset.details));
      if (addButton) addToCart(Number(addButton.dataset.add));
    });
  }

  if (cartTrigger) cartTrigger.addEventListener("click", openCart);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);

  if (cartPanel) {
    cartPanel.addEventListener("click", (event) => {
      if (event.target.closest(".panel-close")) {
        closeCart();
        return;
      }
      const quantityButton = event.target.closest("[data-qty]");
      const removeButton = event.target.closest("[data-remove]");
      if (quantityButton) {
        changeQty(Number(quantityButton.dataset.id), Number(quantityButton.dataset.qty));
      }
      if (removeButton) {
        removeFromCart(Number(removeButton.dataset.remove));
      }
      if (event.target.closest(".clear-cart")) {
        state.cart = [];
        renderCart();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cartPanel && !cartPanel.hidden) {
      closeCart();
    }
  });

  if (productModal) {
    productModal.addEventListener("click", (event) => {
      if (event.target.closest(".modal-close")) {
        productModal.close();
      }
      const modalAdd = event.target.closest("[data-modal-add]");
      if (modalAdd) addToCart(Number(modalAdd.dataset.modalAdd));
      if (event.target === productModal) productModal.close();
    });

    productModal.addEventListener("close", () => {
      const activeCard = document.activeElement;
      if (activeCard === document.body) {
        catalogGrid?.querySelector("[data-details]")?.focus();
      }
    });
  }

  renderCart();

  document.querySelectorAll("[data-category]").forEach((link) => {
    link.addEventListener("click", () => {
      const category = link.dataset.category;
      state.category = category;
      if (categorySelect) categorySelect.value = category;
      updateCatalog();
    });
  });

  window.setTimeout(updateCatalog, 120);
});
