// ==========================================
// DAY 12: Main Server File (Clean & Professional!)
// ==========================================

const express = require('express');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middlewares/errorMiddleware');

const app = express();
const PORT = 3000;

// 1. JSON Body Parser Middleware
app.use(express.json());

// 2. Routes Mount Karna
// '/api/products' se shuru hone wali har request productRoutes ke paas jayegi
app.use('/api/products', productRoutes);

// 3. 404 Route (Agar koi galat URL likhe)
app.use((req, res, next) => {
    const err = new Error(`Ye URL maujood nahi hai: ${req.originalUrl}`);
    err.statusCode = 404;
    next(err); // Isko bhi Global Error Handler ke paas bhej diya!
});

// 4. GLOBAL ERROR HANDLER (Hamesha sab se AAKHIR mein lagta hai!)
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Day 12 MVC Server: http://localhost:${PORT}`);
    console.log(`1. All Products: http://localhost:${PORT}/api/products`);
    console.log(`2. Single Product: http://localhost:${PORT}/api/products/1`);
    console.log(`3. Error Test (404): http://localhost:${PORT}/api/products/99`);
    console.log(`=========================================`);
});
