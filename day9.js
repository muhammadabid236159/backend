// ==========================================
// DAY 9: REST API Standards & HTTP Methods (CRUD)
// ==========================================

const express = require('express');
const app = express();
const PORT = 3000;

// Sab se zaroori line: Taake Express req.body mein aane wala JSON data parh sake
app.use(express.json());

// Naqli Database (In-Memory Array)
let books = [
    { id: 1, title: "Node.js Basics", author: "Muhammad Abid" },
    { id: 2, title: "Express Mastery", author: "Ali Khan" }
];

// ------------------------------------------
// 1. READ (GET) - Saari books dekhna
// ------------------------------------------
app.get('/api/books', (req, res) => {
    res.status(200).json({
        success: true,
        count: books.length,
        data: books
    });
});

// ------------------------------------------
// 2. CREATE (POST) - Nayi book add karna
// ------------------------------------------
app.post('/api/books', (req, res) => {
    const { title, author } = req.body;

    // Validation: Agar user ne title ya author nahi bheja
    if (!title || !author) {
        return res.status(400).json({
            success: false,
            message: "Title aur Author dono bhejna zaroori hai!"
        });
    }

    const newBook = {
        id: books.length + 1,
        title: title,
        author: author
    };

    books.push(newBook);

    // Nayi cheez banne par hamesha 201 (Created) status bhejte hain
    res.status(201).json({
        success: true,
        message: "Nayi book add ho gayi!",
        data: newBook
    });
});

// ------------------------------------------
// 3. UPDATE (PUT) - Book ko ID se update karna
// ------------------------------------------
app.put('/api/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id); // URL se ID nikaali
    const { title, author } = req.body;

    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book ID ${bookId} nahi mili!`
        });
    }

    // Agar naya title/author aaya hai toh update karo, warna purana rehne do
    book.title = title || book.title;
    book.author = author || book.author;

    res.status(200).json({
        success: true,
        message: "Book update ho gayi!",
        data: book
    });
});

// ------------------------------------------
// 4. DELETE (DELETE) - Book ko ID se delete karna
// ------------------------------------------
app.delete('/api/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === bookId);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: `Delete karne ke liye Book ID ${bookId} nahi mili!`
        });
    }

    const deletedBook = books.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "Book delete ho gayi!",
        data: deletedBook[0]
    });
});

// Server Start
app.listen(PORT, () => {
    console.log(`🚀 Day 9 REST API Live: http://localhost:${PORT}/api/books`);
});
