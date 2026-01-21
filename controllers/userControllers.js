const User = require('../models/UserModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Register a new user
exports.registerUser = async (req, res) => {
    const { username, email, password } = req.body; 
    try {    
        //check if user already exists ( by username and email)
        const existingUser = await User.findOne({ $or: [ { username }, { email } ] });
        if (existingUser) {
            return res.status(400).json({ error: 'Username or email already exists' });
        }
        // Hash the password and create new user
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const newUser = new User({
            username: username,
            email: email,
            password: hashedPassword,
        });
        const savedUser = await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
        console.error('Error registering user:', error);
    }
};
//login user
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;           
        //check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        //compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        //generate JWT token 
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        //respond with token and user info without password
        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
        console.error('Error logging in user:', error);
    }   
};