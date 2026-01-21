const express = require('express');
const router = express.Router();
const productcontrollers = require('../controllers/productcontrollers');
const isAuth = require('../middilwear/isAuth');


//test route to verify product routes work
router.get('/test', (req, res) => {
    res.send('Prouduct route works!');
});

//post route to create a new product
router.post('/create',isAuth, productcontrollers.createProduct);
//get route to fetch all products
router.get('/all',isAuth, productcontrollers.getAllProducts);
//get route to fetch product by id
router.get('/:id', isAuth, productcontrollers.getProductById);
// put route to update product by id
router.put('/update/:id', isAuth, productcontrollers.updateProductById);
//delete route to delete product by id
router.delete('/delete/:id', productcontrollers.deleteProductById);


module.exports = router;