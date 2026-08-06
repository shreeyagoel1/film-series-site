import { films } from "../data/films";
import FilmCard from "../components/FilmCard";

export default function Schedule() {
  const sorted = [...films].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <main className="page">
      <div className="page__header">
        <h1 className="page__title">Schedule</h1>
        <p className="page__subtitle">
          A curated series of fashion documentaries and shows — screened weekly.
        </p>
      </div>
      <div className="schedule">
        {sorted.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </main>
  );
}
