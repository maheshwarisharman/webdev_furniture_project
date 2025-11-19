class CartManager {
    constructor() {
        this.cartKey = 'furniro_cart';
        this.cartItemsBody = document.getElementById('cart-items-body');
        this.emptyCartMsg = document.getElementById('empty-cart-msg');
        this.cartSubtotal = document.getElementById('cart-subtotal');
        this.cartTotal = document.getElementById('cart-total');
        this.checkoutBtn = document.getElementById('checkout-btn');
        this.checkoutFormContainer = document.getElementById('checkout-form-container');
        this.cancelCheckoutBtn = document.getElementById('cancel-checkout');
        this.checkoutForm = document.getElementById('checkout-form');

        this.init();
    }

    init() {
        this.renderCart();

        if (this.checkoutBtn) {
            this.checkoutBtn.addEventListener('click', () => {
                const cart = this.getCart();
                if (cart.length === 0) return alert('Cart is empty');
                this.checkoutFormContainer.style.display = 'flex';
            });
        }

        if (this.cancelCheckoutBtn) {
            this.cancelCheckoutBtn.addEventListener('click', () => {
                this.checkoutFormContainer.style.display = 'none';
            });
        }

        if (this.checkoutForm) {
            this.checkoutForm.addEventListener('submit', (e) => this.handleCheckout(e));
        }
    }

    getCart() {
        return JSON.parse(localStorage.getItem(this.cartKey)) || [];
    }

    saveCart(cart) {
        localStorage.setItem(this.cartKey, JSON.stringify(cart));
        this.renderCart();
    }

    renderCart() {
        const cart = this.getCart();

        if (!this.cartItemsBody) return;

        if (cart.length === 0) {
            this.cartItemsBody.innerHTML = '';
            this.emptyCartMsg.style.display = 'block';
            this.cartSubtotal.innerText = 'Rs 0.00';
            this.cartTotal.innerText = 'Rs 0.00';
            return;
        }

        this.emptyCartMsg.style.display = 'none';
        let total = 0;

        this.cartItemsBody.innerHTML = cart.map((item, index) => {
            const subtotal = item.price * item.qty;
            total += subtotal;

            // We need image, but localStorage might not have it if I didn't save it.
            // Assuming I updated product-interaction.js to save image too.
            // If not, I'll use a placeholder or fetch it.
            // Let's assume I'll update product-interaction.js next.
            const image = item.image || 'https://placehold.co/100';

            return `
        <tr>
          <td>
            <div class="cart-product">
              <img src="${image}" alt="${item.name}">
              <span>${item.name}</span>
            </div>
          </td>
          <td>Rs ${item.price.toFixed(2)}</td>
          <td>
            <input type="number" min="1" value="${item.qty}" data-index="${index}" class="qty-input" style="width: 50px; padding: 5px;">
          </td>
          <td>Rs ${subtotal.toFixed(2)}</td>
          <td>
            <button class="btn-delete" data-index="${index}" style="color: #B88E2F; background: none; border: none; cursor: pointer;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </td>
        </tr>
      `;
        }).join('');

        this.cartSubtotal.innerText = 'Rs ' + total.toFixed(2);
        this.cartTotal.innerText = 'Rs ' + total.toFixed(2);

        // Add listeners
        document.querySelectorAll('.qty-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const index = e.target.dataset.index;
                const newQty = parseInt(e.target.value);
                if (newQty > 0) {
                    cart[index].qty = newQty;
                    this.saveCart(cart);
                }
            });
        });

        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index; // Use currentTarget to get the button, not the svg
                cart.splice(index, 1);
                this.saveCart(cart);
            });
        });
    }

    async handleCheckout(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const customer = Object.fromEntries(formData.entries());
        const cart = this.getCart();
        const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        const orderData = {
            customer,
            items: cart.map(item => ({
                product: item.id, // Assuming id is saved
                name: item.name,
                price: item.price,
                quantity: item.qty,
                image: item.image
            })),
            totalAmount
        };

        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });

            const data = await res.json();

            if (res.ok) {
                alert('Order placed successfully! Order ID: ' + data.orderId);
                localStorage.removeItem(this.cartKey);
                window.location.href = '/';
            } else {
                alert('Error placing order: ' + data.message);
            }
        } catch (err) {
            console.error(err);
            alert('Network error. Please try again.');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new CartManager();
});
