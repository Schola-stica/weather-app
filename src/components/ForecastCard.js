import React from 'react';

const ForecastCard = ({ forecast }) => {
  if (!forecast) return null;

  const getDayName = (dateString) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const date = new Date(dateString);
    return days[date.getDay()];
  };

  const dailyForecast = forecast.list.filter((_, index) => index % 8 === 0);

  return (
    <div className="forecast-container">
      <h3>5-Day Forecast</h3>
      <div className="forecast-list">
        {dailyForecast.map((day, index) => (
          <div key={index} className="forecast-card">
            <p className="forecast-day">{getDayName(day.dt_txt)}</p>
            <img
              src={`http://openweathermap.org/img/w/${day.weather[0].icon}.png`}
              alt={day.weather[0].description}
            />
            <p className="forecast-temp">
              {(day.main.temp - 273.15).toFixed(1)}°C
            </p>
            <p className="forecast-desc">{day.weather[0].description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastCard;