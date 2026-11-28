import React, { useState } from 'react';
import './preview-two.css';

const media = {
  epic: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1800&q=90',
  warrior: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=90',
  couple: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
  film: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85',
  camera: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
  portrait: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=90',
  tree: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1500&q=90',
  light: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1500&q=90',
  stairs: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1500&q=90',
  eye: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=700&q=85',
  crew: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85'
};
const directions = [
  {id:'a', name:'A. Cinematic Infinity', mood:'Immersive · Bold · Premium'},
  {id:'b', name:'B. The Creative Frame', mood:'Artistic · Elegant · Expressive'},
  {id:'c', name:'C. The Modern Studio', mood:'Minimal · Modern · Interactive'}
];
function Brand(){return <a className="p2-brand" href="#p2-home"><span className="p2-mark">M<span>132</span></span><i/> <span>MAP132<br/>STUDIOS</span></a>}
function A(){return <div className="p2-site p2-a" id="p2-home">
  <header className="p2-nav"><Brand/><nav><a href="#p2-a-work">Home</a><a href="#p2-a-work">Portfolio</a><a href="#p2-a-services">Services</a><a href="#p2-a-about">About</a><a href="#p2-a-show">Showreel</a><a className="p2-cta" href="#p2-a-contact">Let’s Create</a></nav><button className="p2-menu" aria-label="Menu">☰</button></header>
  <section className="p2-a-hero" style={{backgroundImage:'linear-gradient(90deg,#080604 0%,#080604a8 43%,transparent 100%),linear-gradient(0deg,#080604 0%,transparent 45%),url('+media.warrior+')'}}>
    <div className="p2-a-copy"><small>A CREATIVE STUDIO FOR CINEMATIC EXCELLENCE</small><h1>Turn Ideas<br/>Into<br/><em>Timeless Stories</em></h1><p>A Creative Studio for<br/>Cinematic Excellence</p><a className="p2-play" href="#p2-a-show">▶ <span>Watch Showreel</span></a></div>
  </section>
  <section className="p2-section" id="p2-a-work"><div className="p2-section-head"><div><small>OUR PORTFOLIO</small><h2>Visual Stories That Inspire</h2></div><a href="#p2-a-work">Explore All →</a></div><div className="p2-a-gallery"><img src={media.epic}/><img src={media.couple}/><img src={media.crew}/></div></section>
  <section className="p2-section" id="p2-a-services"><div className="p2-section-head"><div><small>OUR SERVICES</small><h2>Crafting Excellence</h2></div></div><div className="p2-a-services">{[['▣','Video Editing'],['▧','Film Trailers'],['♧','Wedding Films'],['✧','Advertisements']].map(x=><article><b>{x[0]}</b><span>{x[1]}</span></article>)}</div></section>
  <section className="p2-a-about" id="p2-a-about"><div><small>ABOUT MAP132 STUDIOS</small><h2>A creative studio driven by passion, precision and perfection.</h2><a className="p2-outline" href="#p2-a-contact">Explore More →</a></div><img src={media.camera}/></section>
  <footer className="p2-footer" id="p2-a-contact"><span>Let’s Create Something Extraordinary</span><span>◎　◎　◉</span></footer>
</div>}
function B(){return <div className="p2-site p2-b" id="p2-home">
  <header className="p2-nav"><Brand/><nav><a href="#p2-b-home">Home</a><a href="#p2-b-work">Portfolio</a><a href="#p2-b-services">Services</a><a href="#p2-b-about">About</a><a className="p2-cta" href="#p2-b-contact">Create</a></nav><button className="p2-menu" aria-label="Menu">☰</button></header>
  <section className="p2-b-hero" id="p2-b-home" style={{backgroundImage:'linear-gradient(90deg,#090604 0%,#090604b8 45%,#09060422 100%),url('+media.portrait+')'}}>
    <div className="p2-b-copy"><small>A CREATIVE STUDIO</small><h1>Beyond<br/><em>Ordinary</em></h1><p>Where Creativity<br/>Meets Cinematic Brilliance</p><a className="p2-play" href="#p2-b-show">▶ <span>Watch Showreel</span></a></div>
  </section>
  <div className="p2-stats"><div><b>100+</b><span>Projects</span></div><div><b>5+</b><span>Years of Excellence</span></div><div><b>∞</b><span>Creativity</span></div></div>
  <section className="p2-section" id="p2-b-services"><div className="p2-section-head"><div><small>OUR SERVICES</small><h2>Designed for Visionaries</h2></div><a href="#p2-b-contact">Explore All Services →</a></div><div className="p2-b-cards"><article><img src={media.camera}/><span>Video Editing</span><small>Craft Perfect Stories</small></article><article><img src={media.film}/><span>Trailers & Teasers</span><small>Build the Hype</small></article><article><img src={media.couple}/><span>Wedding Films</span><small>Capture Forever</small></article><article><img src={media.light}/><span>Brand Ads</span><small>Grow Your Brand</small></article></div></section>
  <section className="p2-b-story" id="p2-b-show"><div><h2>Stories. Frames. Emotions.</h2><p>We don't just create videos,<br/>we create experiences.</p><a className="p2-outline" href="#p2-b-contact">▶　Watch Showreel</a></div><img src={media.stairs}/></section>
  <footer className="p2-footer" id="p2-b-contact"><span>MAP132 STUDIOS · Where Creativity Meets Excellence</span><span>Let’s Create Together ↗</span></footer>
</div>}
function C(){return <div className="p2-site p2-c" id="p2-home">
  <header className="p2-nav"><button className="p2-menu" aria-label="Menu">☰</button><Brand/><nav><a href="#p2-c-home">Home</a><a href="#p2-c-work">Portfolio</a><a href="#p2-c-services">Services</a><a href="#p2-c-about">About</a><a className="p2-cta" href="#p2-c-contact">Contact</a></nav></header>
  <section className="p2-c-hero" id="p2-c-home" style={{backgroundImage:'linear-gradient(90deg,#050505 0%,#050505 35%,#05050555 70%),url('+media.light+')'}}><div><h1>Create.<br/><em>Bigger.</em></h1><p>A Creative Studio for<br/>Films, Brands & Beyond</p><a className="p2-play" href="#p2-c-work">▶ <span>Play Reel</span></a></div><aside>01<br/>02<br/>03</aside></section>
  <section className="p2-c-gallery" id="p2-c-work"><img src={media.eye}/><img src={media.crew}/><img src={media.epic}/></section>
  <section className="p2-c-services" id="p2-c-services"><div><small>WHAT WE DO</small><h2>Creative Services</h2><ol><li>Video Editing</li><li>Film Trailers</li><li>Wedding Films</li><li>Brand Promotions</li></ol></div><img src={media.portrait}/></section>
  <section className="p2-c-contact" id="p2-c-contact"><small>LET’S CREATE TOGETHER</small><h2>Share your ideas.<br/>We’ll bring them to life.</h2><a className="p2-cta" href="mailto:hello@map132studios.com">Contact Us →</a></section>
  <footer className="p2-footer" id="p2-c-about"><span>MAP132 STUDIOS</span><span>Where Creativity Meets Excellence</span></footer>
</div>}
export default function PreviewTwo(){const [active,setActive]=useState('a');return <main className="p2-preview"><div className="p2-switcher"><div className="p2-switch-title"><b>MAP132 STUDIOS</b><span>PREVIEW 2 · ORIGINAL DESIGN DIRECTIONS</span></div><div className="p2-tabs" role="tablist" aria-label="Design direction">{directions.map(d=><button role="tab" aria-selected={active===d.id} className={active===d.id?'active':''} onClick={()=>setActive(d.id)} key={d.id}><b>{d.name}</b><small>{d.mood}</small></button>)}</div><div className="p2-note">Select a design direction to preview the complete responsive website. Original concept structure and visual language retained.</div></div><div className="p2-viewport">{active==='a'?<A/>:active==='b'?<B/>:<C/>}</div></main>}
