const mongoose = require('mongoose');

const prouctSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    inStock: { type: Boolean, default: true },
    //add user reference
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, 
    { timestamps: true }
);


const Product = mongoose.model('Product', prouctSchema);
module.exports = Product;