export default function Footer() {
  return (
    <footer><div className="wrap">
      <img src="img/logo-220.webp" alt="Time To Pack" width="440" height="224" style={{ height: 48, width: 'auto', background: '#fdf8ee', borderRadius: 10, padding: '4px 8px' }} />
      <span suppressHydrationWarning>© {new Date().getFullYear()} Time To Pack · Affordable trips, premium experiences</span>
      <span>Pondicherry · Kerala · Andaman · and beyond</span>
    </div></footer>
  );
}
