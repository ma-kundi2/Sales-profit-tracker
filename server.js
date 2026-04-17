// Server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/api/data', (req, res) => {
    res.json({ message: 'Welcome to the Sales Profit Tracker API!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
