const express = require('express');
const axios = require('axios');
const router = express.Router();

const API_KEY = process.env.WEATHER_API_KEY;
const cache = new Map();
const CACHE_TTL = 15 * 60 * 1000;

router.get('/:city', async (req, res) => {
  const cityKey = req.params.city.toLowerCase();
  const now = Date.now();

  if (cache.has(cityKey)) {
    const { timestamp, data } = cache.get(cityKey);
    if (now - timestamp < CACHE_TTL) {
      return res.json(data);
    }
  }

  try {
    const city = req.params.city;
    const url = `https://api.weatherapi.com/v1/forecast.json` +
      `?key=${API_KEY}` +
      `&q=${encodeURIComponent(city)},BR` +
      `&days=1&aqi=no&alerts=yes`;

    const apiRes = await axios.get(url);
    const loc = apiRes.data.location;
    const curr = apiRes.data.current;
    const day = apiRes.data.forecast.forecastday[0];

    const hourlyTemperature = day.hour.map(h => ({
      time: h.time.slice(11),
      temp: h.temp_c
    }));
    const alerts = (apiRes.data.alerts?.alert || []).map(a => a.headline);

    const result = {
      city: loc.name,
      temperature: curr.temp_c,
      humidity: curr.humidity,
      description: curr.condition.text,
      forecast: day.day.condition.text,
      alerts,
      hourlyTemperature,
      coordinates: [loc.lat, loc.lon]
    };

    cache.set(cityKey, { timestamp: now, data: result });

    return res.json(result);
  } catch (err) {
    console.error('WeatherAPI error:', err);
    return res.status(500).json({ error: 'Erro ao consultar a WeatherAPI' });
  }
});

module.exports = router;
