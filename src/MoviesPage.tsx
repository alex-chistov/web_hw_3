import React, { useState } from "react";

const apiUrl = "https://www.omdbapi.com/?apikey=5746a168&s=";

export const MoviesPage: React.FC = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [movies, setMovies] = useState<
    { Title: string; Year: string; Poster: string; imdbID: string }[]
  >([]);

  const searchMovies = async () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setError("Введите название фильма!");
      setMovies([]);
      return;
    }

    setLoading(true);
    setError(null);
    setMovies([]);

    try {
      const res = await fetch(apiUrl + encodeURIComponent(trimmed));
      const data = await res.json();

      if (data.Search && data.Search.length) {
        setMovies(data.Search);
      } else {
        setError("Фильмы не найдены.");
      }
    } catch {
      setError("Ошибка загрузки данных.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>Библиотека фильмов</h1>
      <p className="description">
        Найдите информацию о фильмах по названию (указывайте название на
        английском языке), используя открытый API OMDb.
      </p>
      <div className="container">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void searchMovies();
          }}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Введите название фильма"
          />
          <button type="submit" disabled={loading}>
            Искать
          </button>
        </form>

        {loading && <div id="moviesList">Загрузка...</div>}
        {!loading && error && <div id="moviesList">{error}</div>}

        {!loading && !error && (
          <div id="moviesList">
            {movies.map((m) => (
              <div key={m.imdbID} className="movie">
                <img src={m.Poster} alt={m.Title} />
                <h3>{m.Title}</h3>
                <p>{m.Year}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

