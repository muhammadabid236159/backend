// ==========================================
// DAY 12: Controller (Asal Chef / Logic Yahan Hota Hai)
// ==========================================

let products = [
    { id: 1, name: "Laptop", price: 120000 },
    { id: 2, name: "Wireless Mouse", price: 2500 }
];

// 1. Saare products lana
const getAllProducts = (req, res, next) => {
    try {
        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });
    } catch (error) {
        next(error); // Error ko Global Error Handler ke paas bhej do!
    }
};

// 2. ID se ek product lana
const getProductById = (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const product = products.find(p => p.id === id);

        if (!product) {
            // Custom Error banaya aur status code set kiya
            const err = new Error(`Product ID ${id} nahi mila!`);
            err.statusCode = 404;
            return next(err); // Seedha Global Error Middleware par jump karega!
        }

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// 3. Naya product banana
const createProduct = (req, res, next) => {
    try {
        const { name, price } = req.body;

        if (!name || !price) {
            const err = new Error("Product ka Name aur Price dono zaroori hain!");
            err.statusCode = 400;
            return next(err);
        }

        const newProduct = {
            id: products.length + 1,
            name,
            price
        };

        products.push(newProduct);

        res.status(201).json({
            success: true,
            message: "Product add ho gaya!",
            data: newProduct
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct
};
