const Product = require('../models/Product');

exports.getHomePage = async (req, res) => {
    try {
        // Fetch some products for the homepage (e.g., first 8)
        const products = await Product.find().limit(8);
        res.render('home', { title: 'Home', products });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.getShopPage = async (req, res) => {
    res.render('shop', { title: 'Shop' });
};

exports.getProductPage = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).render('404', { title: 'Not Found' });

        // Get related products
        const relatedProducts = await Product.find({ _id: { $ne: product._id } }).limit(4);

        res.render('product', { title: product.name, product, relatedProducts });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.getContactPage = (req, res) => {
    res.render('contact', { title: 'Contact' });
};

exports.getCartPage = (req, res) => {
    res.render('cart', { title: 'Cart' });
};
