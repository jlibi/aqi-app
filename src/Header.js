import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import logo from './Header.png'; 
import searchIcon from './search.png';
import './Header.css';

function Header({ onSearch }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Determine if the current route is Home or Favorites
  const isBlackHeader = location.pathname === '/' || location.pathname === '/favorites';

  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (event) => {
    event.preventDefault();
    if (searchQuery.trim() === '') {
      toast.error('Please enter a valid city name.', {
        position: 'top-left',
      });
      return;
    }
    setIsLoading(true); // Start loading
    console.log(`Initiating search for city: ${searchQuery.trim()}`);
    try {
      await onSearch(searchQuery.trim());
      toast.success(`Fetching AQI and Weather data for ${searchQuery}`, {
        position: 'top-left',
      });
      setSearchQuery('');
      navigate('/'); // Redirect to Home screen after successful search
      console.log(`Search for city "${searchQuery.trim()}" completed successfully.`);
    } catch (error) {
      toast.error('An error occurred while fetching data.', {
        position: 'top-left',
      });
      console.error('Error during search:', error);
    } finally {
      setIsLoading(false); // End loading
    }
  };

  return (
    <header
      className={`header ${isBlackHeader ? 'black-header' : 'transparent-header'}`}
      style={{
        backgroundColor: 'transparent', 
        color: isBlackHeader ? '#ffffff' : '#000000', // Optional: adjust text color based on route
        padding: '20px',
        textAlign: 'center',
      }}
    >

    <header>
          <img 
            src={logo} 
            alt=" Header Logo" 
            style={{ 
              width: '70px', 
              height: 'auto' 
            }} 
          />
        </header>

      
      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search city"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            disabled={isLoading}
            className={`search-input ${isLoading ? 'disabled' : ''}`}
          />
          <button
            type="submit"
            disabled={isLoading}
            className={`search-button ${isLoading ? 'disabled' : ''}`}
          >
            <img src={searchIcon} alt="Search" />
          </button>
        </form>
      </div>
    </header>
  );
}

export default Header;
