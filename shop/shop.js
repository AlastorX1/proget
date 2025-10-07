// shop.js - homepage cart logic
const cart = JSON.parse(localStorage.getItem('shop_cart') || '[]');
const productsEl = document.getElementById('products');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartLink = document.getElementById('cart-link');
const closeCart = document.getElementById('close-cart');

function saveCart(){ localStorage.setItem('shop_cart', JSON.stringify(cart)); updateCartUI(); }
function addToCart(productId){ const p = PRODUCTS.find(x=>x.id===productId); if(!p)return; const existing = cart.find(i=>i.id===productId); if(existing) existing.qty++; else cart.push({id:productId,qty:1, vendorId: p.vendorId}); saveCart(); }
function updateCartUI(){ cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0); cartTotalEl.textContent = cart.reduce((s,i)=>{
  const p = PRODUCTS.find(x=>x.id===i.id); return s + (p.price * i.qty);
},0).toFixed(2);
 renderCartItems(); }

function renderProducts(list){ productsEl.innerHTML = '';
 list.forEach(p=>{
   const card = document.createElement('article'); card.className='card';
   card.innerHTML = `
     <img src="${p.img}" alt="${p.name}">
     <h4>${p.name}</h4>
     <div class="muted">€${p.price.toFixed(2)}</div>
     <p>${p.description}</p>
     <div style="margin-top:8px">
       <a class="btn" href="product.html?id=${p.id}">Voir</a>
       <button class="btn" onclick="addToCart('${p.id}')">Ajouter</button>
     </div>
   `;
   productsEl.appendChild(card);
 }); }

function renderCartItems(){ cartItemsEl.innerHTML = '';
 cart.forEach(i=>{
   const p = PRODUCTS.find(x=>x.id===i.id);
   const div = document.createElement('div'); div.className='cart-item';
   div.innerHTML = `<div>${p.name} × ${i.qty}</div><div>€${(p.price*i.qty).toFixed(2)}</div>`;
   cartItemsEl.appendChild(div);
 }); if(cart.length===0) cartItemsEl.innerHTML = '<div>Panier vide</div>';
}

cartLink.addEventListener('click', e=>{ e.preventDefault(); cartModal.classList.remove('hidden'); }); closeCart.addEventListener('click', ()=> cartModal.classList.add('hidden'));

// search for vendor or featured
renderProducts(PRODUCTS.slice(0,4)); updateCartUI();

// expose for product page
window._shop = { addToCart, cart, saveCart, updateCartUI };
