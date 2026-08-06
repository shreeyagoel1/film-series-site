// Mood board — replace placeholder tiles with real images as the series progresses.
// Tip: drop images into /public/moodboard/ and reference them as /moodboard/filename.jpg

const placeholders = [
  { id: 1, label: "Silhouettes" },
  { id: 2, label: "Color Palette" },
  { id: 3, label: "Textures & Materials" },
  { id: 4, label: "Set Design" },
  { id: 5, label: "Typography & Credits" },
  { id: 6, label: "Cultural References" },
  { id: 7, label: "Hair & Makeup" },
  { id: 8, label: "Accessories" },
];

export default function Moodboard() {
  return (
    <main className="page">
      <div className="page__header">
        <h1 className="page__title">Mood Board</h1>
        <p className="page__subtitle">
          Visual inspiration, styling details, and references from the series.
        </p>
      </div>
      <div className="moodboard">
        {placeholders.map((tile) => (
          <div key={tile.id} className="moodboard__tile">
            <div className="moodboard__image-placeholder" />
            <span className="moodboard__label">{tile.label}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
