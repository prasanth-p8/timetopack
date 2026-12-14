import { useEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Strip from './components/Strip.jsx';
import Services from './components/Services.jsx';
import Packages from './components/Packages.jsx';
import Experiences from './components/Experiences.jsx';
import Gallery from './components/Gallery.jsx';
import Videos from './components/Videos.jsx';
import Reviews from './components/Reviews.jsx';
import Why from './components/Why.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { PACKAGES } from './data.js';
import useReveal from './useReveal.js';

export default function App() {
  // Shared between the package cards and the enquiry form:
  // "Book this" pre-selects the trip, and the chosen season is added to the WhatsApp message.
  const [season, setSeason] = useState('reg');
  const [trip, setTrip] = useState(PACKAGES[0].id);
  useReveal();

  // Links like yoursite.com/#packages: jump to the section once React has rendered it.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Strip />
        <Services />
        <Packages season={season} setSeason={setSeason} onPick={setTrip} />
        <Experiences />
        <Gallery />
        <Videos />
        <Reviews />
        <Why />
        <Faq />
        <Contact season={season} trip={trip} setTrip={setTrip} />
      </main>
      <Footer />
    </>
  );
}
