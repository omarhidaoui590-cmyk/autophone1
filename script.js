(function() {
  // ----- BASE DE DONNÉES PRODUITS (iPhone, Oppo, Samsung, Infinix, Honor) -----
  const products = [
    // iPhone
    { id: 1, name: 'iPhone 11', category: 'iphone', price: '499 €', icon: 'fa-apple' },
    { id: 2, name: 'iPhone 12', category: 'iphone', price: '649 €', icon: 'fa-apple' },
    { id: 3, name: 'iPhone 13', category: 'iphone', price: '799 €', icon: 'fa-apple' },
    { id: 4, name: 'iPhone 14', category: 'iphone', price: '949 €', icon: 'fa-apple' },
    { id: 5, name: 'iPhone 15', category: 'iphone', price: '1099 €', icon: 'fa-apple' },
    // Oppo
    { id: 6, name: 'Oppo Find X5', category: 'oppo', price: '599 €', icon: 'fa-mobile-alt' },
    { id: 7, name: 'Oppo Reno8', category: 'oppo', price: '459 €', icon: 'fa-mobile-alt' },
    { id: 8, name: 'Oppo A78', category: 'oppo', price: '299 €', icon: 'fa-mobile-alt' },
    { id: 9, name: 'Oppo Find N2', category: 'oppo', price: '1199 €', icon: 'fa-mobile-alt' },
    // Samsung
    { id: 10, name: 'Samsung S23', category: 'samsung', price: '899 €', icon: 'fa-android' },
    { id: 11, name: 'Samsung S22', category: 'samsung', price: '749 €', icon: 'fa-android' },
    { id: 12, name: 'Samsung A54', category: 'samsung', price: '399 €', icon: 'fa-android' },
    { id: 13, name: 'Samsung Z Flip4', category: 'samsung', price: '999 €', icon: 'fa-android' },
    // Infinix
    { id: 14, name: 'Infinix Zero 20', category: 'infinix', price: '279 €', icon: 'fa-bolt' },
    { id: 15, name: 'Infinix Note 12', category: 'infinix', price: '199 €', icon: 'fa-bolt' },
    { id: 16, name: 'Infinix Hot 20', category: 'infinix', price: '159 €', icon: 'fa-bolt' },
    { id: 17, name: 'Infinix Smart 7', category: 'infinix', price: '119 €', icon: 'fa-bolt' },
    // Honor
    { id: 18, name: 'Honor Magic 5', category: 'honor', price: '729 €', icon: 'fa-crown' },
    { id: 19, name: 'Honor 90', category: 'honor', price: '499 €', icon: 'fa-crown' },
    { id: 20, name: 'Honor X8', category: 'honor', price: '259 €', icon: 'fa-crown' },
    { id: 21, name: 'Honor Pad 8', category: 'honor', price: '329 €', icon: 'fa-crown' },
  ];

  const grid = document.getElementById('productGrid');
  const categoryButtons = document.querySelectorAll('.cat-btn');

  // Fonction pour afficher les produits selon la catégorie
  function renderProducts(category) {
    let filtered = [];
    if (category === 'all') {
      filtered = products;
    } else {
      filtered = products.filter(p => p.category === category);
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="no-product"><i class="fas fa-search" style="margin-right:10px;"></i>Aucun téléphone dans cette catégorie</div>`;
      return;
    }

    let html = '';
    filtered.forEach(p => {
      // On utilise une icône différente selon la catégorie pour le rendu
      let iconClass = p.icon || 'fa-mobile-alt';
      // Petite astuce pour afficher une icône Apple pour iPhone
      if (p.category === 'iphone') iconClass = 'fab fa-apple';
      else if (p.category === 'samsung') iconClass = 'fab fa-android';
      else if (p.category === 'oppo') iconClass = 'fas fa-mobile-alt';
      else if (p.category === 'infinix') iconClass = 'fas fa-bolt';
      else if (p.category === 'honor') iconClass = 'fas fa-crown';

      html += `
        <div class="product-card" data-id="${p.id}">
          <div class="product-icon"><i class="${iconClass}"></i></div>
          <h3>${p.name}</h3>
          <div class="model">${p.category.charAt(0).toUpperCase() + p.category.slice(1)}</div>
          <div class="price">${p.price}</div>
          <button class="btn-detail" data-id="${p.id}"><i class="fas fa-shopping-cart"></i> Voir détail</button>
        </div>
      `;
    });
    grid.innerHTML = html;

    // Ajout d'un événement sur chaque bouton "Voir détail" (alerte pour l'exemple)
    document.querySelectorAll('.btn-detail').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const card = this.closest('.product-card');
        const name = card.querySelector('h3').innerText;
        const price = card.querySelector('.price').innerText;
        alert(`📱 ${name} · Prix : ${price}\nModèle disponible chez AutoPhone.`);
      });
    });
  }

  // Gestion des clics sur les boutons de catégorie
  categoryButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      // mise à jour de la classe active
      categoryButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const cat = this.dataset.cat;
      renderProducts(cat);
    });
  });

  // Rendu initial : "all"
  renderProducts('all');

  // Bonus : si on clique sur un produit "voir détail" déjà présent, on gère via délégation
  // mais on a déjà l'écoute sur les boutons après render.
})();