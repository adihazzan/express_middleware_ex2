const express = require('express');
const app = express();
const port = 3000;

const loggerMiddleware = (req, res, next) => {
    const now = new Date().toLocaleString('he-IL');
    console.log(`[${now}] ${req.method} ${req.originalUrl}`);
    next();
};

const authAdminMiddleware = (req, res, next) => {
    if (req.query.user === 'admin') {
        return next();
    }
    return res.status(403).send('Access Denied');
};

app.use(loggerMiddleware);

app.get('/', (req, res) => {
    res.send('Welcome to the home page');
});

app.get('/admin', authAdminMiddleware, (req, res) => {
    res.send('Welcome to the admin page');
});

app.get('/public', (req, res) => {
    res.send('This is a public page');
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});