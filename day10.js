// ==========================================
// DAY 10: Request Data Handling
// 3 Tareeqe: req.params, req.query, req.body
// ==========================================

const express = require('express');
const app = express();
const PORT = 3000;

// req.body ka parcel kholne ke liye (Day 9 se yaad hai!)
app.use(express.json());

// Naqli Database (In-Memory Array)
let users = [
    { id: 1, name: "Muhammad Abid", role: "admin",    city: "lahore"    },
    { id: 2, name: "Ali Khan",      role: "user",     city: "Karachi"   },
    { id: 3, name: "Sara Ahmed",    role: "admin",    city: "Islamabad" },
    { id: 4, name: "Bilal Raza",    role: "user",     city: "lahore"    }
];

// =========================================
// TAREEQA 1: req.params - ID se user dhoondna
// URL: http://localhost:3000/api/users/1
// =========================================
app.get('/api/users/:id', (req, res) => {
    // ":id" URL se jo bhi number aaye, req.params.id mein aa jata hai
    const userId = parseInt(req.params.id);

    console.log(`[req.params] ID maanga: ${userId}`);

    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User ID ${userId} nahi mila!`
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
});

// =========================================
// TAREEQA 2: req.query - Search & Filter
// URL: http://localhost:3000/api/users?role=admin
// URL: http://localhost:3000/api/users?city=Lahore
// URL: http://localhost:3000/api/users?role=admin&city=Islamabad
// =========================================
app.get('/api/users', (req, res) => {
    // URL ke ? ke baad jo bhi aaye, wo req.query mein aa jata hai
    const { role, city } = req.query;

    console.log(`[req.query] Filter maanga - Role: ${role}, City: ${city}`);

    // Pehle saare users le lo, phir filter lagao
    let result = [...users];

    if (role) {
        result = result.filter(u => u.role.toLowerCase() === role.toLowerCase());
    }

    if (city) {
        result = result.filter(u => u.city.toLowerCase() === city.toLowerCase());
    }

    res.status(200).json({
        success: true,
        total: result.length,
        appliedFilters: { role, city },
        data: result
    });
});

// =========================================
// TAREEQA 3: req.body - Naya User Banana (POST)
// Tool: Thunder Client / Postman
// URL: POST http://localhost:3000/api/users
// Body: { "name": "Hamza", "role": "user", "city": "Multan" }
// =========================================
app.post('/api/users', (req, res) => {
    // Form/Frontend se jo data aaya wo parcel (req.body) mein hai
    const { name, role, city } = req.body;

    console.log(`[req.body] Naya User:`, req.body);

    // Validation
    if (!name || !role || !city) {
        return res.status(400).json({
            success: false,
            message: "Name, Role aur City teeno bhejna zaroori hai!"
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        role,
        city
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "Naya user ban gaya!",
        data: newUser
    });
});

// 404 Route (Hamesha aakhir mein)
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route nahi mila!" });
});

// Server Start
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Day 10 Server: http://localhost:${PORT}`);
    console.log(``);
    console.log(`Test karein:`);
    console.log(`1. Saare Users: http://localhost:${PORT}/api/users`);
    console.log(`2. Filter (Admin): http://localhost:${PORT}/api/users?role=admin`);
    console.log(`3. Filter (Lahore): http://localhost:${PORT}/api/users?city=Lahore`);
    console.log(`4. ID se User: http://localhost:${PORT}/api/users/1`);
    console.log(`5. POST (Thunder Client): http://localhost:${PORT}/api/users`);
    console.log(`=========================================`);
});
