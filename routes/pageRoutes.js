const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');

router.get('/', pageController.getHomePage);
router.get('/shop', pageController.getShopPage);
router.get('/product/:id', pageController.getProductPage);
router.get('/cart', pageController.getCartPage);
router.get('/contact', pageController.getContactPage);

module.exports = router;
