// product.js - populate product details
const params = new URLSearchParams(location.search);
const id = params.get('id');
const productDetail = document.getElementById('product-detail');
const productTitle = document.getElementById('product-title');

if(!id){ productDetail.innerHTML = '<p>Produit non trouvé</p>'; }
else{
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p){ productDetail.innerHTML = '<p>Produit non trouvé</p>'; }
  else{
    productTitle.textContent = p.name;
    productDetail.innerHTML = `
      <div class="product-meta">
        <img src="${p.img}" alt="${p.name}">
        <div>
          <h2>${p.name}</h2>
          <div class="muted">€${p.price.toFixed(2)}</div>
          <p>${p.description}</p>
          <div style="margin-top:12px">
            <button class="btn" id="add-btn">Ajouter au panier</button>
            <a href="vendors.html?vendor=${p.vendorId}" style="margin-left:8px">Voir vendeur</a>
          </div>
        </div>
      </div>
    `;
    document.getElementById('add-btn').addEventListener('click', ()=>{ window._shop.addToCart(p.id); alert('Ajouté au panier'); window._shop.updateCartUI(); });
  }
}
