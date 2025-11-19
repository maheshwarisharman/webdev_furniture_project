document.addEventListener('DOMContentLoaded', () => {
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const qtyInput = document.getElementById('qty-input');
    const mainImg = document.getElementById('main-product-image');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const product = {
                id: addToCartBtn.dataset.id,
                name: addToCartBtn.dataset.name,
                price: parseFloat(addToCartBtn.dataset.price),
                qty: parseInt(qtyInput.value),
                image: mainImg ? mainImg.src : '' // Save image URL
            };

            addToCart(product);
        });
    }

    function addToCart(product) {
        let cart = JSON.parse(localStorage.getItem('furniro_cart')) || [];

        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.qty += product.qty;
        } else {
            cart.push(product);
        }

        localStorage.setItem('furniro_cart', JSON.stringify(cart));

        const btn = document.getElementById('add-to-cart-btn');
        const originalText = btn.innerText;
        btn.innerText = 'Added!';
        btn.style.backgroundColor = '#2ecc71';

        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
        }, 1000);
    }
});
