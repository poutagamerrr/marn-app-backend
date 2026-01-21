const router = require('express').Router();
const userControllers = require('../controllers/userControllers');
const isAuth = require('../middilwear/isAuth');
const { registerValidationRules, loginValidationRules, validate } = require('../middilwear/validator');

//test route
router.get('/test', (req, res) => {
    res.send('User route works!');
});

//register route
router.post('/register', registerValidationRules, validate, userControllers.registerUser);

//login route
router.post('/login', loginValidationRules, validate, userControllers.loginUser);

//protected route (me)
router.get('/me', isAuth, (req, res) => {
    res.status(200).json({ user: req.user });
});

module.exports = router; 