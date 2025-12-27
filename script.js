// Sample products
const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "iPhone",
    price: 999,
    image: "https://via.placeholder.com/400x300",
    description: "Titanium. So strong. So light. So Pro.",
    specs: [
      { icon: "fa-microchip", text: "A17 Pro Chip" },
      { icon: "fa-camera", text: "48MP Main Camera" },
    ]
  },
  {
    id: 2,
    name: "Galaxy S24 Ultra",
    category: "Samsung",
    price: 1199,
    image: "https://via.placeholder.com/400x300",
    description: "Galaxy AI is here. Welcome to the era.",
    specs: [
      { icon: "fa-pen-nib", text: "Built-in S Pen" },
      { icon: "fa-battery-full", text: "5000mAh Battery" },
    ]
  },
  {
    id: 3,
    name: "Google Pixel 8 Pro",
    category: "Google Pixel",
    price: 899,
    image: "https://via.placeholder.com/400x300",
    description: "The all-pro phone engineered by Google.",
    specs: [
      { icon: "fa-brain", text: "Google Tensor G3" },
      { icon: "fa-circle-check", text: "7 Years of Updates" },
    ]
  },
];

let cart = [];
let selectedCategory = "all";
let searchTerm = "";

// Load products
function loadProducts() {
  const productContainer = document.querySelector(".grid");
  productContainer.innerHTML = "";

  const filteredProducts = products
    .filter(product => {
      if (selectedCategory !== "all") {
        return product.category === selectedCategory;
      }
      return true;
    })
    .filter(product => {
      if (searchTerm) {
        return product.name.toLowerCase().includes(searchTerm.toLowerCase());
      }
      return true;
    });

  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition group";
    card.innerHTML = `
      <div class="h-64 bg-gray-200 flex items-center justify-center relative">
        <span class="absolute top-4 left-4 bg-blue-600 text-white text-xs px-2 py-1 rounded">New</span>
        <i class="fa-solid fa-mobile-screen-button text-7xl text-gray-400 group-hover:scale-110 transition"></i>
      </div>
      <div class="p-6">
        <h4 class="text-xl font-bold text-gray-800">${product.name}</h4>
        <p class="text-sm text-gray-500 mb-4">${product.description}</p>
        <div class="flex justify-between items-center mb-4">
          <span class="text-2xl font-bold text-blue-600">$${product.price}</span>
        </div>
        <ul class="text-xs text-gray-600 space-y-1 mb-6">
          ${product.specs.map(spec => `
            <li><i class="fa-solid ${spec.icon} mr-2"></i>${spec.text}</li>
          `).join("")}
        </ul>
        <button class="w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-black transition" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
    productContainer.appendChild(card);
  });
}

// Add to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  cart.push(product);
  updateCart();
}

// Update cart count
function updateCart() {
  const cartCount = document.getElementById("cartCount");
  cartCount.textContent = cart.length;

  // Optional: Show cart items
  const cartItems = document.createElement("div");
  cartItems.innerHTML = `
    <div class="bg-white p-4 rounded-lg shadow-md">
      <h3 class="font-bold text-lg mb-2">Your Cart</h3>
      ${cart.map(item => `
        <div class="flex justify-between items-center mb-2">
          <span>${item.name} - $${item.price}</span>
          <button onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      `).join("")}
      <div class="mt-4">
        <button onclick="placeOrder()" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">Checkout</button>
      </div>
    </div>
  `;
  document.body.appendChild(cartItems);
}

// Remove from cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
}

// Place order
function placeOrder() {
  const payment = document.querySelector('input[name="payment"]:checked').value;
  alert(`Order placed! Payment method: ${payment}`);
}

// Search functionality
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchTerm = e.target.value;
  loadProducts();
});

// Filter by category
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    selectedCategory = link.textContent.trim();
    loadProducts();
  });
});

// Initialize
loadProducts();