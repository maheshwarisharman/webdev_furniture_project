const Product = require('../models/Product');

// Get all products
exports.getAllProducts = async (req, res) => {
    try {
        const { search, sort, category } = req.query;
        let query = {};

        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        let products = Product.find(query);

        if (sort === 'price_asc') {
            products = products.sort({ price: 1 });
        } else if (sort === 'price_desc') {
            products = products.sort({ price: -1 });
        } else if (sort === 'newest') {
            products = products.sort({ createdAt: -1 });
        }

        const result = await products;
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get single product
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Create product
exports.createProduct = async (req, res) => {
    const product = new Product({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        oldPrice: req.body.oldPrice,
        image: req.body.image,
        badge: req.body.badge,
        badgeType: req.body.badgeType
    });

    try {
        const newProduct = await product.save();
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Update product
exports.updateProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        if (req.body.name != null) product.name = req.body.name;
        if (req.body.description != null) product.description = req.body.description;
        if (req.body.price != null) product.price = req.body.price;
        if (req.body.oldPrice != null) product.oldPrice = req.body.oldPrice;
        if (req.body.image != null) product.image = req.body.image;
        if (req.body.badge != null) product.badge = req.body.badge;
        if (req.body.badgeType != null) product.badgeType = req.body.badgeType;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Delete product
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        await product.deleteOne();
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
