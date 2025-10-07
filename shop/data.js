// Sample data for demo shop (multi-vendor)
const VENDORS = [
  { id: 'v1', name: "La Ferme Locale", description: 'Vente de produits fermiers.' },
  { id: 'v2', name: "Atelier d\'Art", description: 'Objets artisanaux faits main.' }
];

const PRODUCTS = [
  { id: 'p1', vendorId: 'v1', name: 'Confiture de fraise', price: 5.5, img: 'https://picsum.photos/seed/jam/600/400', description: 'Confiture maison, 250g.' },
  { id: 'p2', vendorId: 'v1', name: 'Fromage de chèvre', price: 7.25, img: 'https://picsum.photos/seed/cheese/600/400', description: 'Fromage affiné, 200g.' },
  { id: 'p3', vendorId: 'v2', name: 'Bol en céramique', price: 18.0, img: 'https://picsum.photos/seed/bowl/600/400', description: 'Bol fait main, diamètre 15cm.' },
  { id: 'p4', vendorId: 'v2', name: 'Bougie parfumée', price: 9.5, img: 'https://picsum.photos/seed/candle/600/400', description: 'Bougie soya, 120g.' }
];
