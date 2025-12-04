import React, { useState } from "react";

const API_BASE = "https://api.adviceslip.com";

export const AdvicesPage: React.FC = () => {
  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [advices, setAdvices] = useState<string[]>([]);

  const fetchSingleAdvice = async (): Promise<string> => {
    const response = await fetch(`${API_BASE}/advice?timestamp=${Date.now()}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();
    const advice = data && data.slip && data.slip.advice;

    if (!advice) {
      throw new Error("Advice is missing in response");
    }

    return advice.trim();
  };

  const fetchAdvices = async (cnt: number): Promise<string[]> => {
    const list: string[] = [];
    const seen = new Set<string>();

    while (list.length < cnt) {
      const advice = await fetchSingleAdvice();
      if (!seen.has(advice)) {
        seen.add(advice);
        list.push(advice);
      }
    }

    return list;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAdvices([]);

    try {
      const advicesList = await fetchAdvices(count);
      setAdvices(advicesList);
    } catch {
      setError("Ошибка при получении данных. Попробуйте позже.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>Полезные советы на сегодня</h1>
      <p className="description">
        Укажите, сколько советов хотите получить, и нажмите кнопку. Каждый совет
        подбирается случайным образом.
      </p>
      <div className="container">
        <form onSubmit={handleSubmit} id="advicesForm">
          <select
            id="advicesCount"
            aria-label="Количество советов"
            value={count}
            onChange={(e) => setCount(Number(e.target.value) || 1)}
          >
            <option value={1}>1 совет</option>
            <option value={2}>2 совета</option>
            <option value={3}>3 совета</option>
            <option value={4}>4 совета</option>
            <option value={5}>5 советов</option>
          </select>
          <button type="submit" id="getAdvices" disabled={loading}>
            Получить советы
          </button>
        </form>

        <div id="advicesResult" className="result-box">
          {loading && "Загрузка..."}
          {!loading && error && error}
          {!loading && !error && advices.length > 0 && (
            <>
              <h3>Подборка советов</h3>
              <ol>
                {advices.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ol>
            </>
          )}
        </div>
      </div>
    </>
  );
};

