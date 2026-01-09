// Mobile Navigation Toggle
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll(".nav-link").forEach((n) =>
      n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      })
    );
  }

  // Update cart count on all pages
  updateCartCount();

  // Initialize product quantity controls
  initQuantityControls();

  // Initialize add to cart buttons
  initAddToCartButtons();

  // Initialize cart functionality if on cart page
  if (window.location.pathname.includes("cart.html")) {
    loadCart();
    initCheckoutForm();
  }

  // Initialize history page if on history page
  if (window.location.pathname.includes("history.html")) {
    // History functionality is included inline in history.html
  }
});

// Update cart count in navigation
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartCountElements = document.querySelectorAll(".cart-count");
  cartCountElements.forEach((element) => {
    element.textContent = cartCount;
  });
}

// Product quantity controls
function initQuantityControls() {
  // Plus buttons
  document.querySelectorAll(".qty-plus").forEach((button) => {
    button.addEventListener("click", function () {
      const product = this.getAttribute("data-product");
      const input = document.getElementById(`${product}-qty`);
      const currentValue = parseInt(input.value);
      if (currentValue < 10) {
        input.value = currentValue + 1;
      }
    });
  });

  // Minus buttons
  document.querySelectorAll(".qty-minus").forEach((button) => {
    button.addEventListener("click", function () {
      const product = this.getAttribute("data-product");
      const input = document.getElementById(`${product}-qty`);
      const currentValue = parseInt(input.value);
      if (currentValue > 1) {
        input.value = currentValue - 1;
      }
    });
  });
}

// Add to cart functionality
function initAddToCartButtons() {
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", function () {
      const product = this.getAttribute("data-product");
      const name = this.getAttribute("data-name");
      const price = parseInt(this.getAttribute("data-price"));
      const quantityInput = document.getElementById(`${product}-qty`);
      const quantity = quantityInput ? parseInt(quantityInput.value) : 1;

      addToCart(product, name, price, quantity);

      // Show confirmation
      showNotification(`${name} berhasil ditambahkan ke keranjang!`);

      // Reset quantity to 1
      if (quantityInput) {
        quantityInput.value = 1;
      }
    });
  });
}

// Add item to cart
function addToCart(id, name, price, quantity) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if item already exists in cart
  const existingItemIndex = cart.findIndex((item) => item.id === id);

  if (existingItemIndex > -1) {
    // Update quantity if item exists
    cart[existingItemIndex].quantity += quantity;
  } else {
    // Add new item
    cart.push({
      id: id,
      name: name,
      price: price,
      quantity: quantity,
    });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update cart count
  updateCartCount();

  // Reload cart if on cart page
  if (window.location.pathname.includes("cart.html")) {
    loadCart();
  }
}

// Show notification
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;

  // Add styles for notification
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--success-color);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

  // Add keyframes for animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
  document.head.appendChild(style);

  // Append to body
  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Load cart items on cart page
function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItemsList = document.getElementById("cart-items-list");
  const cartEmpty = document.getElementById("cart-empty");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (cart.length === 0) {
    if (cartItemsList) cartItemsList.style.display = "none";
    if (cartEmpty) cartEmpty.style.display = "block";
    if (checkoutBtn) checkoutBtn.disabled = true;
    updateCartSummary(cart);
    return;
  }

  if (cartEmpty) cartEmpty.style.display = "none";
  if (cartItemsList) {
    cartItemsList.style.display = "block";
    cartItemsList.innerHTML = "";

    cart.forEach((item) => {
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.dataset.id = item.id;

      cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-image">
                        <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" alt="${
                          item.name
                        }">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p class="cart-item-price">Rp ${item.price.toLocaleString()}</p>
                    </div>
                </div>
                <div class="cart-item-controls">
                    <div class="cart-item-quantity">
                        <button class="cart-item-decrease"><i class="fas fa-minus"></i></button>
                        <input type="number" value="${
                          item.quantity
                        }" min="1" max="10">
                        <button class="cart-item-increase"><i class="fas fa-plus"></i></button>
                    </div>
                    <button class="cart-item-remove">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;

      cartItemsList.appendChild(cartItem);
    });

    // Attach event listeners to cart controls
    attachCartItemControls();
  }

  updateCartSummary(cart);
  if (checkoutBtn) checkoutBtn.disabled = false;
}

