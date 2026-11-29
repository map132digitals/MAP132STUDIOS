import React, { useState } from 'react';

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const links = [['Work', '#work'], ['Services', '#services'], ['Showreel', '#showreel'], ['Process', '#process'], ['Studio', '#studio'], ['Contact', '#contact']];
  return (
    <header className="topbar">
      <a className="wordmark" href="#home" aria-label="MAP132 STUDIOS home"><span className="mark">M<span>132</span></span><i /><span className="wordmark-name">STUDIOS</span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}><i /><i /></button>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Start a project <span>↗</span></a>
      </nav>
    </header>
  );
}
