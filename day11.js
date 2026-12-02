// ==========================================
// DAY 11: Express Middlewares (Security Guards)
// ==========================================

const express = require('express');
const app = express();
const PORT = 3000;

// ------------------------------------------
// 1. APPLICATION-LEVEL MIDDLEWARE (Logger)
// Ye HAR request par chalega (Public ho ya Private)
// ------------------------------------------
app.use((req, res, next) => {
    const time = new Date().toLocaleTimeString();
    console.log(`[LOG - ${time}] ${req.method} request aayi: ${req.url}`);

    // Agle step par bhejne ke liye next() lagana zaroori hai!
    next();
});

// ------------------------------------------
// 2. ROUTE-LEVEL MIDDLEWARE (Security Guard)
// Ye sirf unhi routes par chalega jahan hum isko lagayenge
// ------------------------------------------
function checkSecretKey(req, res, next) {
    // URL se ?key=1234 check karein
    const secretKey = req.query.key;

    if (secretKey === '1234') {
        console.log("✅ [Guard]: Key sahi hai, andar jaane do!");
        next(); // Ijaazat mil gayi, route par jao!
    } else {
        console.log("❌ [Guard]: Galat ya missing key! Darwaza band.");
        // Yahan next() nahi bulaya, balki yahin se 401 error de kar rok diya!
        return res.status(401).json({
            success: false,
            message: "Access Denied! Sahi secret key (?key=1234) bhejein."
        });
    }
}

// ------------------------------------------
// ROUTES
// ------------------------------------------

// Route 1: Public Route (Koi bhi aa sakta hai, Guard nahi laga)
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: "Ye Public Home Page hai. Yahan koi guard nahi hai!"
    });
});

// Route 2: Protected Route (Yahan beech mein 'checkSecretKey' Guard laga hai!)
// Flow: Request -> Logger -> checkSecretKey -> Final Route
app.get('/api/secret-data', checkSecretKey, (req, res) => {
    res.json({
        success: true,
        message: "🎉 Mubarak ho! Aap VIP area mein aa gaye.",
        secret: "Khazana darwaze ke peeche hai!"
    });
});

// Server Start
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Day 11 Server Live: http://localhost:${PORT}`);
    console.log(`1. Public: http://localhost:${PORT}/`);
    console.log(`2. Bina Key (Block): http://localhost:${PORT}/api/secret-data`);
    console.log(`3. Sahi Key (Allow): http://localhost:${PORT}/api/secret-data?key=1234`);
    console.log(`=========================================`);
});
