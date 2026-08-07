import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Schedule" },
  { to: "/notes", label: "Notes" },
  // { to: "/moodboard", label: "Mood Board" },
];

export default function Nav() {
  const { pathname } = useLocation();

  return (
    <header className="nav">
      <Link to="/" className="nav__wordmark">
        FASHION FILM SERIES
      </Link>
      <nav className="nav__links">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={`nav__link${pathname === to ? " nav__link--active" : ""}`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
