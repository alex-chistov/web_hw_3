import React, { useState } from "react";
import { WeatherPage } from "./WeatherPage";
import { MoviesPage } from "./MoviesPage";
import { AdvicesPage } from "./AdvicesPage";

type Tab = "weather" | "movies" | "advices";

export const App: React.FC = () => {
  const [tab, setTab] = useState<Tab>("weather");

  return (
    <>
      <nav>
        <button onClick={() => setTab("weather")}>Погода</button>
        <button onClick={() => setTab("movies")}>Фильмы</button>
        <button onClick={() => setTab("advices")}>Советы</button>
      </nav>
      <main>
        {tab === "weather" && <WeatherPage />}
        {tab === "movies" && <MoviesPage />}
        {tab === "advices" && <AdvicesPage />}
      </main>
    </>
  );
};
