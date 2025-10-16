import { useState } from "react";
import axios from "axios";

export default function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const API_KEY = "YOUR_API_KEY"; 

  const getWeather = async (e) => {
    e.preventDefault();
    try {
        const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setData(res.data);
    } catch {
      setData({ error: "City not found" });
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "sans-serif" }}>
      <h1>🌤️ React Weather App</h1>
      <form onSubmit={getWeather}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {data && !data.error && (
        <div>
          <h2>{data.name}</h2>
          <p>Condition: {data.weather[0].main}</p>
          <p>Temperature: {data.main.temp}°C</p>
          <p>Humidity: {data.main.humidity}%</p>
        </div>
      )}

      {data?.error && <p>{data.error}</p>}
    </div>
  );
}
