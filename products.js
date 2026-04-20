
/* =========================
   DEFAULT PRODUCTS
========================= */
const defaultProducts = [
  {
    id: 1,
    name: "Mobile",
    price: 10000,
    image: "https://m.media-amazon.com/images/I/61amb0CfMGL._SX679_.jpg"
  },
  {
    id: 2,
    name: "Laptop",
    price: 50000,
    image: "https://m.media-amazon.com/images/I/71gD8WdSlaL._SX679_.jpg"
  },
  {
    id: 3,
    name: "HeadPhone",
    price: 15000,
    image: "https://m.media-amazon.com/images/I/71i+d59uDQL._AC_SL1500_.jpg"
  },
  {
     id: 4,
    name: "iPad",
    price: 5000,
    image: "https://tse2.mm.bing.net/th/id/OIP.M5dkH4GD6vaG2fjkX8vNVAHaE7"
  },
  {
    id: 5,
    name: "Speaker",
    price: 1000,
    image: "https://tse2.mm.bing.net/th/id/OIP.XB7Ik49u2xvOOXB86iD6RAAAAA"
  },
  {
    id: 6,
    name: "Smart Watch",
    price: 1000,
    image: "https://tse4.mm.bing.net/th/id/OIP.LgTRRDeSac_lwTE3dMOTjgHaFj"
  },
  {
    id: 7,
    name: "Camera",
    price: 50000,
    image: "https://cdn.mos.cms.futurecdn.net/zynpV8NyMVZdTsnK6t48AR.jpg"
  }
];

/* =========================
   SAFE STORAGE FUNCTIONS
========================= */
function getProducts() {
  try {
    let data = JSON.parse(localStorage.getItem("products"));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function saveProducts(data) {
  localStorage.setItem("products", JSON.stringify(data));
}

/* =========================
   INIT STORAGE (IMPORTANT)
========================= */
let products = getProducts();

if (products.length === 0) {
  products = defaultProducts;
  saveProducts(products);
}

/* =========================
   DISPLAY PRODUCTS
========================= */
function displayProducts(data) {
  let html = "";

  data.forEach(p => {
    html += `
      <div class="card">

        <img src="${p.image}" />

        <h3>${p.name}</h3>
        <p>₹${p.price}</p>

        <!-- STARS -->
        <div class="stars" id="stars-${p.id}">
          ${[1,2,3,4,5].map(n =>
            `<span onclick="rate(${p.id}, ${n})">★</span>`
          ).join("")}
        </div>

        <!-- LIKE -->
        <span onclick="toggleLike(this)" class="like">🤍</span>

        <button onclick='addToCart(${JSON.stringify(p)})'>
          Add to Cart
        </button>

      </div>
    `;
  });

  document.getElementById("products").innerHTML = html;
}

/* =========================
   INIT LOAD
========================= */
document.addEventListener("DOMContentLoaded", function () {
  displayProducts(getProducts());
  updateCartCount();
});

/* =========================
   ADD PRODUCT (ADMIN USE)
========================= */
function addProduct() {
  let name = document.getElementById("name").value;
  let price = document.getElementById("price").value;
  let image = document.getElementById("image").value;

  let products = getProducts();

  let newProduct = {
    id: Date.now(),
    name,
    price,
    image
  };

  products.push(newProduct);

  saveProducts(products);

  alert("Product Added ✅");

  if (document.getElementById("productList")) {
    renderProducts();
  }
}

/* =========================
   ADMIN RENDER (OPTIONAL)
========================= */
function renderProducts() {
  let list = document.getElementById("productList");

  let products = getProducts();

  list.innerHTML = "";

  products.forEach((p, i) => {
    list.innerHTML += `
      <div class="product">
        <b>${p.name}</b> - ₹${p.price}
        <button onclick="deleteProduct(${i})">Delete</button>
      </div>
    `;
  });
}

/* =========================
   DELETE PRODUCT
========================= */
function deleteProduct(i) {
  let products = getProducts();

  products.splice(i, 1);

  saveProducts(products);

  renderProducts();
}

/* =========================
   LIKE SYSTEM
========================= */
function toggleLike(el) {
  el.textContent = el.textContent === "🤍" ? "❤️" : "🤍";
}

/* =========================
   RATING SYSTEM
========================= */
function rate(id, rating) {
  let stars = document.querySelectorAll(`#stars-${id} span`);

  stars.forEach((star, index) => {
    star.style.color = index < rating ? "gold" : "gray";
  });
}

/* =========================
   CART SYSTEM
========================= */
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert("Added to cart ✅");
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let el = document.getElementById("cart-count");
  if (el) el.innerText = cart.length;
}

/* =========================
   WELCOME MESSAGE
========================= */
window.addEventListener("load", function () {
  let user = localStorage.getItem("loggedInUser") || "Guest";

  let el = document.getElementById("welcomeText");
  if (el) {
    el.innerText = `🔥 Hey ${user}! Welcome to SIRI Store💫 Choose your product | order now  your liked product | feel happy`;
  }
});




