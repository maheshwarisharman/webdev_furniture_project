function formatPrice(price) {
  return 'Rs ' + price.toFixed(2);
}

function createProductCard(product) {
  const badge = product.badge 
    ? `<span class="badge ${product.badgeType === 'sale' ? 'badge-sale' : ''}">${product.badge}</span>` 
    : '';
  
  const oldPrice = product.oldPrice 
    ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` 
    : '';

  return `
    <article class="product-card">
      ${badge}
      <button class="wish" aria-label="Add to wishlist">❤</button>
      <img src="${product.image}" alt="${product.name}" />
      <div class="card-body">
        <h3 class="title">${product.name}</h3>
        <p class="desc">${product.description}</p>
        <div class="price-row">
          <span class="price">${formatPrice(product.price)}</span>
          ${oldPrice}
        </div>
      </div>
      <a href="product.html?id=${product.id}" class="add-bar">View Details</a>
    </article>
  `;
}

async function loadProductDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id')) || 1;

  try {
    const response = await fetch('products.json');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    
    const product = data.products.find(p => p.id === productId) || data.products[0];
    
    if (product) {
      document.title = `${product.name} — Furniro`;
      document.querySelector('.breadcrumb').innerHTML = 
        `<a href="index.html">Home</a> <span>/</span> <a href="shop.html">Shop</a> <span>/</span> ${product.name}`;
      
      const mainImg = document.querySelector('.main-img img');
      mainImg.src = product.image;
      mainImg.alt = product.name;
      
      document.querySelector('.pd-title').textContent = product.name;
      document.querySelector('.price').textContent = formatPrice(product.price);
      
      const relatedProducts = data.products
        .filter(p => p.id !== product.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);
      
      const relatedContainer = document.querySelector('.product-grid');
      if (relatedContainer) {
        relatedContainer.innerHTML = relatedProducts.map(p => createProductCard(p)).join('');
      }
    }
  } catch (error) {
    console.error('Error loading product details:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadProductDetails);
