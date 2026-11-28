import React, { useState } from 'react';

const image = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85';

export default function BeforeAfter() {
  const [position, setPosition] = useState(52);
  return (
    <section className="before-after section-pad" id="before-after" aria-labelledby="compare-title">
      <div className="eyebrow"><span />04 / THE FINISHING TOUCH</div>
      <div className="compare-heading">
        <h2 id="compare-title">One frame.<br/><em>Two moods.</em></h2>
        <p>Explore the difference a considered visual treatment can make. Drag the control to move between a neutral image and a cinematic grade.</p>
      </div>
      <div className="compare-stage" style={{'--split': position + '%'}}>
        <img className="compare-base" src={image} alt="Landscape image with a neutral, natural treatment" loading="lazy" />
        <div className="compare-treated">
          <img src={image} alt="" aria-hidden="true" loading="lazy" />
        </div>
        <span className="compare-label compare-label-before">CINEMATIC GRADE</span>
        <span className="compare-label compare-label-after">NATURAL</span>
        <span className="compare-divider" aria-hidden="true"><i /></span>
        <input
          className="compare-range"
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Compare natural and cinematic image treatment"
        />
      </div>
      <div className="compare-caption"><span>DRAG TO COMPARE</span><span>{position}% / 100%</span></div>
    </section>
  );
}
