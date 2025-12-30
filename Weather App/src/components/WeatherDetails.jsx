import { useEffect, useState } from "react";
import { apiKey } from "../App";

function WeatherDetails({ location, setError }) {
  const date = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });

  const [weatherDetails, setWeatherDetails] = useState({});

  const { name, main = {}, wind = {}, weather = [] } = weatherDetails;
  const { temp, humidity } = main;
  const { speed } = wind;
  const [{ description, icon } = {}] = weather;

  useEffect(() => {
    async function getWeatherDetails() {
      if (!location) {
        throw new Error("Enter City Name");
      }
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`
        );
        if (!res.ok) {
          throw new Error(`City ${res.statusText}`);
        }
        const data = await res.json();
        if (data.cod !== 200) {
          throw new Error(data.message);
        }
        setWeatherDetails(data);
      } catch (error) {
        setError(error.message);
      }
    }
    getWeatherDetails();
  }, [location]);

  return (
    <div className="flex-box weather-details">
      <div className="flex-box first">
        <div className="flex-box loc">
          <i className="fa-solid fa-location-dot"></i>
          <p>{name}</p>
        </div>
        <div>
          <time>{date}</time>
        </div>
      </div>

      <div className="flex-box second">
        <div>
          <img
            src={`public/assets/openweathermap/${icon}.svg`}
            alt="weather icon"
            height="125px"
          />
        </div>
        <div className="flex-box temp">
          <span>{Math.round(temp)}°C</span>
          <p>{description}</p>
        </div>
      </div>

      <div className="flex-box third">
        <div className="flex-box humidity">
          <i className="fa-solid fa-droplet"></i>
          <p>humidity {humidity}%</p>
        </div>
        <div className="flex-box wind">
          <i className="fa-solid fa-wind"></i>
          <p>wind speed {speed} M/s</p>
        </div>
      </div>
    </div>
  );
}
export default WeatherDetails;
