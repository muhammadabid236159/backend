// ==========================================
// DAY 12: Routes (Receptionist / Rasta Dikhane Wala)
// Yahan koi lambi logic nahi hoti — sirf URL ko Controller se milaya jata hai!
// ==========================================

const express = require('express');
const router = express.Router();

const {
    getAllProducts,
    getProductById,
    createProduct
} = require('../controllers/productController');

// GET /api/products  --> getAllProducts chalao
router.get('/', getAllProducts);

// GET /api/products/:id  --> getProductById chalao
router.get('/:id', getProductById);

// POST /api/products  --> createProduct chalao
router.post('/', createProduct);

module.exports = router;
