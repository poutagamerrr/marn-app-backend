const express = require('express');
require('dotenv').config();
const connectDB = require('./db/connectDB');
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');
const bodyParser = require('body-parser');


const app = express();
const port = process.env.PORT;  
// Connect to MongoDB
connectDB();

//middleware
//app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


//routes

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);


app.listen(port, (err) => {
    if (err) {
        console.error('Error starting server:', err);
        return;
    }
    console.log(`Server is running on port ${port}`);
});