import React, { useEffect, useState } from 'react';
import { Link } from 'gatsby';
import { FoundationProvider } from 'agentic-design/react';
import foundationTokens from '../foundation.tokens.json';
import '../App.css';
import '../builder/builder.css';
import './explorer.css';
import { LanguageSelect, translate, useLocale } from '../i18n/locale';

const PLANETS = [
  { name: 'Mercury', color: '#b8a69d', detail: '#817c80', size: 9, facts: ['Mercury is the closest planet to the Sun.', 'A year on Mercury lasts just 88 Earth days!', 'Mercury has lots of craters, like our Moon.'] },
  { name: 'Venus', color: '#eabf85', detail: '#c98c71', size: 12, facts: ['Venus is the hottest planet in our solar system.', 'Venus is wrapped in thick clouds.', 'Venus has no moons.'] },
  { name: 'Earth', color: '#6cb9dd', detail: '#80c69b', size: 13, facts: ['Earth is our home, with liquid water on its surface.', 'Earth has one Moon.', 'Our atmosphere helps protect us from many meteoroids.'] },
  { name: 'Mars', color: '#db8e78', detail: '#ad665f', size: 10, facts: ['Mars is red because of rusty minerals in its dust.', 'Mars has two small moons, Phobos and Deimos.', 'Robots called rovers explore the surface of Mars.'] },
  { name: 'Jupiter', color: '#e6b694', detail: '#bd806b', size: 22, facts: ['Jupiter is the largest planet in our solar system.', 'Jupiter’s Great Red Spot is a giant storm.', 'Jupiter has a moon called Ganymede that is bigger than Mercury.'] },
  { name: 'Saturn', color: '#eed39e', detail: '#c9a778', size: 19, facts: ['Saturn’s rings are made of pieces of ice and rock.', 'A year on Saturn lasts about 29 Earth years.', 'Saturn’s moon Titan has lakes of liquid methane.'] },
  { name: 'Uranus', color: '#a5dcdf', detail: '#79bec9', size: 15, facts: ['Uranus spins on its side as it travels around the Sun.', 'Uranus has rings, too!', 'Only one spacecraft, Voyager 2, has visited Uranus.'] },
  { name: 'Neptune', color: '#6d96cf', detail: '#536fae', size: 15, facts: ['Neptune is the planet farthest from the Sun.', 'Neptune has some of the fastest winds in the solar system.', 'Neptune was discovered with the help of mathematics.'] },
];
// Each planet has a small question pool; each round draws one from every pool.
const QUIZ = [
  [
    { question: 'Which planet is closest to the Sun?', choices: ['Mercury', 'Mars', 'Neptune'], answer: 'Mercury', fact: 'Mercury is the first planet from the Sun.' },
    { question: 'How long is a year on Mercury?', choices: ['88 Earth days', 'One Earth day', '100 Earth years'], answer: '88 Earth days', fact: 'Mercury goes around the Sun in 88 Earth days.' },
  ],
  [
    { question: 'Which planet is the hottest?', choices: ['Venus', 'Earth', 'Neptune'], answer: 'Venus', fact: 'Venus is the hottest planet in our solar system.' },
    { question: 'What surrounds Venus?', choices: ['Thick clouds', 'A giant ocean', 'A forest'], answer: 'Thick clouds', fact: 'Venus is wrapped in thick clouds.' },
  ],
  [
    { question: 'Which planet is our home?', choices: ['Earth', 'Mars', 'Saturn'], answer: 'Earth', fact: 'Earth is our home planet.' },
    { question: 'How many moons does Earth have?', choices: ['One', 'Two', 'Zero'], answer: 'One', fact: 'Earth has one Moon.' },
  ],
  [
    { question: 'Which planet is called the Red Planet?', choices: ['Earth', 'Mars', 'Venus'], answer: 'Mars', fact: 'Rusty minerals in its dust give Mars its red color.' },
    { question: 'What explores the surface of Mars?', choices: ['Robot rovers', 'Sailing boats', 'Submarines'], answer: 'Robot rovers', fact: 'Robot rovers explore the surface of Mars.' },
  ],
  [
    { question: 'Which is the largest planet?', choices: ['Jupiter', 'Earth', 'Mercury'], answer: 'Jupiter', fact: 'Jupiter is the largest planet in our solar system.' },
    { question: 'What is Jupiter’s Great Red Spot?', choices: ['A giant storm', 'A lake of paint', 'A mountain'], answer: 'A giant storm', fact: 'Jupiter’s Great Red Spot is a giant storm.' },
  ],
  [
    { question: 'What are Saturn’s rings mostly made of?', choices: ['Flowers and leaves', 'Ice and rock', 'Fluffy clouds'], answer: 'Ice and rock', fact: 'Saturn’s rings are made of pieces of ice and rock.' },
    { question: 'Which planet has a moon named Titan?', choices: ['Saturn', 'Mercury', 'Venus'], answer: 'Saturn', fact: 'Titan is one of Saturn’s moons.' },
  ],
  [
    { question: 'Which planet spins on its side?', choices: ['Uranus', 'Earth', 'Mars'], answer: 'Uranus', fact: 'Uranus spins on its side as it travels around the Sun.' },
    { question: 'Which spacecraft visited Uranus?', choices: ['Voyager 2', 'A school bus', 'A sailing ship'], answer: 'Voyager 2', fact: 'Voyager 2 is the only spacecraft to have visited Uranus.' },
  ],
  [
    { question: 'Which planet is farthest from the Sun?', choices: ['Venus', 'Earth', 'Neptune'], answer: 'Neptune', fact: 'Neptune is the eighth planet from the Sun.' },
    { question: 'What is the weather on Neptune known for?', choices: ['Very fast winds', 'Warm rainbows', 'Gentle ocean waves'], answer: 'Very fast winds', fact: 'Neptune has some of the fastest winds in the solar system.' },
  ],
];
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function makeQuiz() {
  return shuffle(QUIZ.map((pool) => {
    const question = pool[Math.floor(Math.random() * pool.length)];
    return { ...question, choices: shuffle(question.choices) };
  }));
}
const CENTER = { x: 460, y: 233 };
// The diagram is deliberately slowed down and compressed to fit on screen.
function planetPosition(index, time) {
  const radius = 52 + index * 46;
  const angle = -2.7 + index * 1.74 + time * (0.055 / (1 + index * 0.28));
  return { x: CENTER.x + Math.cos(angle) * radius, y: CENTER.y + Math.sin(angle) * radius * 0.48 };
}

