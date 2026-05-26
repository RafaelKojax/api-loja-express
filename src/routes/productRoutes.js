const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

function logProductRequest(req, res, next) {
    console.log('Interceptação pelo Middleware de Produtos');
    next();
}

router.get('/', logProductRequest, productController.getProducts);

router.post('/add', logProductRequest, productController.createProduct);

router.put('/edit/:id', logProductRequest, productController.updateProduct);

router.delete('/delete/:id', logProductRequest, productController.deleteProduct);

module.exports = router;