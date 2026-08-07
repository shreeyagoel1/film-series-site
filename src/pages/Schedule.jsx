import { useState } from "react";
import { films, eras } from "../data/films";
import FilmCard from "../components/FilmCard";

export default function Schedule() {
  const [activeEra, setActiveEra] = useState(eras[0].id);

  const activeEraData = eras.find((e) => e.id === activeEra);
  const activeFilms = films
    .filter((f) => f.era === activeEra)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <main className="page">
      <div className="page__header">
        <h1 className="page__title">Schedule</h1>
        <p className="page__subtitle">
          26 designers across 25 weeks — roughly chronological, with one double-feature night.
          Wednesdays from September 2026 to March 2027.
        </p>
      </div>

      <div className="schedule-tabs">
        {eras.map((era) => {
          const count = films.filter((f) => f.era === era.id).length;
          if (count === 0) return null;
          return (
            <button
              key={era.id}
              className={`schedule-tab${activeEra === era.id ? " schedule-tab--active" : ""}`}
              onClick={() => setActiveEra(era.id)}
            >
              <span className="schedule-tab__label">{era.label}</span>
              <span className="schedule-tab__years">{era.years}</span>
            </button>
          );
        })}
      </div>

      <section className="era-section">
        <div className="era-section__tab-header">
          <h2 className="era-section__label">{activeEraData.label}</h2>
          <span className="era-section__years">{activeEraData.years}</span>
          <span className="era-section__count">{activeFilms.length} {activeFilms.length === 1 ? "screening" : "screenings"}</span>
        </div>
        <div className="schedule">
          {activeFilms.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      </section>
    </main>
  );
}
