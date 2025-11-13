class ProductUI {
  static formatPrice(price) {
    return 'Rs ' + price.toFixed(2);
  }

  static createProductCard(product) {
    const badge = product.badge 
      ? `<span class="badge ${product.badgeType === 'sale' ? 'badge-sale' : ''}">${product.badge}</span>` 
      : '';
    
    const oldPrice = product.oldPrice 
      ? `<span class="old-price">${this.formatPrice(product.oldPrice)}</span>` 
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
            <span class="price">${this.formatPrice(product.price)}</span>
            ${oldPrice}
          </div>
        </div>
        <a href="product.html" class="add-bar">Add to cart</a>
      </article>
    `;
  }
}

class ProductManager {
  constructor() {
    this.productGrid = document.querySelector('.product-grid');
    this.init();
  }

  async fetchProducts() {
    try {
      const response = await fetch('products.json');
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      throw new Error(`Failed to fetch products: ${error.message}`);
    }
  }

  renderProducts(products) {
    if (!this.productGrid) return;
    
    this.productGrid.innerHTML = products.map(product => 
      ProductUI.createProductCard(product)
    ).join('');
  }

  async init() {
    if (!this.productGrid) return;
    
    try {
      const data = await this.fetchProducts();
      this.renderProducts(data.products);
    } catch (error) {
      console.error('Error:', error);
      this.productGrid.innerHTML = '<p>Error loading products. Please try again later.</p>';
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new ProductManager();
});
