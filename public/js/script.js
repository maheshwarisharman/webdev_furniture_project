class ProductCard {
  constructor(product) {
    this.product = product;
  }

  formatPrice(price) {
    return 'Rs ' + price.toFixed(2);
  }

  render() {
    const badge = this.product.badge
      ? `<span class="badge ${this.product.badgeType === 'sale' ? 'badge-sale' : ''}">${this.product.badge}</span>`
      : '';

    const oldPrice = this.product.oldPrice
      ? `<span class="old-price">${this.formatPrice(this.product.oldPrice)}</span>`
      : '';

    return `
      <article class="product-card">
        ${badge}
        <button class="wish" aria-label="Add to wishlist">❤</button>
        <img src="${this.product.image}" alt="${this.product.name}" />
        <div class="card-body">
          <h3 class="title">${this.product.name}</h3>
          <p class="desc">${this.product.description}</p>
          <div class="price-row">
            <span class="price">${this.formatPrice(this.product.price)}</span>
            ${oldPrice}
          </div>
        </div>
        <a href="/product/${this.product._id}" class="add-bar">View Details</a>
      </article>
    `;
  }
}

class HomePageManager {
  constructor() {
    this.grid = document.getElementById('home-products-grid');
    if (this.grid) this.init();
  }

  async init() {
    try {
      const response = await fetch('/api/products?limit=8');
      const products = await response.json();
      this.render(products);
    } catch (error) {
      console.error('Error fetching products:', error);
      if (this.grid) this.grid.innerHTML = '<p>Error loading products.</p>';
    }
  }

  render(products) {
    if (!this.grid) return;
    this.grid.innerHTML = products.slice(0, 8).map(p => new ProductCard(p).render()).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new HomePageManager();
});
