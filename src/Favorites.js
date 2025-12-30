import React, { useState, useEffect, useCallback } from 'react';
import './Favorites.css';
import { useNavigate } from 'react-router-dom';
import { getAQIColor, getAQIStatus, isColorDark } from './aqiUtils';

function Favorites({ savedCities, onCitySelect, onCityDelete }) {
  const [cityAQIData, setCityAQIData] = useState([]);
  const navigate = useNavigate();

  const getAQIData = async (cityName) => {
    const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
    if (!apiKey) {
      throw new Error('API key is not defined. Check your .env file.');
    }

    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
      cityName
    )}&limit=1&appid=${apiKey}`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) {
      throw new Error('Failed to fetch geolocation data.');
    }
    const geoData = await geoResponse.json();
    if (!geoData || geoData.length === 0) {
      throw new Error('City not found.');
    }

    const { lat, lon } = geoData[0];
    const aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
    const aqiResponse = await fetch(aqiUrl);
    if (!aqiResponse.ok) {
      throw new Error('Failed to fetch AQI data.');
    }
    const aqiData = await aqiResponse.json();
    const aqiValue = aqiData.list[0]?.main?.aqi || null;
    if (aqiValue === null) {
      throw new Error('AQI data not available for this location.');
    }

    const status = getAQIStatus(aqiValue);
    const color = getAQIColor(aqiValue);

    return { city: cityName, lat, lon, aqi: aqiValue, status, color };
  };

  const fetchAQIData = useCallback(async () => {
    try {
      const results = await Promise.all(
        savedCities.map(async (city) => {
          try {
            return await getAQIData(city);
          } catch (error) {
            console.error(`Error fetching data for "${city}":`, error);
            return { city, error: error.message };
          }
        })
      );
      setCityAQIData(results);
      console.log('Favorites AQI Data:', results);
    } catch (error) {
      console.error('Error fetching AQI data for saved cities:', error);
    }
  }, [savedCities]);

  useEffect(() => {
    if (savedCities.length > 0) {
      fetchAQIData();
    } else {
      setCityAQIData([]);
    }
  }, [savedCities, fetchAQIData]);

  const handleView = async (cityName) => {
    await onCitySelect(cityName);
    navigate('/');
  };

  return (
    <div className="favorites-page">
      <h2>Favorites</h2>
      {cityAQIData.length > 0 ? (
        <ul className="favorites-list">
          {cityAQIData.map((cityData, index) => {
            if (cityData.error) {
              return (
                <li key={index} className="favorite-item">
                  <div className="favorite-info">
                    <p>{cityData.city}</p>
                    <p className="error-text">{cityData.error}</p>
                  </div>
                  <div className="favorite-actions">
                    <button onClick={() => onCityDelete(cityData.city)}>
                    <span class="close-btn">&times;</span>
                    </button>
                  </div>
                </li>
              );
            }

            const textColor = isColorDark(cityData.color)
              ? '#ffffff'
              : '#000000';

            return (
              <li
                key={index}
                className="favorite-item"
                style={{ backgroundColor: cityData.color, color: textColor }}
              >
                <div className="favorite-info">
                  <p>{cityData.city}</p>
                  <p>
                    AQI: {cityData.aqi} ({cityData.status})
                  </p>
                </div>
                <div className="favorite-actions">
                  <button onClick={() => handleView(cityData.city)}>
                     <span className="icon-view">&#x1f50e;</span>
                  </button>
                  <button onClick={() => onCityDelete(cityData.city)}>
                  <span className="close-btn">&times;</span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>No favorite cities saved.</p>
      )}
    </div>
  );
}

export default Favorites;
