// checkout.js - creates a downloadable JSON order when user checks out
const checkoutBtn = document.getElementById('checkout');
const buyerName = document.getElementById('buyer-name');
const buyerEmail = document.getElementById('buyer-email');

if(checkoutBtn){
  checkoutBtn.addEventListener('click', async ()=>{
    const cart = JSON.parse(localStorage.getItem('shop_cart') || '[]');
    if(cart.length===0){ alert('Panier vide'); return; }
    const order = {
      id: 'order-' + Date.now(),
      buyer: { name: buyerName.value || '', email: buyerEmail.value || '' },
      items: cart,
      createdAt: new Date().toISOString()
    };

    // Try to POST to server endpoint first
    try{
      const resp = await fetch('/api/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      });
      if(resp.ok){
        const data = await resp.json();
        localStorage.removeItem('shop_cart');
        alert('Commande enregistrée sur le serveur (id: ' + (data.id||order.id) + ').');
        location.reload();
        return;
      }
      // fallthrough to download if server returns error
    }catch(e){
      // server unreachable -> fallback to download
      console.warn('Serveur indisponible, fallback au téléchargement', e);
    }

    // fallback: download JSON as before
    const blob = new Blob([JSON.stringify(order,null,2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${order.id}.json`; document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    localStorage.removeItem('shop_cart');
    alert('Commande téléchargée - transférez le fichier au vendeur pour traitement.');
    location.reload();
  });
}
