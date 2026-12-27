// import express module
const express = require('express');
const app = express();

//Middleware
app.use(express.json());

// In-memory array to store products
const products = [];

//Routes
app.get('/', (req, res) => {
    res.send('Welcome to Product CRUD API');
});

// My CRUD API should:
// 1. Create a product
app.post('/api/products', (req, res) => {
    const { name, brand, price, description, operating_system, storage, screen_size, color, quantity, category } = req.body;
    if (!name || !price) {
        return res.status(400).json({ message: 'Name and price are required' });
    }
    else {
        const newProduct = {}
    }

    // ID generation logic
    const id = products.length + 1;
    const newProduct = {
        id,
        name,
        brand,
        price,
        description,
        operating_system,
        storage,
        screen_size,
        color,
        quantity,
        category
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});
// 2. Get a product by ID
app.get('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
});
// 3. Get all products
// 4. Update a product
// 5. Delete a product
// 6. Use an in-memory array to store products

//Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

// Submission Instructions:
// a. Push your project to your Git repository and share the repo link using the Google Form below for assignment submission.
// Submission link: https://docs.google.com/forms/d/e/1FAIpQLSdmCE9GIoTKlVoxKQHwNpr6btLuQdxxoUL06KLPk2wvih8RSg/viewform?usp=header

