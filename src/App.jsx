import React from 'react';
import PreviewTwo from './PreviewTwo.jsx';
import Navigation from './modules/navigation/Navigation.jsx';
import Hero from './modules/hero/Hero.jsx';
import Portfolio from './modules/portfolio/Portfolio.jsx';
import Services from './modules/services/Services.jsx';
import Process from './modules/process/Process.jsx';
import Showreel from './modules/showreel/Showreel.jsx';
import BeforeAfter from './modules/before-after/BeforeAfter.jsx';
import Studio from './modules/studio/Studio.jsx';
import Contact from './modules/contact/Contact.jsx';
import Footer from './modules/footer/Footer.jsx';

export default function App() {
  if (window.location.pathname.startsWith('/preview-2')) return <PreviewTwo />;
  return (
    <div className="site-shell">
      <Navigation />
      <main>
        <Hero />
        <section className="intro section-pad">
          <div className="eyebrow"><span />01 / OUR POINT OF VIEW</div>
          <div className="intro-grid">
            <h2>Not just what<br />you <em>see.</em><br />What you <em>feel.</em></h2>
            <div className="intro-copy">
              <p className="lead">The best work doesn't ask for attention. It earns a place in memory.</p>
              <p>MAP132 STUDIOS is an independent creative studio bringing together cinematic craft, thoughtful design and technology. We build visual worlds for people with something worth saying.</p>
              <a className="text-link" href="#studio">Discover our approach <span>↗</span></a>
            </div>
          </div>
        </section>
        <Portfolio />
        <Services />
        <Process />
        <Showreel />
        <BeforeAfter />
        <Studio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
