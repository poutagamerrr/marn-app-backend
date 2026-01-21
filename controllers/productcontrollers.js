const Product = require('../models/productModel');

exports.createProduct = async (req, res) => {
    try {
        const { name, price, description, imageUrl, instock } = req.body;
        const newProduct = new Product({
            name,
            price,
            description,
            imageUrl,
            instock,
            user: req.user._id
        });
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });    
        console.error('Error creating product:', error);
    }
}

//contoller to get all products
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({user: req.user._id});
        res.status(200).json({products});
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });    
        console.error('Error fetching products:', error);
    }
}

//controller to get product by id
exports.getProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await Product.findById({_id: productId, user: req.user._id});
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json({product});
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });    
        console.error('Error fetching product:', error);
    }
}
//controller to update product by id
exports.updateProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        const updates = req.body;
        const updatedProduct = await Product.findByIdAndUpdate({ _id: productId, user: req.user._id }, updates, { new: true });
        if (!updatedProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }   
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });    
        console.error('Error updating product:', error);
    }   
}
//controller to delete product by id
exports.deleteProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        const deletedProduct = await Product.findByIdAndDelete({ _id: productId, user: req.user._id });
        if (!deletedProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }   
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {   
        res.status(500).json({ error: 'Server error', details: error.message });    
        console.error('Error deleting product:', error);
    }   
}
