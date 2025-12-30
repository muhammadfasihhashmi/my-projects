// const api = `https://api.openweathermap.org/data/2.5/weather?q=lahore&appid=${apiKey}&units=metric`;
export const apiKey = "d954297bf7a6c273647c89f4932942b3";

import { useState } from "react";
import SearchWeather from "./components/SearchWeather";
import WeatherDetails from "./components/WeatherDetails";
import SearchMessage from "./components/SearchMessage";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");

  return (
    <>
      <div className="main-container">
        <SearchWeather
          setLocation={setLocation}
          location={location}
          error={error}
          setError={setError}
        />
        {!location && <SearchMessage />}
        {error && <ErrorMessage error={error} />}
        {!error && location && (
          <WeatherDetails location={location} setError={setError} />
        )}
      </div>
    </>
  );
}

export default App;
