// Menu data
const menu = [
  { id: 1, name: "Burger", price: 5.99, img: "https://www.thereciperebel.com/wp-content/uploads/2020/07/best-burgers-www.thereciperebel.com-1200-13-of-18.jpg" },
  { id: 2, name: "Pizza", price: 8.99, img: "https://thefoodcharlatan.com/wp-content/uploads/2020/04/Cast-Iron-Pan-Pizza-Recipe-Pizza-Hut-Copycat-5-1.jpg" },
  { id: 3, name: "Pasta", price: 6.49, img: "https://tse2.mm.bing.net/th/id/OIP.cwqSlPsFEfpUh3sqE9dxqAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 4, name: "Fries", price: 2.99, img: "https://tse3.mm.bing.net/th/id/OIP.Y9Kx749i0oL3QckFNF3xBwHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 5, name: "Taco", price: 4.99, img: "https://busycooks.com/wp-content/uploads/2024/06/Ground-Beef-Tacos-1.jpg" },
];

// Show menu on index.html
const menuContainer = document.getElementById("menu");
if (menuContainer) {
  menu.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("menu-item");
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>$${item.price.toFixed(2)}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;
    menuContainer.appendChild(div);
  });
}

// Manage cart in localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id) {
  const item = menu.find(i => i.id === id);
  const cart = getCart();
  cart.push(item);
  saveCart(cart);
  alert(`${item.name} added to cart!`);
}

function updateCartCount() {
  const count = document.getElementById("cart-count");
  if (count) count.textContent = getCart().length;
}

updateCartCount();

// Cart page
const cartDiv = document.getElementById("cart-items");
if (cartDiv) {
  const cart = getCart();
  let total = 0;
  cartDiv.innerHTML = cart.map(item => {
    total += item.price;
    return `<p>${item.name} - $${item.price.toFixed(2)}</p>`;
  }).join("");
  document.getElementById("total").textContent = total.toFixed(2);

  const form = document.getElementById("checkout-form");
  form.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;

    const order = {
      name,
      address,
      items: cart,
      total,
      date: new Date().toLocaleString()
    };

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    alert("✅ Order placed successfully!");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
  });
}

// Admin page
const ordersContainer = document.getElementById("orders");
if (ordersContainer) {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  if (orders.length === 0) {
    ordersContainer.innerHTML = "<p>No orders yet.</p>";
  } else {
    orders.forEach((o, i) => {
      const div = document.createElement("div");
      div.classList.add("order");
      div.innerHTML = `
        <h3>Order #${i + 1}</h3>
        <p><strong>Name:</strong> ${o.name}</p>
        <p><strong>Address:</strong> ${o.address}</p>
        <p><strong>Date:</strong> ${o.date}</p>
        <p><strong>Total:</strong> $${o.total.toFixed(2)}</p>
        <p><strong>Items:</strong></p>
        <ul>${o.items.map(i => `<li>${i.name}</li>`).join("")}</ul>
      `;
      ordersContainer.appendChild(div);
    });
  }
}
