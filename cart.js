const cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
let total = 0;
cart.forEach(item => {
  const li = document.createElement('li');
  li.textContent = item.name + " - €" + item.price.toFixed(2);
  cartItems.appendChild(li);
  total += item.price;
});
cartTotal.textContent = "Gesamtsumme: €" + total.toFixed(2);
