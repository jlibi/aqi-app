import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './MapComponent.css'; 

function MapComponent({ center, zoom, markers }) {
  const MapView = ({ center, zoom }) => {
    const map = useMap();
    React.useEffect(() => {
      if (center && center.length === 2) {
        console.log(`Updating map view to center: ${center}, zoom: ${zoom}`);
        map.setView(center, zoom);
      }
    }, [center, zoom, map]);
    return null;
  };

  // Validate center coordinates
  if (!center || center.length !== 2 || typeof center[0] !== 'number' || typeof center[1] !== 'number') {
    console.error('Invalid center coordinates:', center);
    return null;
  }
  
  if (!markers || markers.length === 0) {
    console.error('No markers to display:', markers);
    return null;
  }

  // Validate markers
  if (!markers || markers.length === 0) {
    console.error('No markers to display.');
    return null; 
  }

  // Log markers for debugging
  console.log('MapComponent received markers:', markers);

  return (
    <MapContainer center={center} zoom={zoom} style={{ height: '60vh', width: '100%' }}>
      <MapView center={center} zoom={zoom} />
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {markers.map((marker, index) => {
        // Validate marker position
        if (
          !marker.position ||
          marker.position.length !== 2 ||
          typeof marker.position[0] !== 'number' ||
          typeof marker.position[1] !== 'number' ||
          isNaN(marker.position[0]) ||
          isNaN(marker.position[1])
        ) {
          console.error('Invalid marker position:', marker.position);
          return null;
        }

        console.log(`Rendering marker ${index + 1}:`, marker);

        return (
          <CircleMarker
            key={`${marker.position[0]}-${marker.position[1]}`} // Unique Key
            center={marker.position}
            radius={70}
            fillColor={marker.color || 'blue'} // AQI-based color
            color={marker.color || 'blue'}
            weight={1}
            opacity={1}
            fillOpacity={0.6}
          >
            <Popup>{marker.popup}</Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}

export default MapComponent;












// // Function to add AQI markers
// function addAQIMarker(lat, lon, aqiValue, city) {
//   const color = getColorByAQI(aqiValue);
//   const marker = L.circleMarker([lat, lon], {
//       color: color,
//       radius: 10
//   }).addTo(map);

//   marker.bindPopup(`<b>${city}</b><br>AQI: ${aqiValue}`);
// }
