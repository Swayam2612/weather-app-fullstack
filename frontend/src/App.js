import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [city, setCity] = useState('');  // Stores the city name typed by the user
  const [weather, setWeather] = useState(null);  // Stores weather data from the backend
  const [error, setError] = useState('');  // Stores error messages

  const fetchWeather = async () => {
    try {
      // Sends a GET request to the backend (e.g., /api/weather/London)
      const response = await axios.get(`https://your-backend.onrender.com/api/weather/${city}`);  // Replace with your actual Render backend URL
      setWeather(response.data);  // Updates the UI with weather data
      setError('');  // Clears any previous errors
    } catch (err) {
      setError('City not found or error occurred');  // Shows error if API fails
      setWeather(null);  // Clears weather data
    }
  };

  return (
    <div className="App">
      <h1>Weather App</h1>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}  {/* Updates 'city' as user types */}
        placeholder="Enter city name"
      />
      <button onClick={fetchWeather}>Get Weather</button>  {/* Calls fetchWeather when clicked */}
      {error && <p style={{ color: 'red' }}>{error}</p>}  {/* Shows error if any */}
      {weather && (  {/* Shows weather only if data exists */}
        <div>
          <h2>{weather.name}</h2>  {/* City name */}
          <p>Temperature: {weather.main.temp}°C</p>  {/* Temp from API */}
          <p>Humidity: {weather.main.humidity}%</p>  {/* Humidity from API */}
          <p>Description: {weather.weather[0].description}</p>  {/* Weather description */}
        </div>
      )}
    </div>
  );
}

export default App;