// Update cart summary
function updateCartSummary(cart) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shippingCost = cart.length > 0 ? 10000 : 0;
  const total = subtotal + shippingCost;

  const subtotalElement = document.getElementById("subtotal");
  const shippingElement = document.getElementById("shipping-cost");
  const totalElement = document.getElementById("total");

  if (subtotalElement)
    subtotalElement.textContent = `Rp ${subtotal.toLocaleString()}`;
  if (shippingElement)
    shippingElement.textContent = `Rp ${shippingCost.toLocaleString()}`;
  if (totalElement) totalElement.textContent = `Rp ${total.toLocaleString()}`;
}

// Attach event listeners to cart item controls
function attachCartItemControls() {
  // Increase quantity buttons
  document.querySelectorAll(".cart-item-increase").forEach((button) => {
    button.addEventListener("click", function () {
      const cartItem = this.closest(".cart-item");
      const input = cartItem.querySelector("input");
      const currentValue = parseInt(input.value);

      if (currentValue < 10) {
        input.value = currentValue + 1;
        updateCartItemQuantity(cartItem, currentValue + 1);
      }
    });
  });

  // Decrease quantity buttons
  document.querySelectorAll(".cart-item-decrease").forEach((button) => {
    button.addEventListener("click", function () {
      const cartItem = this.closest(".cart-item");
      const input = cartItem.querySelector("input");
      const currentValue = parseInt(input.value);

      if (currentValue > 1) {
        input.value = currentValue - 1;
        updateCartItemQuantity(cartItem, currentValue - 1);
      }
    });
  });

  // Quantity input change
  document.querySelectorAll(".cart-item input").forEach((input) => {
    input.addEventListener("change", function () {
      const cartItem = this.closest(".cart-item");
      const value = parseInt(this.value);

      if (value >= 1 && value <= 10) {
        updateCartItemQuantity(cartItem, value);
      } else {
        // Reset to valid value
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const itemId = cartItem.dataset.id;
        const item = cart.find((item) => item.id === itemId);
        this.value = item ? item.quantity : 1;
      }
    });
  });

  // Remove item buttons
  document.querySelectorAll(".cart-item-remove").forEach((button) => {
    button.addEventListener("click", function () {
      const cartItem = this.closest(".cart-item");
      removeCartItem(cartItem);
    });
  });
}

// Update cart item quantity
function updateCartItemQuantity(cartItem, newQuantity) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const itemId = cartItem.dataset.id;
  const itemIndex = cart.findIndex((item) => item.id === itemId);

  if (itemIndex > -1) {
    cart[itemIndex].quantity = newQuantity;
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    updateCartSummary(cart);
  }
}

// Remove item from cart
function removeCartItem(cartItem) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const itemId = cartItem.dataset.id;
  const updatedCart = cart.filter((item) => item.id !== itemId);

  localStorage.setItem("cart", JSON.stringify(updatedCart));
  cartItem.remove();
  updateCartCount();
  updateCartSummary(updatedCart);

  // Show empty cart message if cart is empty
  if (updatedCart.length === 0) {
    document.getElementById("cart-items-list").style.display = "none";
    document.getElementById("cart-empty").style.display = "block";
    document.getElementById("checkout-btn").disabled = true;
  }

  showNotification("Item berhasil dihapus dari keranjang");
}

