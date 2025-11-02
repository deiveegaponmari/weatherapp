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
      setCity("");
    } else {
      setWeather(null);
      alert("No City Found");
    }
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-200 to-blue-500 p-6">
      <h1 className="text-3xl font-bold text-white mb-6">Weather App</h1>
      <input
        type="text"
        placeholder="Enter City..."
        value={city}
        className="px-4 py-2 rounded-xl w-64 outline-none border border-gray-300"
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}
      className="px-4 py-2 text-white rounded-xl font-semibold bg-blue-600 hover:bg-blue-700 mt-5">Search</button>
      {weather && (
        <div className="bg-white shadow-xl rounded-xl p-6 text-center w-80 mt-10">
          <h2 className="text-xl font-semibold text-gray-600">
            {weather.name}, {weather.sys.country}
          </h2>
          <h1 className="text-5xl font-bold my-3">{Math.round(weather.main.temp)}°C</h1>
          <p className="text-lg text-gray-700 mb-2">{weather.weather[0].main}</p>
          <div className="text-gray-600">
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} km/h</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;
