const express = require('express');
const request = require('request');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('weather', { weather: null, error: null });
});

router.post('/', (req, res, next) => {
    const city = req.body.city || "London";

    const apiKey = process.env.WEATHER_API_KEY;
    const url = `http://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    request(url, (err, response, body) => {
        if (err) {
            return res.render('weather', { weather: null, error: "API request failed" });
        }

        let data = JSON.parse(body);

        if (!data || !data.main) {
            return res.render('weather', { weather: null, error: "No data found — check city name" });
        }

        const weather = {
            city: data.name,
            temp: data.main.temp,
            humidity: data.main.humidity,
            wind: data.wind.speed,
            description: data.weather[0].description
        };

        return res.render('weather', { weather, error: null });
    });
});

module.exports = router;