// Initialize checkout form
function initCheckoutForm() {
  const checkoutBtn = document.getElementById("checkout-btn");
  const orderModal = document.getElementById("order-modal");
  const closeModal = document.querySelector(".close-modal");
  const viewHistoryBtn = document.getElementById("view-history");
  const continueShoppingBtn = document.getElementById("continue-shopping");

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      const name = document.getElementById("name").value;
      const address = document.getElementById("address").value;
      const phone = document.getElementById("phone").value;
      const paymentMethod = document.querySelector(
        'input[name="payment"]:checked'
      ).value;

      // Validate form
      if (!name || !address || !phone) {
        alert("Harap lengkapi semua data pengiriman!");
        return;
      }

      // Process checkout
      processCheckout(name, address, phone, paymentMethod);
    });
  }

  // Close modal
  if (closeModal) {
    closeModal.addEventListener("click", function () {
      orderModal.style.display = "none";
    });
  }

  // View history button
  if (viewHistoryBtn) {
    viewHistoryBtn.addEventListener("click", function () {
      window.location.href = "history.html";
    });
  }

  // Continue shopping button
  if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener("click", function () {
      window.location.href = "products.html";
    });
  }

  // Close modal when clicking outside
  window.addEventListener("click", function (event) {
    if (event.target === orderModal) {
      orderModal.style.display = "none";
    }
  });
}

// Process checkout
function processCheckout(name, address, phone, paymentMethod) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shippingCost = 10000;
  const total = subtotal + shippingCost;

  // Generate order ID
  const orderId = "ORD" + Date.now().toString().slice(-8);
  const orderDate = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // Create order object
  const order = {
    id: orderId,
    date: orderDate,
    customer: { name, address, phone },
    items: cart.map((item) => ({ ...item })),
    subtotal,
    shipping: shippingCost,
    total,
    paymentMethod,
    status: "processing", // processing, shipped, completed
  };

  // Save to order history
  let orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];
  orderHistory.push(order);
  localStorage.setItem("orderHistory", JSON.stringify(orderHistory));

  // Clear cart
  localStorage.removeItem("cart");
  updateCartCount();

  // Show order confirmation modal
  showOrderConfirmation(order);
}

// Show order confirmation modal
function showOrderConfirmation(order) {
  const orderModal = document.getElementById("order-modal");
  const orderMessage = document.getElementById("order-message");
  const orderDetails = document.getElementById("order-details");

  if (orderModal) {
    // Set order message based on payment method
    let message = "Pesanan Anda telah berhasil diproses. ";

    if (order.paymentMethod === "Bank") {
      message +=
        "Silakan transfer ke rekening yang tertera. Konfirmasi pembayaran akan dikirim melalui WhatsApp.";
    } else if (order.paymentMethod === "Qris") {
      message += "Silakan scan QR code yang tersedia untuk pembayaran.";
    } else if (order.paymentMethod === "COD") {
      message +=
        "Pesanan Anda akan dikirim dan pembayaran dilakukan saat barang diterima.";
    }

    orderMessage.textContent = message;

    // Set order details
    orderDetails.innerHTML = `
            <h4>Detail Pesanan</h4>
            <p><strong>ID Pesanan:</strong> ${order.id}</p>
            <p><strong>Tanggal:</strong> ${order.date}</p>
            <p><strong>Total Pembayaran:</strong> Rp ${order.total.toLocaleString()}</p>
            <p><strong>Metode Pembayaran:</strong> ${getPaymentMethodText(
              order.paymentMethod
            )}</p>
            <p><strong>Status:</strong> Sedang Diproses</p>
        `;

    // Show modal
    orderModal.style.display = "flex";
  }
}

