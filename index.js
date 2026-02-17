const express = require('express');
const app = express();
const path = require('path');

// Set view engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// GET - Load Home Page
app.get('/', (req, res) => {
    res.render('home.ejs');
});

// GET - Receive Data using Query (?data)
app.get('/saveform', (req, res) => {
    res.render('submitted.ejs', { product: req.query });
});

// POST - Receive Form Data
app.post('/saveform', (req, res) => {
    res.render('submitted.ejs', { product: req.body });
});

// Fallback Routing
app.use((req, res) => {
    res.status(404).send('404 Page Not Found');
});

const PORT = 3000;
const HOST = '127.0.0.1';

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});