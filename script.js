let count = 0;
let total = 0;

function addToCart(name, price) {
  count += 1;
  total += price;
  document.getElementById("cart-info").textContent =
    `Cart: ${count} items ($${total}) — Last: ${name}`;
}

function orderWhatsApp() {
  const phone = "201000000000";
  const text = encodeURIComponent(`Order: ${count} items, Total: $${total}`);
  window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
}
function clearCart() {
  count = 0;
  total = 0;
  document.getElementById("cart-info").textContent = "Cart: 0 items ($0)";
}

