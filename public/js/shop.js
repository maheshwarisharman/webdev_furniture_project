class ShopManager {
    constructor() {
        this.grid = document.getElementById('shop-products-grid');
        this.searchInput = document.getElementById('search-input');
        this.sortSelect = document.getElementById('sort-select');
        this.filterBtn = document.getElementById('filter-btn');

        this.init();
    }

    init() {
        if (!this.grid) return;

        this.fetchProducts();

        this.searchInput.addEventListener('input', (e) => this.handleSearch(e));
        this.sortSelect.addEventListener('change', (e) => this.handleSort(e));
    }

    async fetchProducts(params = {}) {
        const url = new URL('/api/products', window.location.origin);
        Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

        try {
            this.grid.innerHTML = '<div class="loading">Loading...</div>';
            const res = await fetch(url);
            const products = await res.json();
            this.render(products);
        } catch (err) {
            console.error(err);
            this.grid.innerHTML = '<p>Error loading products.</p>';
        }
    }

    render(products) {
        if (products.length === 0) {
            this.grid.innerHTML = '<p>No products found.</p>';
            return;
        }

        // Use ProductCard from script.js
        if (typeof ProductCard !== 'undefined') {
            this.grid.innerHTML = products.map(p => new ProductCard(p).render()).join('');
        } else {
            // Fallback if ProductCard is not available
            this.grid.innerHTML = products.map(p => this.createProductCard(p)).join('');
        }
    }

    createProductCard(product) {
        // Fallback implementation
        const formatPrice = (price) => 'Rs ' + price.toFixed(2);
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
        <a href="/product/${product._id}" class="add-bar">View Details</a>
      </article>
    `;
    }

    handleSearch(e) {
        const term = e.target.value;
        // Debounce could be added here
        this.fetchProducts({ search: term, sort: this.sortSelect.value });
    }

    handleSort(e) {
        const sort = e.target.value;
        this.fetchProducts({ sort, search: this.searchInput.value });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ShopManager();
});
