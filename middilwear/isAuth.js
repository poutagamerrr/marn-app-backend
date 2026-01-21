const User = require('../models/UserModel');
const jwt = require('jsonwebtoken');

// Middleware to check if user is authenticated
const isAuth = async (req, res, next) => {
    try {
    const token = req.headers['authorization'];
    // Check if token is provided
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //find user by id from decoded token
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) {
        return res.status(401).json({ message: 'Invalid token: user not found' });
    }
    // Attach user to request object
    req.user = user;
    next();
    } catch (error) {
        res.status(500).json({message:'Server error', details:error.message});
        console.log('Auth Error:', error);
    }

};

module.exports = isAuth;