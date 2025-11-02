import React, { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const API_KEY = "57ca174f2835fdb06fcd832b0ee4d2ce";
  const getWeather = async () => {
    if (!city) return;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.cod) {
      setWeather(data);
    } else {
      setWeather(null);
      alert("No City Found");
    }
  };
  return (
    <div>
      <h1>Weather App</h1>
      <input
        type="text"
        placeholder="Enter City..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Search</button>
      {weather && (
        <div>
          <h3>
            {weather.name}, {weather.sys.country}
          </h3>
          <h1>{Math.round(weather.main.temp)}°C</h1>
          <h4>{weather.weather[0].main}</h4>
          <h5>Humidity: {weather.main.humidity}%</h5>
          <h5>Wind: {weather.wind.speed} km/h</h5>
        </div>
      )}
    </div>
  );
}

export default Weather;
