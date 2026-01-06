// -------------------------------
// Global State
// -------------------------------
let cart = [];

// -------------------------------
// UI Functions
// -------------------------------
function showModal(title, message) {
  try {
    const modal = document.getElementById('custom-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');

    if (!modal || !modalTitle || !modalMessage) throw new Error("Modal elements missing!");

    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.classList.add('active');
  } catch (error) {
    console.error("Error showing modal:", error);
  }
}

function closeModal() {
  const modal = document.getElementById('custom-modal');
  if (modal) modal.classList.remove('active');
}

function updateCartDisplay(cartSize) {
  const cartCount = document.getElementById('cart-count');
  if (cartCount) cartCount.textContent = cartSize;
}


// Simulated API Functions

async function apiAddToCart(item) {
  // Simulate network delay
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!item) reject("Invalid item");
      else resolve({ success: true, item });
    }, 300);
  });
}

async function apiCheckout(item) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!item) reject("Checkout failed: Invalid item");
      else resolve({ success: true, order: item });
    }, 500);
  });
}


// Cart Functions with Async/Await

async function addItem(bikeId, bikeName) {
  try {
    const priceElement = document.getElementById(`price-${bikeId}`);
    if (!priceElement) throw new Error("Price element not found!");

    const newItem = {
      id: bikeId,
      name: bikeName,
      price: priceElement.textContent,
      quantity: 1
    };

    // Call simulated API
    const response = await apiAddToCart(newItem);

    if (response.success) {
      cart.push(response.item);
      updateCartDisplay(cart.length);
      showModal("Added to Cart ✅", `${bikeName} has been added to your cart.`);
    }
  } catch (error) {
    console.error("Error adding item:", error);
    showModal("Error ❌", "Failed to add item to cart.");
  }
}

async function checkout(bikeId, bikeName) {
  try {
    const priceElement = document.getElementById(`price-${bikeId}`);
    if (!priceElement) throw new Error("Price element not found!");

    const orderItem = {
      id: bikeId,
      name: bikeName,
      price: priceElement.textContent,
      quantity: 1
    };

    // Call simulated API
    const response = await apiCheckout(orderItem);

    if (response.success) {
      // Clear cart and add only purchased item
      cart = [response.order];
      updateCartDisplay(cart.length);

      showModal(
        "Order Placed 🚀",
        `Congratulations! Your purchase of ${bikeName} (${priceElement.textContent}) is complete.`
      );
    }
  } catch (error) {
    console.error("Checkout error:", error);
    showModal("Error ❌", "Checkout failed.");
  }
}

// -------------------------------
// View Cart
// -------------------------------
function viewCart() {
  const message = cart.length > 0
    ? `You have ${cart.length} item(s) in your cart:\n- ${cart.map(i => i.name).join("\n- ")}`
    : "Your cart is empty. Start shopping now!";
  showModal("Shopping Cart 🛒", message);
}

// -------------------------------
// Event Listeners
// -------------------------------
function attachEventListeners() {
  document.querySelectorAll(".add-to-cart-btn").forEach(button => {
    button.addEventListener("click", async (e) => {
      const card = e.target.closest('.bike-card');
      if (card) await addItem(card.dataset.bikeId, card.dataset.bikeName);
    });
  });

  document.querySelectorAll(".buy-now-btn").forEach(button => {
    button.addEventListener("click", async (e) => {
      const card = e.target.closest('.bike-card');
      if (card) await checkout(card.dataset.bikeId, card.dataset.bikeName);
    });
  });
}

// -------------------------------
// Initialize App
// -------------------------------
function init() {
  attachEventListeners();
  updateCartDisplay(cart.length);

  // Initialize AOS if available
  if (window.AOS) {
    AOS.init({ offset: 120, duration: 1000, easing: 'ease', once: true });
  }

  console.log("✅ RideOn Bikes Store Initialized");
}

// Expose functions globally for HTML
window.closeModal = closeModal;
window.viewCart = viewCart;

// Run init on page load
document.addEventListener('DOMContentLoaded', init);
