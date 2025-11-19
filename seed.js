const mongoose = require('mongoose');
const Product = require('./models/Product');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/furniro')
    .then(async () => {
        console.log('MongoDB Connected');

        const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'products.json'), 'utf-8'));

        await Product.deleteMany({});
        await Product.insertMany(data.products);

        console.log('Data Imported');
        process.exit();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
