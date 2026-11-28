import React from 'react';

const steps = [
  ['01 / DISCOVER', 'Find the story', 'We listen, ask better questions and define the idea worth bringing to life.'],
  ['02 / CREATE', 'Shape the vision', 'We bring direction, craft and detail together through an intentional creative process.'],
  ['03 / DELIVER', 'Make it matter', 'We refine the work, prepare every final asset and deliver it ready for its audience.']
];

export default function Process() {
  return (
    <section className="process section-pad" id="process">
      <div className="eyebrow"><span />05 / HOW WE WORK</div>
      <div className="process-heading">
        <h2>Thoughtful by<br /><em>process.</em></h2>
        <p>Good work is never an accident. It is a series of considered decisions.</p>
      </div>
      <div className="process-grid">
        {steps.map(([number, title, description]) => (
          <article className="process-step" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
