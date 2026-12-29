import React, { useState } from 'react';
import { Link } from 'gatsby';
import { FoundationProvider } from 'agentic-design/react';
import foundationTokens from '../foundation.tokens.json';
import '../App.css';
import '../builder/builder.css';
import './explorer.css';

const PLANETS = [
  { name: 'Mercury', color: '#b8a69d', detail: '#817c80', size: 12, fact: 'Mercury is the closest planet to the Sun.' },
  { name: 'Venus', color: '#eabf85', detail: '#c98c71', size: 17, fact: 'Venus is the hottest planet in our solar system.' },
  { name: 'Earth', color: '#6cb9dd', detail: '#80c69b', size: 18, fact: 'Earth is our home, and has liquid water on its surface.' },
  { name: 'Mars', color: '#db8e78', detail: '#ad665f', size: 14, fact: 'Mars is called the Red Planet because of rusty dust on its surface.' },
  { name: 'Jupiter', color: '#e6b694', detail: '#bd806b', size: 30, fact: 'Jupiter is the largest planet in our solar system.' },
  { name: 'Saturn', color: '#eed39e', detail: '#c9a778', size: 25, fact: 'Saturn has beautiful rings made mostly of ice and rock.' },
  { name: 'Uranus', color: '#a5dcdf', detail: '#79bec9', size: 21, fact: 'Uranus spins on its side as it travels around the Sun.' },
  { name: 'Neptune', color: '#6d96cf', detail: '#536fae', size: 20, fact: 'Neptune is the planet farthest from the Sun.' },
];
const planetX = (index) => 140 + index * 100;

