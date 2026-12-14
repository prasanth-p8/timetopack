export default function Arrows({ step, label }) {
  return (
    <div className="arrows">
      <button type="button" aria-label={`Previous ${label}`} onClick={() => step(-1)}>←</button>
      <button type="button" aria-label={`Next ${label}`} onClick={() => step(1)}>→</button>
    </div>
  );
}
