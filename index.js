const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to log incoming requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] Incoming request: ${req.method} ${req.url}`);
    next();
});

// Dynamic route
app.get('/anurag', (req, res) => {
    res.send('Hello Anurag');
});

// Root route
app.get('/', (req, res) => {
    res.send('Welcome');
});

// About route
app.get('/about', (req, res) => {
    res.send('About Page');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is successfully running on port ${PORT}`);
});
