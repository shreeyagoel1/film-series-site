import { films, eras } from "../data/films";
import FilmCard from "../components/FilmCard";

export default function Schedule() {
  return (
    <main className="page">
      <div className="page__header">
        <h1 className="page__title">Schedule</h1>
        <p className="page__subtitle">
          24 designers across 23 weeks — roughly chronological, with one double-feature night.
          Wednesdays from September 2026 to February 2027.
        </p>
      </div>

      {eras.map((era) => {
        const eraFilms = films
          .filter((f) => f.era === era.id)
          .sort((a, b) => new Date(a.date) - new Date(b.date));
        if (eraFilms.length === 0) return null;

        return (
          <section key={era.id} className="era-section">
            <div className="era-section__header">
              <h2 className="era-section__label">{era.label}</h2>
              <span className="era-section__years">{era.years}</span>
            </div>
            <div className="schedule">
              {eraFilms.map((film) => (
                <FilmCard key={film.id} film={film} />
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
