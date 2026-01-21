const{body,validationResult}=require('express-validator');

// Validation rules for user registration
exports.registerValidationRules=[
    body('username').notEmpty().withMessage('Username is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({min:6}).withMessage('Password must be at least 6 characters long')
];
//validation rules for user login
exports.loginValidationRules=[
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
];
// Middleware to handle validation results
exports.validate=(req,res,next)=>{
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }   
    next();
};