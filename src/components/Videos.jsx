import { useEffect, useRef, useState } from 'react';
import { track } from '../analytics.js';
import { VIDEOS } from '../data.js';
import useCarousel from '../useCarousel.js';
import Arrows from './Arrows.jsx';

// Pop-up player. Nothing is loaded from Instagram until a visitor opens a video,
// and closing it removes the player, which also stops the sound.
function Player({ v, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);

  return (
    <dialog ref={ref} className="player" aria-label={v.b} onCancel={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="player-in">
        <div className="player-top">
          <b>{v.b}</b>
          <button type="button" aria-label="Close video" onClick={onClose}>✕</button>
        </div>
        {v.video
          ? <video src={v.video} poster={v.img} controls autoPlay playsInline />
          : <iframe src={`${v.url}embed/`} title={v.b} scrolling="no" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />}
        {v.video && <a href={v.url} target="_blank" rel="noopener">Open on Instagram ↗</a>}
      </div>
    </dialog>
  );
}

export default function Videos() {
  const { ref, step, onKeyDown } = useCarousel(18);
  const [open, setOpen] = useState(null);
  const play = (v) => { setOpen(v); track('video_play', { video: v.b }); };

  return (
    <section className="band" id="videos"><div className="wrap">
      <div className="ghead">
        <div><h2>Watch the trip vibes</h2><p className="intro">Reels from our trips. Tap a video to watch it.</p></div>
        <Arrows step={step} label="videos" />
      </div>
      <div className="vids" ref={ref} tabIndex={0} aria-label="Trip videos" onKeyDown={onKeyDown}>
        {VIDEOS.map((v) => {
          const onSite = v.video || !v.linkOnly;
          const card = (
            <>
              <img src={v.img} alt={v.alt} loading="lazy" width="360" height="640" />
              <span className="vt"><b>{v.b}</b>{v.s}<i>{onSite ? 'Play video' : 'Watch on Instagram ↗'}</i></span>
            </>
          );
          return onSite
            ? <button key={v.url} type="button" className="vid" onClick={() => play(v)}>{card}</button>
            : <a key={v.url} className="vid" href={v.url} target="_blank" rel="noopener">{card}</a>;
        })}
      </div>
      {open && <Player v={open} onClose={() => setOpen(null)} />}
    </div></section>
  );
}
