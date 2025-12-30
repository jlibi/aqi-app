import React from 'react';
import { isColorDark } from './aqiUtils'; // Import utility function
import './AQIInfo.css';

function AQIInfo({ cityName, aqiValue, aqiStatus, onSave, isSaved }) {
  const textColor = isColorDark('#ffffff') ? '#ffffff' : '#000000'; // Adjust based on background

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h4>{cityName}</h4>
      <p style={{ fontSize: '16px' }}>AQI:        
        <span style={{ fontSize: '200px'}}>{aqiValue}</span> 
        <span style={{ fontSize: '16px' }}> {aqiStatus}</span>
      </p>

      <button onClick={() => onSave(cityName)} disabled={isSaved}>
        {isSaved ? 'Saved' : 'Save'}
      </button>
    </div>
  );
}

export default AQIInfo;
