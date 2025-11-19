const Product = require('../models/Product');

exports.getAdminProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.render('admin/products', { title: 'Admin - Products', products, layout: 'layout' });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.getAddProduct = (req, res) => {
    res.render('admin/add-product', { title: 'Add Product', layout: 'layout' });
};

exports.getEditProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).send('Product not found');
        res.render('admin/edit-product', { title: 'Edit Product', product, layout: 'layout' });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.getAdminOrders = async (req, res) => {
    try {
        const Order = require('../models/Order');
        const orders = await Order.find().sort({ createdAt: -1 });
        res.render('admin/orders', { title: 'Admin - Orders', orders, layout: 'layout' });
    } catch (err) {
        res.status(500).send(err.message);
    }
};
