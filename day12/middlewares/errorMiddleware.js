// ==========================================
// DAY 12: Global Error Handling Middleware (Emergency Ward)
// Khaas Pehchan: Iske 4 parameters hote hain -> (err, req, res, next)
// ==========================================

const errorHandler = (err, req, res, next) => {
    console.error(`💥 [Global Error Caught]: ${err.message}`);

    // Agar error mein statusCode diya tha (400, 404) toh wo use karo, warna 500
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        status: statusCode,
        message: err.message || "Server mein koi masla aa gaya (Internal Server Error)"
    });
};

module.exports = errorHandler;
