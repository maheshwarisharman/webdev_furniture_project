const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/products', adminController.getAdminProducts);
router.get('/orders', adminController.getAdminOrders);
router.get('/add-product', adminController.getAddProduct);
router.get('/edit-product/:id', adminController.getEditProduct);

module.exports = router;
