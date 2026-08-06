import { statusLabel } from "../data/films";

export default function FilmCard({ film }) {
  const date = new Date(film.date + "T12:00:00");
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className={`film-card film-card--${film.status}`}>
      <div className="film-card__meta">
        <span className="film-card__date">{formattedDate}</span>
        <span className={`film-card__status film-card__status--${film.status}`}>
          {statusLabel[film.status]}
        </span>
      </div>

      <div className="film-card__designer">{film.designer}</div>

      <h2 className="film-card__title">{film.title}</h2>

      <div className="film-card__credits">
        {film.director && <span>Dir. {film.director}</span>}
        {film.director && film.filmYear && <span className="film-card__dot">·</span>}
        {film.filmYear && <span>{film.filmYear}</span>}
        {(film.director || film.filmYear) && (
          <span className="film-card__dot">·</span>
        )}
        <span className="film-card__type">{film.type}</span>
      </div>

      <p className="film-card__description">{film.description}</p>

      {film.watchNote && (
        <p className="film-card__watch-note">
          <span className="film-card__watch-label">Watch</span>
          {film.watchNote}
        </p>
      )}

      {film.supplementary && (
        <p className="film-card__supplementary">
          <span className="film-card__watch-label">Also</span>
          {film.supplementary}
        </p>
      )}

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
