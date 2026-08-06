import { statusLabel } from "../data/films";

export default function FilmCard({ film }) {
  const date = new Date(film.date + "T12:00:00");
  const formatted = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className={`film-card film-card--${film.status}`}>
      <div className="film-card__meta">
        <span className="film-card__date">{formatted}</span>
        <span className={`film-card__status film-card__status--${film.status}`}>
          {statusLabel[film.status]}
        </span>
      </div>
      <h2 className="film-card__title">
        {film.title}{" "}
        <span className="film-card__year">{film.year}</span>
      </h2>
      <p className="film-card__director">Dir. {film.director}</p>
      <p className="film-card__description">{film.description}</p>
      <ul className="film-card__tags">
        {film.tags.map((tag) => (
          <li key={tag} className="film-card__tag">
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
