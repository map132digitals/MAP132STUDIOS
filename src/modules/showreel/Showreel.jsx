import React from 'react';

export default function Showreel() {
  return (
    <section className="showreel section-pad" id="showreel" aria-labelledby="showreel-title">
      <div className="eyebrow"><span />03 / THE SHOWREEL</div>
      <div className="showreel-panel">
        <div className="showreel-art" role="img" aria-label="Cinematic abstract light and shadow composition">
          <span className="showreel-orbit" />
          <span className="showreel-frame">MAP132 / VISUAL LANGUAGE</span>
          <span className="showreel-stamp">A STUDY IN<br/>MOTION & FEELING</span>
        </div>
        <div className="showreel-copy">
          <p className="showreel-kicker">A MOVING POINT OF VIEW</p>
          <h2 id="showreel-title">Every frame.<br/><em>A feeling.</em></h2>
          <p>Our studio showreel is being curated. Until then, tell us what you are creating and we’ll share relevant work and direction.</p>
          <a className="text-link" href="mailto:hello@map132studios.com?subject=MAP132%20STUDIOS%20Showreel%20Request">Request the showreel <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}
