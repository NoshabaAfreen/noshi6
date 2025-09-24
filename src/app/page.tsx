"use client";

import { useState } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=35&longitude=139&current_weather=true`
      );
      const data = await res.json();
      setWeather(data.current_weather);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  return (
    <div>
      <h1>🌤 Weather App</h1>
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Get Weather</button>

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2>Weather Info:</h2>
          <p>Temperature: {weather.temperature}°C</p>
          <p>Wind Speed: {weather.windspeed} km/h</p>
        </div>
      )}
    </div>
  );
}
