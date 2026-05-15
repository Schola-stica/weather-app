import React from 'react';

const WeatherCard = ({ weatherData, unit }) => {
  if (!weatherData) return null;

  const {
    name,
    main: { temp, humidity, feels_like },
    weather,
    wind: { speed },
  } = weatherData;

  const toC = (k) => (k - 273.15).toFixed(1);
  const toF = (k) => ((k - 273.15) * 9/5 + 32).toFixed(1);
  const convert = (k) => unit === 'C' ? toC(k) : toF(k);

  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <div className="weather-icon">
        <img
          src={`http://openweathermap.org/img/w/${weather[0].icon}.png`}
          alt={weather[0].description}
        />
        <p>{weather[0].description}</p>
      </div>
      <div className="weather-info">
        <p>Temperature: {convert(temp)}°{unit}</p>
        <p>Feels like: {convert(feels_like)}°{unit}</p>
        <p>Humidity: {humidity}%</p>
        <p>Wind Speed: {speed} m/s</p>
      </div>
    </div>
  );
};

export default WeatherCard;
