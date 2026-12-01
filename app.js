//adi hazzan sharbel jadoun
const express = require('express');
const app = express();
const port = 3000;

// Log timestamp, HTTP method, and request URL
const loggerMiddleware = (req, res, next) => {
    const now = new Date().toLocaleString('he-IL');
    console.log(`[${now}] ${req.method} ${req.originalUrl}`);
    next();
};

// Allow access only when query param ?user=admin is provided
const authAdminMiddleware = (req, res, next) => {
    if (req.query.user === 'admin') {
        return next();
    }
    return res.status(403).send('Access Denied');
};

// Apply logger to all routes
app.use(loggerMiddleware);

app.get('/', (req, res) => {
    res.send('Welcome to the home page');
});

// Protected route using admin middleware
app.get('/admin', authAdminMiddleware, (req, res) => {
    res.send('Welcome to the admin page');
});

app.get('/public', (req, res) => {
    res.send('This is a public page');
});

// Start the server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});