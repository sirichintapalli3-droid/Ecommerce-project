let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* GROUP ITEMS (QTY SYSTEM) */
function getGroupedCart() {
  let map = {};

  cart.forEach(item => {
    if (!map[item.id]) {
      map[item.id] = { ...item, qty: 1 };
    } else {
      map[item.id].qty++;
    }
  });

  return Object.values(map);
}

/* RENDER */
function renderCart() {
  let data = getGroupedCart();

  let html = "";
  let total = 0;

  data.forEach(item => {
    total += item.price * item.qty;

    html += `
      <div class="cart-item">

        <img src="${item.image}" width="80"/>

        <div>
          <h3>${item.name}</h3>
          <p>₹${item.price}</p>

          <div class="qty">
            <button onclick="decrease(${item.id})">-</button>
            <span>${item.qty}</span>
            <button onclick="increase(${item.id})">+</button>
          </div>
        </div>

      </div>
    `;
  });

  document.getElementById("cart").innerHTML = html;
  document.getElementById("total").innerText = "Total: ₹" + total;
}

/* INCREASE */
function increase(id) {
  let item = cart.find(p => p.id == id);
  cart.push(item);

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

/* DECREASE */
function decrease(id) {
  let index = cart.findIndex(p => p.id == id);

  if (index !== -1) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cart-count").innerText = cart.length;
}

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount(); // 🔥 update badge

  alert("Added to cart ✅");

}
window.onload = function () {
  updateCartCount();
};

/* INIT */
renderCart();