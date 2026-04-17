const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getCart, addToCart, updateQuantity, removeFromCart, clearCart } = require('../controllers/cartController');

router.get('/', auth, getCart);
router.post('/', auth, addToCart);
router.put('/:id', auth, updateQuantity);
router.delete('/clear', auth, clearCart);
router.delete('/:id', auth, removeFromCart);

module.exports = router;
