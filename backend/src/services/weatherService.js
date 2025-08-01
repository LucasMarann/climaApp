const axios = require('axios');
const API_KEY = '8474e6713e5d499c87d10019250108';

async function fetchWeather(city) {
  const url = `http://api.weatherapi.com/v1/forecast.json`;
  const { data } = await axios.get(url, {
    params: { key: API_KEY, q: city, days: 1, aqi: 'no', alerts: 'yes' },
  });

  return {
    city: data.location.name,
    temperature: data.current.temp_c,
    humidity: data.current.humidity,
    description: data.current.condition.text,
    forecast: data.forecast.forecastday[0].day.condition.text,
    alerts: (data.alerts?.alert || []).map(a => a.msg),
    hourlyTemperature: data.forecast.forecastday[0].hour.map(h => ({
      time: h.time.split(' ')[1].slice(0,5),
      temp: h.temp_c
    })),
    coordinates: [data.location.lat, data.location.lon],
  };
}

module.exports = { fetchWeather };
