export default function Hero() {
  return (
    <section className="hero" id="top"><div className="wrap">
      <div className="copy">
        <div className="tags"><span>Pondicherry specialists</span><span>Domestic &amp; international</span></div>
        <p className="script">Explore Pondicherry &amp; beyond</p>
        <h1>Pack your bag. We've planned the rest.</h1>
        <p className="lead">Affordable trips with premium experiences: stays, vehicle, mangrove boating and photos, sorted for your group.</p>
        <div className="btns">
          <a className="btn wa" href="#contact">Plan my trip on WhatsApp</a>
          <a className="btn ghost" href="#packages">See packages</a>
        </div>
      </div>
      <figure className="hb">
        <img src="img/hero.jpg" alt="A Time To Pack group sitting together outside a painted heritage shop in Pondicherry" width="640" height="855" fetchPriority="high" />
        <span className="rate"><b>4.9 ★</b> 44 Google reviews</span>
      </figure>
    </div></section>
  );
}
