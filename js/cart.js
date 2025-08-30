function loadCart() {
  // Load cart from localStorage
  const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  return cartItems;
}

function saveCart(cartItems) {
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
}

function updateCartDisplay() {
  const cartItems = loadCart();
  const cartContainer = document.querySelector(".cart-items");

  if (cartItems.length === 0) {
    cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>${window.translate("emptyCartTitle")}</h3>
                <p>${window.translate("emptyCartText")}</p>
            </div>
        `;
    updateSummary(0, 0);
    return;
  }

  let cartHTML = "";
  let subtotal = 0;

  cartItems.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    cartHTML += `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p class="item-price">$${item.price.toFixed(2)}</p>
                </div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeItem(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
  });

  cartContainer.innerHTML = cartHTML;

  // Calculate shipping (free shipping over $50)
  const shipping = subtotal >= 50 ? 0 : 10;
  updateSummary(subtotal, shipping);
}

function updateSummary(subtotal, shipping) {
  document.querySelector(".subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.querySelector(".shipping").textContent = `$${shipping.toFixed(2)}`;
  document.querySelector(".total-amount").textContent = `$${(
    subtotal + shipping
  ).toFixed(2)}`;
}

function updateQuantity(itemId, change) {
  const cartItems = loadCart();
  const itemIndex = cartItems.findIndex((item) => item.id === itemId);

  if (itemIndex !== -1) {
    cartItems[itemIndex].quantity += change;

    if (cartItems[itemIndex].quantity < 1) {
      cartItems.splice(itemIndex, 1);
    }

    saveCart(cartItems);
    updateCartDisplay();
  }
}

function removeItem(itemId) {
  const cartItems = loadCart();
  const itemIndex = cartItems.findIndex((item) => item.id === itemId);

  if (itemIndex !== -1) {
    cartItems.splice(itemIndex, 1);
    saveCart(cartItems);
    updateCartDisplay();
  }
}

// Handle checkout button
document.querySelector(".checkout-button").addEventListener("click", () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (!isLoggedIn) {
    window.location.href = "login.html?redirect=checkout";
    return;
  }

  // Implement checkout logic here
  alert("Checkout functionality would be implemented here!");
});
