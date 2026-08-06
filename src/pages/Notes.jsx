import { films } from "../data/films";

const CATEGORIES = [
  "Looks",
  "Materials",
  "Color",
  "Styling",
  "Movement",
  "Setting",
  "Music",
  "Camera",
  "Era",
  "Designer References",
  "Themes",
];

export default function Notes() {
  const watched = films.filter((f) => f.status === "watched");

  return (
    <main className="page">
      <div className="page__header">
        <h1 className="page__title">Notes</h1>
        <p className="page__subtitle">
          Observations, references, and learnings from each screening.
        </p>
      </div>

      {watched.length === 0 ? (
        <div className="empty-state">
          <p>Notes will appear here after the first screening. ✦</p>
        </div>
      ) : (
        <div className="notes-list">
          {watched.map((film) => (
            <section key={film.id} className="notes-entry">
              <h2 className="notes-entry__title">{film.title}</h2>
              <div className="notes-entry__categories">
                {CATEGORIES.map((cat) => (
                  <div key={cat} className="notes-entry__category">
                    <h3 className="notes-entry__category-name">{cat}</h3>
                    <p className="notes-entry__placeholder">—</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
