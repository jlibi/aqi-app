import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './Header';
import HamburgerMenu from './HamburgerMenu';
import AQIInfo from './AQIInfo';
import MapComponent from './MapComponent';
import Favorites from './Favorites';
import WeatherForecast from './WeatherForecast'; // Import WeatherForecast component
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import { getAQIStatus, getAQIColor, isColorDark } from './aqiUtils';

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  // State variables
  const [aqiData, setAqiData] = useState(null); // AQI Information
  const [weatherData, setWeatherData] = useState(null); // Weather Data
  const [backgroundColor, setBackgroundColor] = useState('#000000'); // Background color
  const [textColor, setTextColor] = useState('#ffffff'); // Text color
  const [savedCities, setSavedCities] = useState([]); // Favorite cities
  const [markers, setMarkers] = useState([]); // Map markers
  const [mapCenter, setMapCenter] = useState(null); // Map center
  const [mapZoom, setMapZoom] = useState(2); // Map zoom level

  const location = useLocation();
  const isFavoritesPage = location.pathname === '/favorites';

  // Fetch AQI and Weather Data by City Name
  const getAQIAndWeatherByCity = useCallback(async (cityName) => {
    try {
      const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
        cityName
      )}&limit=1&appid=${process.env.REACT_APP_WEATHER_API_KEY}`;
      const geoResponse = await fetch(geoUrl);
      const geoData = await geoResponse.json();
  
      if (!geoData || geoData.length === 0) {
        throw new Error(`City "${cityName}" not found.`);
      }
  
      const { lat, lon, name } = geoData[0];
  
      // Fetch AQI Data
      const aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${process.env.REACT_APP_WEATHER_API_KEY}`;
      const aqiResponse = await fetch(aqiUrl);
      const aqiDataResponse = await aqiResponse.json();
  
      const aqiValue = aqiDataResponse.list[0]?.main?.aqi || null;
      if (aqiValue === null) {
        throw new Error('AQI data not available for this location.');
      }
  
      const status = getAQIStatus(aqiValue);
      const color = getAQIColor(aqiValue);
  
      setAqiData({ city: name, aqi: aqiValue, status });
      setBackgroundColor(color);
      setTextColor(isColorDark(color) ? '#ffffff' : '#000000');
  
      setMarkers([
        {
          position: [lat, lon],
          popup: `${name}: AQI ${aqiValue} (${status})`,
          color: color,
        },
      ]);
      setMapCenter([lat, lon]);
      setMapZoom(10);
  
      // Fetch Weather Forecast
      const weatherUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=imperial&appid=${process.env.REACT_APP_WEATHER_API_KEY}`;
      const weatherResponse = await fetch(weatherUrl);
  
      if (weatherResponse.ok) {
        const weatherData = await weatherResponse.json();
        setWeatherData(weatherData);
        toast.success(`Fetched AQI and Weather data for ${cityName}.`, {
          position: 'top-left',
        });
      } else {
        throw new Error('Weather forecast not available for this location.');
      }
    } catch (error) {
      toast.error(error.message, { position: 'top-left' });
      console.error(`Error fetching AQI or Weather for ${cityName}:`, error);
    }
  }, []);
  
  

  // Save a city to favorites
  const saveCity = (cityName) => {
    if (!savedCities.includes(cityName)) {
      setSavedCities([...savedCities, cityName]);
      toast.success(`City "${cityName}" saved to favorites.`, { position: 'top-left' });
    }
  };

  // Delete a city from favorites
  const deleteCity = (cityName) => {
    setSavedCities(savedCities.filter((city) => city !== cityName));
    toast.info(`City "${cityName}" removed from favorites.`, { position: 'top-left' });
  };

  // Fetch user's current location
  const getUserLocation = useCallback(async () => {
    const defaultCity = 'New York'; // Default fallback city
  
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
  
          try {
            // Fetch AQI Data
            const aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${latitude}&lon=${longitude}&appid=${process.env.REACT_APP_WEATHER_API_KEY}`;
            const aqiResponse = await fetch(aqiUrl);
  
            if (aqiResponse.ok) {
              const aqiDataResponse = await aqiResponse.json();
              const aqiValue = aqiDataResponse.list[0]?.main?.aqi || null;
  
              if (aqiValue !== null) {
                const status = getAQIStatus(aqiValue);
                const color = getAQIColor(aqiValue);
  
                setAqiData({
                  city: 'Your Location',
                  aqi: aqiValue,
                  status,
                });
                setBackgroundColor(color);
                setTextColor(isColorDark(color) ? '#ffffff' : '#000000');
  
                setMarkers([
                  {
                    position: [latitude, longitude],
                    popup: `Your Location: AQI ${aqiValue} (${status})`,
                    color: color,
                  },
                ]);
                setMapCenter([latitude, longitude]);
                setMapZoom(10);
  
                // Fetch Weather Forecast
                const weatherUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&appid=${process.env.REACT_APP_WEATHER_API_KEY}`;
                const weatherResponse = await fetch(weatherUrl);
  
                if (weatherResponse.ok) {
                  const weatherData = await weatherResponse.json();
                  setWeatherData(weatherData);
                  toast.success('Fetched AQI and Weather data for your location!', {
                    position: 'top-left',
                  });
                  return; // Exit if successful
                }
              }
            }
  
            throw new Error('Failed to fetch AQI or Weather data for your location.');
          } catch (error) {
            console.error('Error fetching AQI and Weather data for your location:', error);
            toast.error('Could not fetch your location data. Defaulting to NYC.', {
              position: 'top-left',
            });
            await getAQIAndWeatherByCity(defaultCity); // Use fallback city
          }
        },
        async (error) => {
          console.error('Geolocation error:', error);
          toast.error('Unable to fetch your location. Defaulting to NYC.', {
            position: 'top-left',
          });
          await getAQIAndWeatherByCity(defaultCity); // Use fallback city
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
      toast.warning('Geolocation not supported. Showing NYC as default.', {
        position: 'top-left',
      });
      await getAQIAndWeatherByCity(defaultCity); // Use fallback city
    }
  }, [getAQIAndWeatherByCity]);
  

  useEffect(() => {
    getUserLocation();
  }, [getUserLocation]);

  return (
    <div
      className={`App ${isFavoritesPage ? 'favorites-page' : ''}`}
      style={!isFavoritesPage ? { backgroundColor: backgroundColor, color: textColor } : {}}
    >
      <HamburgerMenu />
      <Header onSearch={getAQIAndWeatherByCity} />
      <ToastContainer position="top-left" autoClose={5000} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              {
              aqiData && weatherData && mapCenter && markers.length > 0 ? (
                <>
                  <AQIInfo
                    cityName={aqiData.city}
                    aqiValue={aqiData.aqi}
                    aqiStatus={aqiData.status}
                    onSave={saveCity}
                    isSaved={savedCities.includes(aqiData.city)}
                  />
                  <WeatherForecast weatherData={weatherData} />
                  <MapComponent
                    markers={markers}
                    center={mapCenter}
                    zoom={mapZoom}
                  />
                </>
              ) : (
                <p>Loading data...</p>
              )}
            </>
          }
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              savedCities={savedCities}
              onCitySelect={getAQIAndWeatherByCity}
              onCityDelete={deleteCity}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
