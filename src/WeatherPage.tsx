import React, { useState } from "react";

const WEATHER_API = "https://api.open-meteo.com/v1/forecast";
const GEO_API = "https://geocoding-api.open-meteo.com/v1/search";

const weatherCodeDescriptions: Record<number, string> = {
  0: "Ясно",
  1: "Преимущественно ясно",
  2: "Переменная облачность",
  3: "Пасмурно",
  45: "Туман",
  48: "Туман с изморозью",
  51: "Мелкий моросящий дождь",
  53: "Моросящий дождь",
  55: "Сильная изморось",
  56: "Ледяная изморось",
  57: "Ледяной дождь",
  61: "Небольшой дождь",
  63: "Дождь",
  65: "Ливень",
  66: "Ледяной дождь",
  67: "Сильный ледяной дождь",
  71: "Небольшой снег",
  73: "Снег",
  75: "Сильный снег",
  77: "Снежная крупа",
  80: "Небольшие ливни",
  81: "Ливни",
  82: "Сильные ливни",
  85: "Небольшие снегопады",
  86: "Сильные снегопады",
  95: "Гроза",
  96: "Гроза с градом",
  99: "Сильная гроза с градом",
};

export const WeatherPage: React.FC = () => {
  const [city, setCity] = useState("");
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleGetWeather = async () => {
    const trimmedCity = city.trim();
    if (!trimmedCity) {
      setResult("Введите название города!");
      return;
    }

    setLoading(true);
    setResult("Загрузка...");

    try {
      const geoResponse = await fetch(
        `${GEO_API}?name=${encodeURIComponent(
          trimmedCity
        )}&count=1&language=ru&format=json`
      );
      if (!geoResponse.ok) {
        throw new Error("Geocoding request failed");
      }
      const geoData = await geoResponse.json();
      const location = geoData.results && geoData.results[0];

      if (!location) {
        setResult("Город не найден.");
        return;
      }

      const { latitude, longitude, name, country } = location;
      const weatherResponse = await fetch(
        `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
      );
      if (!weatherResponse.ok) {
        throw new Error("Weather request failed");
      }

      const weatherData = await weatherResponse.json();
      const weather = weatherData.current_weather;

      if (!weather) {
        setResult("Нет данных о погоде.");
        return;
      }

      const description =
        weatherCodeDescriptions[weather.weathercode] || "Описание недоступно";
      const locationTitle = country ? `${name}, ${country}` : name;

      setResult(
        `<h3>${locationTitle}</h3>
      <p>Температура: ${weather.temperature}°C</p>
      <p>Скорость ветра: ${weather.windspeed} км/ч</p>
      <p>Описание: ${description}</p>`
      );
    } catch {
      setResult("Ошибка при получении данных.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>Погода в вашем городе</h1>
      <p className="description">
        Узнайте текущую температуру и краткое описание погоды в любом городе
        мира.
      </p>
      <div className="container">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleGetWeather();
          }}
        >
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Введите город"
          />
          <button type="submit" disabled={loading}>
            Узнать погоду
          </button>
        </form>
        <div
          id="weatherResult"
          className="result-box"
          dangerouslySetInnerHTML={{ __html: result }}
        />
      </div>
    </>
  );
};

