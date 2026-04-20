let products = [];

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* PRODUCTS */
function addProduct() {
  let name = document.getElementById("name").value;
  let price = document.getElementById("price").value;
  let image = document.getElementById("image").value;

  let products = JSON.parse(localStorage.getItem("products")) || [];

  products.push({
    id: Date.now(),
    name,
    price,
    image
  });

  localStorage.setItem("products", JSON.stringify(products));

  renderProducts();
}


function renderProducts() {
  let list = document.getElementById("productList");

  let products = JSON.parse(localStorage.getItem("products")) || [];

  list.innerHTML = "";
  document.getElementById("count").innerText = products.length;

  products.forEach((p, i) => {
    list.innerHTML += `
      <div class="product">
        <div>
          <b>${p.name}</b> - ₹${p.price}
        </div>
        <button onclick="deleteProduct(${i})">Delete</button>
      </div>
    `;
  });
}
 function deleteProduct(i) {
  let products = JSON.parse(localStorage.getItem("products")) || [];

  products.splice(i, 1);

  localStorage.setItem("products", JSON.stringify(products));

  renderProducts();
}   



/* CHAT */
function sendMsg() {
  let msg = document.getElementById("msg").value;
  document.getElementById("messages").innerHTML += `<p>${msg}</p>`;
  document.getElementById("msg").value = "";
}

/* CHARTS */
window.onload = function () {

  new Chart(document.getElementById("salesChart"), {
    type: "line",
    data: {
      labels: ["Jan","Feb","Mar","Apr","May"],
      datasets: [{
        label: "Sales",
        data: [10,20,15,30,25]
      }]
    }
  });

  new Chart(document.getElementById("productChart"), {
    type: "bar",
    data: {
      labels: ["Tshirts","Mobiles","Laptops","Shoes"],
      datasets: [{
        label: "Products",
        data: [5,8,3]
      }]
    }
  });

};