// Get payment method text
function getPaymentMethodText(method) {
  switch (method) {
    case "bank":
      return "Transfer Bank";
    case "qris":
      return "QRIS";
    case "cod":
      return "Cash on Delivery (COD)";
    default:
      return method;
  }
}
// History data and functions
document.addEventListener("DOMContentLoaded", function () {
  // Elements
  const historyData = JSON.parse(localStorage.getItem("orderHistory")) || [];
  const historyList = document.getElementById("history-list");
  const historyEmpty = document.getElementById("history-empty");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const deleteAllBtn = document.getElementById("delete-all-btn");
  const historyCount = document.getElementById("history-count");

  // Create notification element
  const notification = document.createElement("div");
  notification.className = "history-notification";
  notification.innerHTML = `
      <i class="fas fa-check-circle"></i>
      <span>Riwayat berhasil dihapus!</span>
    `;
  document.body.appendChild(notification);

  // Create confirmation modal
  const confirmationModal = document.createElement("div");
  confirmationModal.className = "confirmation-modal";
  confirmationModal.innerHTML = `
      <div class="confirmation-content">
        <div class="confirmation-icon">
          <i class="fas fa-exclamation-triangle"></i>
        </div>
        <h3>Hapus Semua Riwayat</h3>
        <p>Apakah Anda yakin ingin menghapus semua riwayat pembelian? Tindakan ini tidak dapat dibatalkan.</p>
        <div class="confirmation-actions">
          <button class="btn btn-cancel" id="cancel-delete">
            <i class="fas fa-times"></i> Batal
          </button>
          <button class="btn btn-danger" id="confirm-delete">
            <i class="fas fa-trash-alt"></i> Hapus Semua
          </button>
        </div>
      </div>
    `;
  document.body.appendChild(confirmationModal);

  // Update history count
  function updateHistoryCount() {
    const count = historyData.length;
    historyCount.textContent = `${count} pesanan`;

    if (count > 0) {
      deleteAllBtn.style.display = "flex";
    } else {
      deleteAllBtn.style.display = "none";
    }
  }

  // Show notification
  function showNotification(message, isError = false) {
    notification.innerHTML = `
        <i class="fas ${
          isError ? "fa-exclamation-circle" : "fa-check-circle"
        }"></i>
        <span>${message}</span>
      `;

    if (isError) {
      notification.classList.add("error");
    } else {
      notification.classList.remove("error");
    }

    notification.classList.add("show");

    setTimeout(() => {
      notification.classList.remove("show");
    }, 3000);
  }

  // Display history
  function displayHistory(filter = "all") {
    const filteredHistory =
      filter === "all"
        ? historyData
        : historyData.filter((order) => order.status === filter);

    if (filteredHistory.length === 0) {
      historyList.style.display = "none";
      historyEmpty.style.display = "block";
    } else {
      historyList.style.display = "block";
      historyEmpty.style.display = "none";

      // Sort by date (newest first)
      filteredHistory.sort((a, b) => new Date(b.date) - new Date(a.date));

      historyList.innerHTML = "";

      filteredHistory.forEach((order, index) => {
        const historyItem = document.createElement("div");
        historyItem.className = `history-item status-${order.status}`;

        let statusText = "";
        let statusClass = "";

        switch (order.status) {
          case "processing":
            statusText = "Sedang Diproses";
            statusClass = "processing";
            break;
          case "shipped":
            statusText = "Dikirim";
            statusClass = "shipped";
            break;
          case "completed":
            statusText = "Selesai";
            statusClass = "completed";
            break;
        }

        // Format date
        const orderDate = new Date(order.date);
        const formattedDate = orderDate.toLocaleDateString("id-ID", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });

        historyItem.innerHTML = `
            <button class="history-item-delete" data-index="${index}" title="Hapus pesanan ini">
              <i class="fas fa-trash"></i>
            </button>
            <div class="history-header">
              <div>
                <h3>Order #${order.id}</h3>
                <p class="history-date">${formattedDate}</p>
              </div>
              <span class="status-badge ${statusClass}">${statusText}</span>
            </div>
            <div class="history-body">
              <div class="history-products">
                ${order.items
                  .map(
                    (item) => `
                  <div class="history-product">
                    <span class="product-name">${item.name}</span>
                    <span class="product-qty">${
                      item.quantity
                    } x Rp ${item.price.toLocaleString()}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
              <div class="history-total">
                <div class="total-row">
                  <span>Total Pembayaran:</span>
                  <span class="total-amount">Rp ${order.total.toLocaleString()}</span>
                </div>
                <div class="total-row">
                  <span>Metode Pembayaran:</span>
                  <span class="payment-method">${
                    order.paymentMethod || "Transfer Bank"
                  }</span>
                </div>
              </div>
            </div>
            <div class="history-footer">
              <button class="btn btn-small" onclick="viewOrderDetail('${
                order.id
              }')">
                <i class="fas fa-eye"></i> Lihat Detail
              </button>
              <button class="btn btn-small btn-secondary" onclick="repeatOrder('${
                order.id
              }')">
                <i class="fas fa-redo"></i> Pesan Ulang
              </button>
            </div>
          `;

        historyList.appendChild(historyItem);
      });
    }

    updateHistoryCount();
  }

  // Delete single order
  function deleteOrder(index) {
    const orderId = historyData[index].id;
    historyData.splice(index, 1);
    localStorage.setItem("orderHistory", JSON.stringify(historyData));

    // Refresh display
    const currentFilter = document
      .querySelector(".filter-btn.active")
      .getAttribute("data-filter");
    displayHistory(currentFilter);

    showNotification(`Order #${orderId} berhasil dihapus`);
  }

  // Delete all orders
  function deleteAllOrders() {
    localStorage.removeItem("orderHistory");
    historyData.length = 0; // Clear array

    // Refresh display
    displayHistory();

    showNotification("Semua riwayat berhasil dihapus");
    closeConfirmationModal();
  }

  // Show confirmation modal
  function showConfirmationModal() {
    if (historyData.length === 0) {
      showNotification("Tidak ada riwayat untuk dihapus", true);
      return;
    }
    confirmationModal.classList.add("active");
  }

  // Close confirmation modal
  function closeConfirmationModal() {
    confirmationModal.classList.remove("active");
  }

  // Event Listeners

  // Delete all button
  deleteAllBtn.addEventListener("click", showConfirmationModal);

  // Cancel delete
  document
    .getElementById("cancel-delete")
    .addEventListener("click", closeConfirmationModal);

  // Confirm delete
  document
    .getElementById("confirm-delete")
    .addEventListener("click", deleteAllOrders);

  // Click outside modal to close
  confirmationModal.addEventListener("click", function (e) {
    if (e.target === confirmationModal) {
      closeConfirmationModal();
    }
  });

  // Filter buttons
  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      // Add active class to clicked button
      this.classList.add("active");

      // Display filtered history
      const filter = this.getAttribute("data-filter");
      displayHistory(filter);
    });
  });

  // Event delegation for delete buttons on history items
  historyList.addEventListener("click", function (e) {
    const deleteBtn = e.target.closest(".history-item-delete");
    if (deleteBtn) {
      const index = parseInt(deleteBtn.getAttribute("data-index"));
      if (confirm("Apakah Anda yakin ingin menghapus pesanan ini?")) {
        deleteOrder(index);
      }
      e.preventDefault();
    }
  });

  // Initial display
  displayHistory();
  updateHistoryCount();
});

// Function to view order details
function viewOrderDetail(orderId) {
  alert(`Detail order #${orderId} akan ditampilkan di sini.`);
  // In a real application, this would open a modal or redirect to a detail page
}

// Function to repeat order
function repeatOrder(orderId) {
  const historyData = JSON.parse(localStorage.getItem("orderHistory")) || [];
  const order = historyData.find((o) => o.id.toString() === orderId);

  if (order) {
    // Add items to cart
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    order.items.forEach((item) => {
      const existingItem = cart.find(
        (cartItem) => cartItem.product === item.product
      );
      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        cart.push({
          id: Date.now(),
          product: item.product,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: item.quantity,
        });
      }
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart count
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach((el) => {
      el.textContent = cartCount;
    });

    alert(`Pesanan #${orderId} telah ditambahkan ke keranjang!`);
    window.location.href = "cart.html";
  }
}
