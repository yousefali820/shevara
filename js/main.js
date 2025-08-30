// Sample product data - In a real application, this would come from a backend
const products = [
  {
    id: 1,
    name: "Smart Watch Pro",
    price: 149.99,
    originalPrice: 199.99,
    image: "images/smartwatch.jpg",
    category: "electronics",
    rating: 4.5,
    reviews: 128,
    description:
      "Latest generation smartwatch with heart rate monitoring, GPS, and 5-day battery life.",
  },
  {
    id: 2,
    name: "Wireless Earbuds Pro",
    price: 89.99,
    originalPrice: 129.99,
    image: "images/earbuds.jpg",
    category: "electronics",
    rating: 4.7,
    reviews: 256,
    description:
      "Premium wireless earbuds with active noise cancellation and crystal-clear sound quality.",
  },
  {
    id: 3,
    name: "Designer T-Shirt",
    price: 29.99,
    image: "images/tshirt.jpg",
    category: "fashion",
    rating: 4.3,
    reviews: 89,
    description:
      "Comfortable cotton t-shirt with modern design, perfect for casual wear.",
  },
  {
    id: 4,
    name: "Gaming Laptop Elite",
    price: 1299.99,
    originalPrice: 1499.99,
    image: "images/laptop.jpg",
    category: "electronics",
    rating: 4.8,
    reviews: 67,
    description:
      "High-performance gaming laptop with RTX graphics and 144Hz display.",
  },
  {
    id: 5,
    name: "Premium Coffee Maker",
    price: 79.99,
    originalPrice: 99.99,
    image: "images/coffeemaker.jpg",
    category: "home",
    rating: 4.6,
    reviews: 182,
    description:
      "Programmable coffee maker with thermal carafe and auto-brewing feature.",
  },
];

// Sample deals data
const deals = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    description:
      "High-quality noise cancelling headphones with extended battery life",
    image: "images/sale1.jpg",
    price: 149.99,
    originalPrice: 299.99,
    discount: 50,
  },
  {
    id: 2,
    name: "Smart Home Security Camera",
    description: "1080p HD security camera with night vision and two-way audio",
    image: "images/sale2.jpg",
    price: 79.99,
    originalPrice: 159.99,
    discount: 50,
  },
  {
    id: 3,
    name: "Fitness Smartwatch",
    description: "Track your fitness goals with this advanced smartwatch",
    image: "images/sale3.jpg",
    price: 99.99,
    originalPrice: 199.99,
    discount: 50,
  },
];

// Function to create product cards
function createProductCard(product) {
  // Calculate discount if available
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return `
        <div class="product-card" onclick="navigateToProduct(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${
                  hasDiscount
                    ? `<span class="discount-badge">-${discountPercentage}%</span>`
                    : ""
                }
            </div>
            <h3>${product.name}</h3>
            <div class="rating">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star-half-alt"></i>
                <span>(4.5)</span>
            </div>
            <div class="price-container">
                <span class="price">$${product.price.toFixed(2)}</span>
                ${
                  hasDiscount
                    ? `<span class="original-price">$${product.originalPrice.toFixed(
                        2
                      )}</span>`
                    : ""
                }
            </div>
            <div class="quick-actions">
                <button onclick="addToCart(${
                  product.id
                }); event.stopPropagation();" class="add-to-cart"
                >
                    <i class="fas fa-shopping-cart"></i> ${window.translate(
                      "addToCart"
                    )}
                </button>
                <button onclick="navigateToProduct(${
                  product.id
                }); event.stopPropagation();"
                >
                    <i class="fas fa-eye"></i> ${window.translate(
                      "viewDetails"
                    )}
                </button>
            </div>
        </div>
    `;
}

// Function to display products
function displayProducts() {
  const productGrid = document.querySelector(".product-grid");
  if (productGrid) {
    productGrid.innerHTML = products
      .map((product) => createProductCard(product))
      .join("");
  }
}

// Function to display deals
function displayDeals() {
  const dealsGrid = document.querySelector(".deals-grid");
  if (dealsGrid) {
    dealsGrid.innerHTML = deals
      .map(
        (deal) => `
                    <div class="deal-card">
                        <div class="image-container">
                            <img src="${deal.image}" alt="${deal.name}">
                            <span class="deal-badge">-${
                              deal.discount
                            }% OFF</span>
                        </div>
                        <div class="deal-content">
                            <h3>${deal.name}</h3>
                            <p>${deal.description}</p>
                            <div class="price-info">
                                <span class="current-price">$${deal.price.toFixed(
                                  2
                                )}</span>
                                <span class="original-price">$${deal.originalPrice.toFixed(
                                  2
                                )}</span>
                            </div>
                            <div class="deal-timer">
                                <i class="fas fa-clock"></i>
                                <span>Limited Time Offer</span>
                            </div>
                            <div class="deal-actions">
                                <button class="view-details" onclick="navigateToProduct(${
                                  deal.id
                                })">
                                    <i class="fas fa-eye"></i> Details
                                </button>
                                <button class="buy-now" onclick="addToCart(${
                                  deal.id
                                })">
                                    <i class="fas fa-shopping-cart"></i> Buy Now
                                </button>
                            </div>
                        </div>
                    </div>
                `
      )
      .join("");
  }
}

// Shopping cart functionality
let cart = [];

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (product) {
    cart.push(product);
    updateCartCount();
    showNotification("Product added to cart!");
  }
}

function updateCartCount() {
  const cartLink = document.querySelector('.nav-links a[href="cart.html"]');
  if (cartLink) {
    cartLink.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart (${cart.length})`;
  }
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Search functionality
function setupSearch() {
  const searchInput = document.querySelector(".search-bar input");
  const searchButton = document.querySelector(".search-bar button");

  if (searchButton && searchInput) {
    searchButton.addEventListener("click", () => {
      performSearch(searchInput.value);
    });

    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        performSearch(searchInput.value);
      }
    });
  }
}

function performSearch(query) {
  query = query.toLowerCase();
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
  );

  const productGrid = document.querySelector(".product-grid");
  if (productGrid) {
    productGrid.innerHTML = filteredProducts
      .map((product) => createProductCard(product))
      .join("");
  }
}

// Function to navigate to product details page
function navigateToProduct(productId) {
  window.location.href = `product.html?id=${productId}`;
}

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  displayProducts();
  displayDeals();
  setupSearch();
});
