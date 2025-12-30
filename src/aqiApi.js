export const getAQIData = async (cityName) => {
  const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
    cityName
  )}&limit=1&appid=${process.env.REACT_APP_API_KEY}`;
  const geoResponse = await fetch(geoUrl);
  const geoData = await geoResponse.json();

  if (!geoData || geoData.length === 0) {
    throw new Error('City not found');
  }

  const { lat, lon } = geoData[0];

  const aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${process.env.REACT_APP_API_KEY}`;
  const aqiResponse = await fetch(aqiUrl);
  const aqiData = await aqiResponse.json();

  return {
    aqi: aqiData.list[0]?.main?.aqi || null,
    coordinates: { lat, lon },
  };
};
