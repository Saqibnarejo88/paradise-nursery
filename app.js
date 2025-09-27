const products = [
  { name: "Snake Plant", price: 25, img: "https://source.unsplash.com/300x200/?snake-plant" },
  { name: "Aloe Vera", price: 15, img: "https://source.unsplash.com/300x200/?aloe-vera" },
  { name: "Peace Lily", price: 20, img: "https://source.unsplash.com/300x200/?peace-lily" },
  { name: "Spider Plant", price: 18, img: "https://source.unsplash.com/300x200/?spider-plant" },
  { name: "Succulent", price: 12, img: "https://source.unsplash.com/300x200/?succulent" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Render products
const productsDiv = document.getElementById("products");
function renderProducts() {
  productsDiv.innerHTML = "";
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart('${p.name}')">Add to Cart</button>
    `;
    productsDiv.appendChild(div);
  });
}
renderProducts();

// Add to cart
function addToCart(name) {
  const item = cart.find(i => i.name === name);
  if (item) { item.qty++; }
  else {
    const product = products.find(p => p.name === name);
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
}

// Cart UI
const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

cartBtn.addEventListener("click", () => {
  cartSidebar.classList.toggle("show");
});

document.getElementById("closeCart").addEventListener("click", () => {
  cartSidebar.classList.remove("show");
});

function updateCartUI() {
  cartItems.innerHTML = "";
  let total = 0, count = 0;
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    count += item.qty;
    cartItems.innerHTML += `
      <p>${item.name} - $${item.price} x ${item.qty}
      <button onclick="removeItem(${index})">❌</button></p>
    `;
  });
  cartTotal.textContent = `Total: $${total}`;
  cartCount.textContent = count;
}
function removeItem(i) {
  cart.splice(i,1);
  saveCart();
  updateCartUI();
}
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
updateCartUI();

// Checkout
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeModal = document.getElementById("closeModal");
checkoutBtn.addEventListener("click", () => checkoutModal.classList.remove("hidden"));
closeModal.addEventListener("click", () => checkoutModal.classList.add("hidden"));

document.getElementById("checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Order placed successfully! Thank you 🌱");
  cart = [];
  saveCart();
  updateCartUI();
  checkoutModal.classList.add("hidden");
});
