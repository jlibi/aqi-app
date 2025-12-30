import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import { getAQIData } from './aqiApi';
import { fetchWeatherForecast } from './weatherApi'; 

export const fetchCityData = async (cityName) => {
  try {
    const aqiData = await getAQIData(cityName);
    const { lat, lon } = aqiData.coordinates;
    const weatherData = await fetchWeatherForecast(lat, lon);
    
    return { aqiData, weatherData };
  } catch (error) {
    throw error;
  }
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
