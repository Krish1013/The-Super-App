import api from './api';

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Fetch current weather by coordinates
 */
export async function getWeatherByCoords(lat, lon) {
  const { data } = await api.get(`${BASE_URL}/weather`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
    },
  });

  return transformWeatherData(data);
}

/**
 * Fetch current weather by city name (fallback)
 */
export async function getWeatherByCity(city = 'Hyderabad') {
  const { data } = await api.get(`${BASE_URL}/weather`, {
    params: {
      q: city,
      appid: API_KEY,
      units: 'metric',
    },
  });

  return transformWeatherData(data);
}

/**
 * Transform raw API response to clean UI data
 */
function transformWeatherData(raw) {
  return {
    temperature: Math.round(raw.main.temp),
    feelsLike: Math.round(raw.main.feels_like),
    condition: raw.weather[0]?.main || 'Unknown',
    description: raw.weather[0]?.description || '',
    icon: raw.weather[0]?.icon || '01d',
    humidity: raw.main.humidity,
    windSpeed: raw.wind.speed,
    pressure: raw.main.pressure,
    city: raw.name,
    country: raw.sys.country,
    iconUrl: `https://openweathermap.org/img/wn/${raw.weather[0]?.icon || '01d'}@2x.png`,
  };
}
