document.addEventListener("DOMContentLoaded", () => {
  // Get product ID from URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  if (productId) {
    loadProductDetails(productId);
  } else {
    window.location.href = "index.html";
  }
});

function loadProductDetails(productId) {
  // In a real application, this would be an API call
  const product = getProductById(productId);

  if (!product) {
    window.location.href = "index.html";
    return;
  }

  // Update page content
  document.title = `${product.name} - Shevera`;
  document.getElementById("productName").textContent = product.name;
  document.getElementById(
    "productPrice"
  ).textContent = `$${product.price.toFixed(2)}`;
  document.getElementById("productDescription").textContent =
    product.description;

  // Set main image
  const mainImage = document.getElementById("mainImage");
  mainImage.src = product.images[0];
  mainImage.alt = product.name;

  // Load thumbnails
  const thumbnailsContainer = document.getElementById("thumbnails");
  product.images.forEach((image, index) => {
    const thumbnail = document.createElement("img");
    thumbnail.src = image;
    thumbnail.alt = `${product.name} - View ${index + 1}`;
    thumbnail.className = `thumbnail ${index === 0 ? "active" : ""}`;
    thumbnail.addEventListener("click", () =>
      updateMainImage(image, thumbnail)
    );
    thumbnailsContainer.appendChild(thumbnail);
  });

  // Load related products
  loadRelatedProducts(product.category);
}

function updateMainImage(imageSrc, thumbnailElement) {
  document.getElementById("mainImage").src = imageSrc;

  // Update active thumbnail
  document.querySelectorAll(".thumbnail").forEach((thumb) => {
    thumb.classList.remove("active");
  });
  thumbnailElement.classList.add("active");
}

function updateQuantity(change) {
  const quantityElement = document.getElementById("quantity");
  let quantity = parseInt(quantityElement.textContent);

  quantity = Math.max(1, quantity + change);
  quantityElement.textContent = quantity;
}

function addToCart() {
  const productId = new URLSearchParams(window.location.search).get("id");
  const quantity = parseInt(document.getElementById("quantity").textContent);

  // Get existing cart
  const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

  // Get product details
  const product = getProductById(productId);

  // Check if product already in cart
  const existingItem = cartItems.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cartItems.push({
      ...product,
      quantity: quantity,
    });
  }

  // Save updated cart
  localStorage.setItem("cartItems", JSON.stringify(cartItems));

  // Show confirmation
  showNotification("Product added to cart!");
}

function buyNow() {
  addToCart();
  window.location.href = "cart.html";
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;
  notification.style.position = "fixed";
  notification.style.top = "20px";
  notification.style.right = "20px";
  notification.style.backgroundColor = getComputedStyle(
    document.documentElement
  ).getPropertyValue("--primary-color");
  notification.style.color = "white";
  notification.style.padding = "1rem";
  notification.style.borderRadius = "4px";
  notification.style.zIndex = "1000";

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Mock function to get product details - Replace with actual API call
function getProductById(id) {
  // Sample product data
  return {
    id: parseInt(id),
    name: "Sample Product",
    price: 99.99,
    description:
      "This is a sample product description. In a real application, this would be fetched from a database.",
    images: [
      "images/product1.jpg",
      "images/product2.jpg",
      "images/product3.jpg",
    ],
    category: "electronics",
  };
}

// Mock function to load related products - Replace with actual API call
function loadRelatedProducts(category) {
  const relatedProducts = [
    {
      id: 1,
      name: "Related Product 1",
      price: 79.99,
      image: "images/related1.jpg",
    },
    {
      id: 2,
      name: "Related Product 2",
      price: 89.99,
      image: "images/related2.jpg",
    },
    // Add more related products
  ];

  const productGrid = document.querySelector(".product-grid");
  productGrid.innerHTML = relatedProducts
    .map(
      (product) => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <button onclick="window.location.href='product.html?id=${
              product.id
            }'">
                ${window.translate("viewDetails")}
            </button>
        </div>
    `
    )
    .join("");
}
