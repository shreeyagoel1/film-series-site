import { useEffect, useState } from "react";
import { moodboardSections, moodboardMeta } from "../data/moodboard";

export default function Moodboard() {
  const [activeId, setActiveId] = useState(moodboardSections[0].id);

  // Highlight the tab for whichever section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    moodboardSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="moodboard-page">

      {/* ── Intro header ── */}
      <div className="moodboard-intro">
        <h1 className="page__title">Mood Board</h1>
        <p className="page__subtitle">
          {moodboardMeta.designer} &mdash; {moodboardMeta.note}
        </p>
      </div>

      {/* ── Sticky category tabs ── */}
      <nav className="moodboard-tabs" aria-label="Moodboard sections">
        {moodboardSections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`moodboard-tab${activeId === s.id ? " moodboard-tab--active" : ""}`}
          >
            <span className="moodboard-tab__num">{s.number}</span>
            {s.label}
          </a>
        ))}
      </nav>

      {/* ── Collage sections ── */}
      {moodboardSections.map((section) => (
        <section key={section.id} id={section.id} className="collage-section">
          <div className="collage-section__header">
            <div className="collage-section__meta">
              <span className="collage-section__num">{section.number}</span>
              <h2 className="collage-section__title">{section.label}</h2>
            </div>
            <p className="collage-section__subtitle">{section.subtitle}</p>
          </div>

          <div className="collage">
            {section.items.map((item, i) => (
              <div
                key={i}
                className="collage__item"
                style={{
                  "--r": `${item.rotate}deg`,
                  width: item.w,
                  marginTop: item.nudge ?? 0,
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.w}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
