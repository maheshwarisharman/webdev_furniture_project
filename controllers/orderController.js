const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
    try {
        const { customer, items, totalAmount } = req.body;

        const order = new Order({
            customer,
            items,
            totalAmount
        });

        const savedOrder = await order.save();
        res.status(201).json({ message: 'Order placed successfully', orderId: savedOrder._id });
    } catch (err) {
        res.status(400).json({ message: 'Error placing order', error: err.message });
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        await Order.findByIdAndUpdate(req.params.id, { status });
        res.json({ message: 'Order status updated' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
