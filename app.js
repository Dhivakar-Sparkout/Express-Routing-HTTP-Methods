const express = require('express');
const app = express();
const bookRoutes = require('./routes/bookRoutes');

app.use(express.json());

// ROUTES
app.use('/api/books', bookRoutes);

// ERROR MIDDLEWARE (must be last)
app.use((err, req, res, next) => {
    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

module.exports = app;
