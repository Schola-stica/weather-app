import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { fetchStart, fetchSuccess, fetchForecastSuccess, fetchFailure } from './store/weatherSlice';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import './App.css';

const App = () => {
  const dispatch = useDispatch();
  const { data: weatherData, forecast, loading, error } = useSelector((state) => state.weather);

  const [darkMode, setDarkMode] = useState(false);
  const [unit, setUnit] = useState('C');

  const API_KEY = '7a91a49a410b5b8c5e2fb2a3114571dd';
  const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
  const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

  const fetchWeather = async (city) => {
    dispatch(fetchStart());
    try {
      const weatherResponse = await axios.get(BASE_URL, {
        params: { q: city, appid: API_KEY },
      });
      dispatch(fetchSuccess(weatherResponse.data));

      const forecastResponse = await axios.get(FORECAST_URL, {
        params: { q: city, appid: API_KEY },
      });
      dispatch(fetchForecastSuccess(forecastResponse.data));
    } catch (err) {
      dispatch(fetchFailure('City not found'));
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    dispatch(fetchStart());
    try {
      const weatherResponse = await axios.get(BASE_URL, {
        params: { lat, lon, appid: API_KEY },
      });
      dispatch(fetchSuccess(weatherResponse.data));

      const forecastResponse = await axios.get(FORECAST_URL, {
        params: { lat, lon, appid: API_KEY },
      });
      dispatch(fetchForecastSuccess(forecastResponse.data));
    } catch (err) {
      dispatch(fetchFailure('Could not fetch local weather'));
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          );
        },
        () => dispatch(fetchFailure('Location access denied. Search a city manually.'))
      );
    }
  }, []);

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <h1>Weather App</h1>

      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      <button className="unit-toggle" onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}>
        Switch to °{unit === 'C' ? 'F' : 'C'}
      </button>

      <SearchBar onSearch={fetchWeather} />
      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}
      {weatherData && <WeatherCard weatherData={weatherData} unit={unit} />}
      {forecast && <ForecastCard forecast={forecast} />}
    </div>
  );
};

export default App;