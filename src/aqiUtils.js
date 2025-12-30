export const getAQIStatus = (aqi) => {
    switch (aqi) {
      case 1:
        return 'Good';
      case 2:
        return 'Fair';
      case 3:
        return 'Moderate';
      case 4:
        return 'Poor';
      case 5:
        return 'Very Poor';
      default:
        return 'Unknown';
    }
  };
  
  export const getAQIColor = (aqi) => {
    switch (aqi) {
      case 1:
        return '#98a37b'; // Good 
      case 2:
        return '#7e9992'; // Fair 
      case 3:
        return '#eed1a0'; // Moderate
      case 4:
        return '#ba6e72'; // Poor 
      case 5:
        return '#403545'; // Very Poor
      default:
        return '#2c3843'; // Hazardous
    }
  };
  
  export const isColorDark = (color) => {
    // Convert hex color to RGB
    const r = parseInt(color.substr(1, 2), 16);
    const g = parseInt(color.substr(3, 2), 16);
    const b = parseInt(color.substr(5, 2), 16);
    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.5;
  };
  