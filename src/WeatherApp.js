import React, { useState } from "react";
import axios from "axios";
import "./App.css"; // We will define styles here

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState({});
  const [error, setError] = useState("");

  // REPLACE 'YOUR_API_KEY' WITH YOUR ACTUAL KEY FROM OPENWEATHERMAP
  const apiKey = "f3376cce4bed8add7d742f3704f25d67"; 

  const fetchWeather = async (e) => {
    e.preventDefault();
    
    // Dynamic URL using template literals
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
      const response = await axios.get(url);
      
      // Reset error and set data
      setError("");
      setWeather(response.data);
      setCity(""); // Clear input
    } catch (err) {
      // Error Handling (Step 12)
      setError("Please enter a valid city name.");
      setWeather({});
    }
  };

  return (
    <main className="container">
      <div className="weather-card">
        <h1>Weather Report</h1>
        
        {/* Step 3: Semantic HTML Form */}
        <form onSubmit={fetchWeather} className="search-box">
          <input
            type="text"
            name="city"
            placeholder="Enter City Name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input-field"
          />
          <button type="submit" className="search-btn">Search</button>
        </form>

        {/* Error Handling Display */}
        {error && <p className="error-msg">{error}</p>}

        {/* Display Data */}
        {weather.main && (
          <section className="weather-info">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <div className="grid-details">
              <div className="detail-item">
                <p>Temperature</p>
                <span>{weather.main.temp}°C</span>
              </div>
              <div className="detail-item">
                <p>Humidity</p>
                <span>{weather.main.humidity}%</span>
              </div>
              <div className="detail-item">
                <p>Condition</p>
                <span>{weather.weather[0].description}</span>
              </div>
              <div className="detail-item">
                <p>Wind Speed</p>
                <span>{weather.wind.speed} m/s</span>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default WeatherApp;