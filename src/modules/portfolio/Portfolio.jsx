import React, { useState } from 'react';
const projects=[
 {id:'01',kind:'FILM',type:'FILM & TRAILER',title:'The Last Kingdom',image:'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85'},
 {id:'02',kind:'BRAND',type:'BRAND FILM',title:'A New Perspective',image:'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1100&q=85'},
 {id:'03',kind:'WEDDING',type:'WEDDING FILM',title:'Forever, In Frame',image:'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85'}
];
export default function Portfolio(){
 const [filter,setFilter]=useState('ALL');
 const items=projects.filter(p=>filter==='ALL'||p.kind===filter);
 return <section className="work section-pad" id="work"><div className="section-heading"><div><div className="eyebrow"><span/>02 / SELECTED WORK</div><h2>Made to <em>move.</em></h2></div><div className="filters" aria-label="Filter projects">{['ALL','FILM','BRAND','WEDDING'].map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)} aria-pressed={filter===f}>{f}</button>)}</div></div>
 <div className="project-grid">{items.map((p,i)=><article className={'project-card '+(i===0?'project-tall':'')} key={p.id}><div className="project-image"><img src={p.image} alt={p.title} loading="lazy"/><span className="project-arrow">↗</span></div><div className="project-meta"><span>{p.id} / {p.type}</span><h3>{p.title}</h3></div></article>)}</div>
 <p className="work-note">A selection of stories, experiments and visual explorations.</p></section>;
}