function PixelPlanet({ planet, index }) {
  const r = planet.size;
  return <g transform={`translate(${planetX(index)} 145)`}>
    {planet.name === 'Saturn' && <><rect x={-r-13} y="-3" width={2*r+26} height="7" fill="#b68f7f" /><rect x={-r-9} y="-2" width={2*r+18} height="3" fill="#f5deb1" /></>}
    <path d={`M ${-r+5} ${-r} H ${r-5} V ${-r+5} H ${r} V ${r-5} H ${r-5} V ${r} H ${-r+5} V ${r-5} H ${-r} V ${-r+5} H ${-r+5} Z`} fill={planet.color} />
    <rect x={-r+5} y={-3} width={Math.max(5, r)} height="5" fill={planet.detail} opacity=".8" />
    <rect x="3" y={Math.max(3, r/2)} width={Math.max(4, r/2)} height="4" fill={planet.detail} opacity=".7" />
    {planet.name === 'Earth' && <rect x="-4" y="-12" width="8" height="8" fill={planet.detail} />}
    {planet.name === 'Jupiter' && <><rect x={-r+4} y="-14" width={r*2-8} height="5" fill={planet.detail} opacity=".65" /><rect x={-r+4} y="12" width={r*2-8} height="4" fill={planet.detail} opacity=".65" /></>}
  </g>;
}
function Astronaut({ index }) {
  const x = index < 0 ? 59 : planetX(index);
  return <g className="explorer-astronaut" style={{ transform: `translate(${x}px, 218px)` }}>
    <rect x="-13" y="-3" width="6" height="13" fill="#90c7d7" />
    <rect x="-10" y="-16" width="20" height="18" fill="#f8f6e8" />
    <rect x="-7" y="-13" width="14" height="9" fill="#58899b" />
    <rect x="-5" y="-11" width="4" height="3" fill="#bce5e4" />
    <rect x="-8" y="2" width="16" height="14" fill="#f8f6e8" />
    <rect x="-3" y="5" width="6" height="4" fill="#e68275" />
    <rect x="-14" y="3" width="6" height="9" fill="#f8f6e8" /><rect x="8" y="3" width="6" height="9" fill="#f8f6e8" />
    <rect x="-8" y="16" width="6" height="6" fill="#a8d1d2" /><rect x="2" y="16" width="6" height="6" fill="#a8d1d2" />
  </g>;
}
export default function SpaceExplorer() {
  const [current, setCurrent] = useState(-1);
  const [visited, setVisited] = useState([]);
  const visit = (index) => { setCurrent(index); setVisited((previous) => previous.includes(index) ? previous : [...previous, index]); };
  const reset = () => { setCurrent(-1); setVisited([]); };
  const complete = visited.length === PLANETS.length;
  return <FoundationProvider as="main" className="app-shell explorer-shell" tokens={foundationTokens}>
    <header className="topbar"><Link className="brand" to="/" aria-label="Eight Bit home"><span className="brand-mark">8</span><span>EIGHT<span className="brand-light">BIT</span><small>WALLPAPER LAB</small></span></Link><nav className="builder-nav" aria-label="Explore Eight Bit"><Link to="/">Photo editor</Link><Link to="/create/">World builder</Link><Link to="/explore/" aria-current="page">Space explorer</Link></nav></header>
    <section className="explorer-layout">
      <div className="explorer-main"><div className="explorer-kicker"><span>✦ MISSION 01</span><span>OUR SOLAR SYSTEM</span></div><h1>Ready, space explorer<span>?</span></h1><p className="explorer-intro">Guide your astronaut to eight amazing planets. Tap a planet or use the buttons to take off!</p>
        <div className="space-map"><svg viewBox="0 0 920 280" role="img" aria-label="A pixel art solar system with the Sun and eight planets in order. Planet sizes and distances are not to scale.">
          <rect width="920" height="280" fill="#172b46" />
          {Array.from({ length: 60 }, (_, i) => <rect key={i} x={(i*137+23)%915} y={(i*83+21)%265} width={i%7===0?3:2} height={i%7===0?3:2} fill={i%3===0?'#ead9aa':'#90b5c5'} />)}
          <path d="M 34 145 H 884" stroke="#7996a8" strokeWidth="2" strokeDasharray="4 8" opacity=".55" />
          <g transform="translate(45 145)"><path d="M -33 -25 H -25 V -33 H 25 V -25 H 33 V 25 H 25 V 33 H -25 V 25 H -33 Z" fill="#f3bb64" /><rect x="-22" y="-22" width="44" height="44" fill="#fbe3a1" /><rect x="-13" y="-17" width="15" height="8" fill="#fff0c1" /></g>
          {PLANETS.map((planet, index) => <PixelPlanet key={planet.name} planet={planet} index={index} />)}
          {PLANETS.map((planet, index) => <text key={planet.name} x={planetX(index)} y="194" textAnchor="middle" fill="#e5eee9" fontSize="12" fontWeight="700">{planet.name}</text>)}
          <text x="45" y="194" textAnchor="middle" fill="#f9e4ae" fontSize="12" fontWeight="700">Sun</text>
          {PLANETS.map((planet, index) => <rect key={planet.name} x={planetX(index)-40} y="105" width="80" height="95" fill="transparent" onClick={() => visit(index)} style={{ cursor: 'pointer' }} />)}
          <Astronaut index={current} />
        </svg><div className="map-caption">✦ PLANET ORDER IS REAL · SIZES &amp; DISTANCES ARE NOT TO SCALE</div></div>
        <div className="planet-picker" aria-label="Choose a planet">{PLANETS.map((planet, index) => <button key={planet.name} type="button" className={current === index ? 'active' : ''} aria-pressed={current === index} onClick={() => visit(index)}><span aria-hidden="true">{visited.includes(index) ? '✦' : String(index + 1).padStart(2, '0')}</span>{planet.name}</button>)}</div>
      </div>
      <aside className="mission-card" aria-label="Mission control"><div className="mission-tag">✦ MISSION CONTROL</div><h2>{complete ? 'Amazing exploring!' : 'Let’s explore!'}</h2><p>Visit every planet and collect a little space fact along the way.</p><div className="mission-progress"><strong>{visited.length} <span>/ 8 planets visited</span></strong><div className="progress-track" role="progressbar" aria-label="Planets visited" aria-valuemin={0} aria-valuemax={8} aria-valuenow={visited.length}><span style={{ width: `${visited.length / 8 * 100}%` }} /></div></div>
        <div className="planet-fact" aria-live="polite"><span>{current < 0 ? 'YOUR MISSION' : `PLANET ${current + 1} OF 8`}</span><h3>{current < 0 ? 'Hello, astronaut!' : PLANETS[current].name}</h3><p>{current < 0 ? 'Our Sun has eight planets. Let’s visit them, starting with the closest one!' : PLANETS[current].fact}</p></div>
        <button className="mission-next" type="button" onClick={() => visit(current < 0 || current === 7 ? 0 : current + 1)}>{current < 0 ? 'Start exploring' : current === 7 ? 'Back to Mercury' : `Next: ${PLANETS[current + 1].name}`} <span aria-hidden="true">→</span></button>
        <button className="mission-reset" type="button" onClick={reset}>Start over</button><p className="mission-source">Facts checked with <a href="https://science.nasa.gov/solar-system/planets/" target="_blank" rel="noreferrer">NASA Science ↗</a></p>
      </aside>
    </section><footer><span>© 2026 EIGHTBIT LAB</span><span>KEEP LOOKING UP</span><span>✦ ✦ ✦</span></footer>
  </FoundationProvider>;
}
