require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const weatherRoute = require('./routes/weather');
app.use('/weather', weatherRoute);

// Home page
app.get('/', (req, res) => {
    res.render('index');
});

// Error handler (so app doesn't crash)
app.use((err, req, res, next) => {
    res.status(500).send("Something went wrong.");
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
