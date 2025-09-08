const products = [
  {name:"Sauerteigbrot Classic", price:5.00, img:"https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=600"},
  {name:"Walnussbrot", price:6.50, img:"https://images.unsplash.com/photo-1617196039899-ec1d5d295df1?w=600"},
  {name:"Rustikales Brot", price:7.00, img:"https://images.unsplash.com/photo-1589367920969-c083f27a5d1b?w=600"},
  {name:"Pain de Campagne", price:8.50, img:"https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=600"},
  {name:"Olivenbrot", price:6.80, img:"https://images.unsplash.com/photo-1608198093104-b50bc92e9dbb?w=600"},
  {name:"Roggenbrot", price:5.90, img:"https://images.unsplash.com/photo-1542834369-f10ebf06d3e0?w=600"},
  {name:"Kräuterbrot", price:7.50, img:"https://images.unsplash.com/photo-1617196039854-08f657671c5f?w=600"},
  {name:"Früchtebrot", price:8.00, img:"https://images.unsplash.com/photo-1585478259715-7d49f26e3e8b?w=600"},
  {name:"Sesambrot", price:6.20, img:"https://images.unsplash.com/photo-1565958011706-44f9829ba187?w=600"},
  {name:"Käsebrot", price:9.50, img:"https://images.unsplash.com/photo-1523983303491-9b6a6d7f24c1?w=600"}
];
const shopContainer = document.getElementById('shop');
products.forEach((p, index) => {
  const div = document.createElement('div');
  div.className = 'product';
  div.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>€${p.price.toFixed(2)}</p>
    <button onclick="addToCart(${index})">In den Warenkorb</button>
  `;
  shopContainer.appendChild(div);
});
function addToCart(index) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(products[index]);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(products[index].name + " zum Warenkorb hinzugefügt!");
}
