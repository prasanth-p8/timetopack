const ICONS = {
  pondy: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><path d="M20 40 L22 14 H30 L32 40Z" fill="var(--teal)" /><rect x="21" y="10" width="10" height="6" rx="1" fill="var(--coral)" /></>,
  globe: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><circle cx="26" cy="26" r="13" fill="none" stroke="var(--teal)" strokeWidth="3" /><path d="M13 26 H39 M26 13 C19 20 19 32 26 39 C33 32 33 20 26 13" stroke="var(--teal)" strokeWidth="2.5" fill="none" /></>,
  plane: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><path d="M12 30 L40 18 L42 22 L30 28 L28 38 L24 39 L24 30 L16 33Z" fill="var(--teal)" /></>,
  group: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><circle cx="19" cy="22" r="5" fill="var(--teal)" /><circle cx="33" cy="22" r="5" fill="var(--coral)" /><path d="M10 38 C11 30 27 30 28 38Z" fill="var(--teal)" /><path d="M24 38 C25 30 41 30 42 38Z" fill="var(--coral)" /></>,
};

const SERVICES = [
  { icon: 'pondy', h: 'Pondicherry sightseeing', p: 'Our home turf: White Town, beaches, Auroville and the backwaters, with local guides who know it best.' },
  { icon: 'globe', h: 'Domestic & international', p: 'Kerala, Andaman and beyond, planned end to end with packages for every budget.' },
  { icon: 'plane', h: 'Flights, hotels, activities', p: 'Bookings handled for you, from room stays to boating, kayaking and evenings out.' },
  { icon: 'group', h: 'Group & celebration trips', p: 'Friends, families, college gangs and Christmas or New Year getaways, with photography included.' },
];

export default function Services() {
  return (
    <section className="band"><div className="wrap">
      <h2>One team for the whole trip</h2>
      <p className="intro">Tell us where, when and how many. We handle the stay, the ride, the activities and the photos, so your group just turns up and enjoys it.</p>
      <div className="svc">
        {SERVICES.map((s) => (
          <article key={s.h}>
            <svg viewBox="0 0 52 52" aria-hidden="true">{ICONS[s.icon]}</svg>
            <h3>{s.h}</h3><p>{s.p}</p>
          </article>
        ))}
      </div>
    </div></section>
  );
}