function PixelPlanet({ planet, position, selected, onVisit, t }) {
  const r = planet.size;
  return <g transform={`translate(${position.x} ${position.y})`} onClick={onVisit} style={{ cursor: 'pointer' }}>
    {selected && <circle r={r + 9} fill="none" stroke="#b4f7e3" strokeWidth="2" strokeDasharray="3 4" />}
    {planet.name === 'Saturn' && <><rect x={-r-13} y="-3" width={2*r+26} height="7" fill="#b68f7f" /><rect x={-r-9} y="-2" width={2*r+18} height="3" fill="#f5deb1" /></>}
    <path d={`M ${-r+5} ${-r} H ${r-5} V ${-r+5} H ${r} V ${r-5} H ${r-5} V ${r} H ${-r+5} V ${r-5} H ${-r} V ${-r+5} H ${-r+5} Z`} fill={planet.color} />
    <rect x={-r+5} y={-3} width={Math.max(5, r)} height="5" fill={planet.detail} opacity=".8" />
    <rect x="3" y={Math.max(3, r/2)} width={Math.max(4, r/2)} height="4" fill={planet.detail} opacity=".7" />
    {planet.name === 'Earth' && <rect x="-4" y="-12" width="8" height="8" fill={planet.detail} />}
    {planet.name === 'Jupiter' && <><rect x={-r+4} y="-14" width={r*2-8} height="5" fill={planet.detail} opacity=".65" /><rect x={-r+4} y="12" width={r*2-8} height="4" fill={planet.detail} opacity=".65" /></>}
    <text y={-r-7} textAnchor="middle" fill="#eef9f4" stroke="#102139" strokeWidth="3" paintOrder="stroke" fontSize="10" fontWeight="700">{t(planet.name)}</text>
    <circle r={Math.max(r+10, 22)} fill="transparent" />
  </g>;
}
function Astronaut({ position }) {
  return <g className="explorer-astronaut" style={{ transform: `translate(${position.x}px, ${position.y}px)`, pointerEvents: 'none' }}>
    <path d="M -9 18 L -13 26 L -7 23 L -4 28 L -1 19 M 3 19 L 6 27 L 9 23 L 14 25 L 9 17" fill="#86e3d2" opacity=".8" />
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
function SpaceQuiz({ t }) {
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [finished, setFinished] = useState(false);
  const question = questions[questionIndex];
  const correct = !!question && answer === question.answer;
  const restart = () => { setQuestions(makeQuiz()); setQuestionIndex(0); setAnswer(null); setFinished(false); setStarted(true); };
  const next = () => {
    if (questionIndex === questions.length - 1) setFinished(true);
    else { setQuestionIndex(questionIndex + 1); setAnswer(null); }
  };
  return <section className="space-quiz" aria-label={t("Space explorer quiz")}>
    {!started ? <><div className="quiz-kicker">✦ {t('BONUS MISSION UNLOCKED')}</div><h3>{t("Ready for a space quiz?")}</h3><p>{t("You visited every planet! Try eight surprise questions, one for each planet. There’s no timer, and you can always try again.")}</p><button type="button" className="quiz-primary" onClick={restart}>{t("Start the quiz")}<span aria-hidden="true">→</span></button></> : finished ? <div className="quiz-celebration" role="status">
      <div className="quiz-stars" aria-hidden="true"><span>✦</span><span>★</span><span>✦</span><span>★</span><span>✦</span></div>
      <div className="quiz-badge" aria-hidden="true">★</div><div className="quiz-kicker">{t("MISSION COMPLETE")}</div><h3>{t("You're a space superstar!")}</h3><p>{t("You explored the planets and finished the quiz. Stellar work, explorer!")}</p><button type="button" className="quiz-primary" onClick={restart}>{t("Play again")}<span aria-hidden="true">↻</span></button>
    </div> : <>
      <div className="quiz-kicker">✦ {t('SPACE QUIZ')} · {questionIndex + 1} / {questions.length}</div><h3>{t(question.question)}</h3>
      <div className="quiz-choices" role="group" aria-label={t("Choose an answer")}>{question.choices.map((choice) => <button type="button" key={choice} disabled={correct} className={answer === choice ? (correct ? 'correct' : 'try-again') : ''} onClick={() => setAnswer(choice)}>{t(choice)}</button>)}</div>
      <div className="quiz-feedback" aria-live="polite">{answer && (correct ? `✨ ${t('You got it!')} ${t(question.fact)}` : t('Not quite — give it another try!'))}</div>
      {correct && <button type="button" className="quiz-primary" onClick={next}>{questionIndex === questions.length - 1 ? t('Finish mission') : t('Next question')} <span aria-hidden="true">→</span></button>}
    </>}
  </section>;
}
export default function SpaceExplorer() {
  const { locale, t } = useLocale();
  useEffect(() => { document.title = `${translate(locale, 'Space explorer')} | Eight Bit Wallpaper Lab`; }, [locale]);
  const [current, setCurrent] = useState(-1);
  const [visited, setVisited] = useState([]);
  const [factIndex, setFactIndex] = useState(0);
  const [motion, setMotion] = useState(false);
  const [time, setTime] = useState(0);
  useEffect(() => { setMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  useEffect(() => {
    if (!motion) return undefined;
    const timer = window.setInterval(() => setTime((value) => value + 0.08), 80);
    return () => window.clearInterval(timer);
  }, [motion]);
  const positions = PLANETS.map((_, index) => planetPosition(index, time));
  const astronaut = current < 0 ? { x: 460, y: 297 } : { x: positions[current].x + 25, y: positions[current].y + 27 };
  const visit = (index) => { setCurrent(index); setFactIndex(0); setVisited((previous) => previous.includes(index) ? previous : [...previous, index]); };
  const reset = () => { setCurrent(-1); setVisited([]); setFactIndex(0); };
  const complete = visited.length === PLANETS.length;
  return <FoundationProvider as="main" className="app-shell explorer-shell" tokens={foundationTokens}>
    <header className="topbar"><Link className="brand" to="/" aria-label={t("Eight Bit home")}><span className="brand-mark">8</span><span>EIGHT<span className="brand-light">BIT</span><small>WALLPAPER LAB</small></span></Link><nav className="builder-nav" aria-label={t("Explore Eight Bit")}><Link to="/">{t("Photo editor")}</Link><Link to="/create/">{t("World builder")}</Link><Link to="/explore/" aria-current="page">{t("Space explorer")}</Link><Link to="/pet/">{t("Pocket pet")}</Link></nav><LanguageSelect /></header>
    <section className="explorer-layout">
      <div className="explorer-main"><div className="explorer-kicker"><span>✦ {t('MISSION 01')}</span><span>{t("OUR SOLAR SYSTEM")}</span></div><h1>{t("Ready, space explorer")}<span>?</span></h1><p className="explorer-intro">{t("Guide your astronaut to eight amazing planets. Tap a planet or use the buttons to take off!")}</p>
        <div className={`space-map ${motion ? 'is-moving' : ''}`}><div className="map-head"><span><i />{t("LIVE SOLAR SYSTEM")}</span><button type="button" className="motion-toggle" onClick={() => setMotion(!motion)} aria-pressed={motion}>{motion ? `Ⅱ ${t('Pause motion')}` : `▶ ${t('Play motion')}`}</button></div><svg viewBox="0 0 920 470" role="img" aria-label={t('A pixel art solar system. Eight planets orbit the Sun; use the planet buttons to guide the astronaut. Sizes, distances and speeds are not to scale.')}>
          <rect width="920" height="470" fill="#101f37" />
          {Array.from({ length: 95 }, (_, i) => <rect className={i%9===0?'star-twinkle':''} key={i} x={(i*137+23)%915} y={(i*83+21)%465} width={i%7===0?3:2} height={i%7===0?3:2} fill={i%3===0?'#ead9aa':'#90b5c5'} style={{ animationDelay: `${(i%5)*0.7}s` }} />)}
          <g className="space-comet"><path d="M 61 85 L 105 67 L 80 91 Z" fill="#80bfd0" opacity=".35" /><rect x="99" y="64" width="7" height="7" fill="#e3f7e5" /></g>
          {PLANETS.map((planet, index) => <ellipse key={planet.name} cx={CENTER.x} cy={CENTER.y} rx={52+index*46} ry={(52+index*46)*0.48} fill="none" stroke="#8eb2bc" strokeWidth="1" opacity=".38" strokeDasharray="3 6" />)}
          <g transform={`translate(${CENTER.x} ${CENTER.y})`}><circle r="35" fill="#eaa95b" opacity=".17" /><path d="M -22 -16 H -16 V -22 H 16 V -16 H 22 V 16 H 16 V 22 H -16 V 16 H -22 Z" fill="#f3bb64" /><rect x="-14" y="-14" width="28" height="28" fill="#fbe3a1" /><rect x="-10" y="-10" width="9" height="5" fill="#fff0c1" /></g>
          {PLANETS.map((planet, index) => <PixelPlanet key={planet.name} planet={planet} t={t} position={positions[index]} selected={current===index} onVisit={() => visit(index)} />)}
          <Astronaut position={astronaut} />
        </svg><div className="map-caption">✦ {t('ORBITS, SIZES, DISTANCES & SPEEDS ARE SIMPLIFIED')}</div></div>
        <div className="planet-picker" aria-label={t("Choose a planet")}>{PLANETS.map((planet, index) => <button key={planet.name} type="button" className={current === index ? 'active' : ''} aria-pressed={current === index} onClick={() => visit(index)}><span aria-hidden="true">{visited.includes(index) ? '✦' : String(index + 1).padStart(2, '0')}</span>{t(planet.name)}</button>)}</div>
      </div>
      <aside className="mission-card" aria-label={t('Mission control')}><div className="mission-tag">✦ {t('MISSION CONTROL')}</div><h2>{t(complete ? 'Amazing exploring!' : 'Let’s explore!')}</h2><p>{t("Visit every planet and collect a little space fact along the way.")}</p><div className="mission-progress"><strong>{visited.length} <span>/ 8 {t('planets visited')}</span></strong><div className="progress-track" role="progressbar" aria-label={t("Planets visited")} aria-valuemin={0} aria-valuemax={8} aria-valuenow={visited.length}><span style={{ width: `${visited.length / 8 * 100}%` }} /></div></div>
        {complete && <SpaceQuiz t={t} />}
        <div className="planet-fact" aria-live="polite"><span>{current < 0 ? t('YOUR MISSION') : `${t('PLANET')} ${current + 1} ${t('OF')} 8`}</span><h3>{current < 0 ? t('Hello, astronaut!') : t(PLANETS[current].name)}</h3><p>{t(current < 0 ? 'Our Sun has eight planets. Let’s visit them, starting with the closest one!' : PLANETS[current].facts[factIndex])}</p>{current >= 0 && <button className="more-facts" type="button" onClick={() => setFactIndex((factIndex + 1) % PLANETS[current].facts.length)}>{t("Another fact")}<span aria-hidden="true">↻</span></button>}</div>
        <button className="mission-next" type="button" onClick={() => visit(current < 0 || current === 7 ? 0 : current + 1)}>{current < 0 ? t('Start exploring') : current === 7 ? t('Back to Mercury') : `${t('Next:')} ${t(PLANETS[current + 1].name)}`} <span aria-hidden="true">→</span></button>
        <button className="mission-reset" type="button" onClick={reset}>{t("Start over")}</button><p className="mission-source">{t("Facts checked with")} <a href="https://science.nasa.gov/solar-system/planets/" target="_blank" rel="noreferrer">NASA Science ↗</a></p>
      </aside>
    </section><footer><span>© 2026 EIGHTBIT LAB</span><span>{t("KEEP LOOKING UP")}</span><span>✦ ✦ ✦</span></footer>
  </FoundationProvider>;
}
