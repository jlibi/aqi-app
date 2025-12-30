import React from 'react';
import './WeatherForecast.css';

function WeatherForecast({ weatherData }) {
  if (!weatherData) {
    return <p>Loading weather data...</p>;
  }

  // Extract the weather condition for the current day
  const todayWeatherCondition = weatherData.list[0]?.weather[0]?.main || 'Unknown';

  return (
    <div className="weather-forecast">
      <h2>{todayWeatherCondition}</h2> {/* Display weather condition */}
      <div className="forecast-container">
        {weatherData.list
          .filter((_, index) => index % 8 === 0) // Select one forecast for each day
          .slice(0, 5) 
          .map((item, index) => (
            <div key={index} className="forecast-item">
              <p>
                {index === 0
                  ? 'TODAY'
                  : new Date(item.dt_txt).toLocaleString('en-US', {
                      weekday: 'short',
                    }).toUpperCase()}
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                alt={item.weather[0].description}
                title={item.weather[0].description}
              />
              <p>{Math.round(item.main.temp)}°</p> {/* Display temperature in Fahrenheit */}
              <p>{item.weather[0].description}</p> {/* Weather description */}
            </div>
          ))}
      </div>
    </div>
  );
}

export default WeatherForecast;
