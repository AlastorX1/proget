const vendorsEl = document.getElementById('vendors');
const cartCount2 = document.getElementById('cart-count-2');
const cartLink2 = document.getElementById('cart-link-2');
const cart = JSON.parse(localStorage.getItem('shop_cart') || '[]');

function updateCartCount(){ cartCount2.textContent = cart.reduce((s,i)=>s+i.qty,0); }

function renderVendors(){ vendorsEl.innerHTML = '';
 VENDORS.forEach(v=>{
   const div = document.createElement('div'); div.className='card';
   div.innerHTML = `<h4>${v.name}</h4><p>${v.description}</p><a class="btn" href="index.html?vendor=${v.id}">Voir produits</a>`;
   vendorsEl.appendChild(div);
 }); }

renderVendors(); updateCartCount();

// open cart link placeholder
cartLink2.addEventListener && cartLink2.addEventListener('click', e=> { e.preventDefault(); alert('Ouvrir panier en haut à droite (page principale)'); });
