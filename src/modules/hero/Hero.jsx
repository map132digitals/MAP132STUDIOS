import React from 'react';
export default function Hero() {
 return <section className="hero" id="home">
  <div className="hero-copy"><div className="eyebrow"><span/>INDEPENDENT CREATIVE STUDIO · INDIA / WORLDWIDE</div>
   <h1>Make it<br/><em>mean</em> something<span className="gold-dot">.</span></h1>
   <div className="hero-bottom"><p>We shape bold ideas into cinematic visuals and meaningful digital experiences. Made with intent. Remembered for a reason.</p><a className="round-link" href="#work" aria-label="Explore selected work">↓</a></div>
  </div>
  <div className="hero-art" role="img" aria-label="Atmospheric cinematic mountain landscape"><div className="art-sun"/><div className="art-caption"><span>FIG. 001 — THE ART OF STORY</span><span>EST. 2026</span></div></div>
  <div className="hero-index"><span>SCROLL TO EXPLORE</span><span>01 / 04</span></div>
 </section>;
}