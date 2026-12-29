import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'gatsby';
import { FoundationProvider } from 'agentic-design/react';
import { Apple, Heart, Sparkles, Stethoscope, Trash2 } from 'lucide-react';
import foundationTokens from '../foundation.tokens.json';
import { LanguageSelect, translate, useLocale } from '../i18n/locale';
import { PETS, STORE_KEY, advance, care, isNight, newPet, readSave, resting } from './petLogic.mjs';
import PetArt from './PetArt';
import '../App.css';
import '../builder/builder.css';
import './pet.css';

const emptyBook = () => ({ selected:null, pets:{} });
function loadBook() {
  try { const raw = window.localStorage.getItem(STORE_KEY); return { book:raw ? readSave(raw) ?? emptyBook() : emptyBook(), available:true }; }
  catch { return { book:emptyBook(), available:false }; }
}
function PixelPoop() {
  return <svg viewBox="0 0 12 10" shapeRendering="crispEdges" aria-hidden="true"><path fill="#8b5f49" d="M5 0h3v2h1v2h2v2h1v3h-1v1H1V9H0V6h1V4h2V3h2z" /><path fill="#bc8867" d="M3 4h6v1H3zM2 7h8v1H2z" /><path fill="#fbe9c7" d="M3 6h1v1H3zm5 0h1v1H8z" /></svg>;
}
function Stat({ label, value, icon }) {
  return <div className="pet-stat"><div><span>{icon} {label}</span><b>{Math.round(value)}%</b></div><div className="pet-stat-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}><span style={{ width:`${value}%` }} /></div></div>;
}
export default function PocketPet() {
  const { locale, t } = useLocale();
  const [initial] = useState(loadBook);
  const [book, setBook] = useState(initial.book);
  const [storageAvailable, setStorageAvailable] = useState(initial.available);
  const [choosing, setChoosing] = useState(!initial.book.selected);
  const [now, setNow] = useState(() => Date.now());
  const [reaction, setReaction] = useState('');
  const [reactionNumber, setReactionNumber] = useState(0);
  const [message, setMessage] = useState('');
  const reactionTimer = useRef(null);
  const roomRef = useRef(null); const chooserRef = useRef(null);
  const species = PETS.find((item) => item.id === book.selected);
  const pet = species ? book.pets[species.id] : null;
  const displayPet = pet ? advance(pet, species, now) : null;
  const sleeping = displayPet ? resting(displayPet, species, now) : false;
  const night = isNight(now);
  useEffect(() => { document.title = `${translate(locale, 'Pocket pet')} | Eight Bit Wallpaper Lab`; }, [locale]);
  useEffect(() => {
    let saved = true;
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify({ version:1, ...book })); }
    catch { saved = false; }
    const notice = window.setTimeout(() => setStorageAvailable(saved), 0);
    return () => window.clearTimeout(notice);
  }, [book]);
  useEffect(() => {
    const timer = window.setInterval(() => {
      const timestamp = Date.now(); setNow(timestamp);
      setBook((previous) => {
        const type = PETS.find((item) => item.id === previous.selected);
        if (!type || !previous.pets[type.id]) return previous;
        return { ...previous, pets:{ ...previous.pets, [type.id]:advance(previous.pets[type.id], type, timestamp) } };
      });
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const onStorage = (event) => { if (event.key !== STORE_KEY || !event.newValue) return; const saved = readSave(event.newValue); if (saved) { setBook(saved); setChoosing(!saved.selected); setNow(Date.now()); } };
    window.addEventListener('storage', onStorage); return () => window.removeEventListener('storage', onStorage);
  }, []);
  useEffect(() => () => clearTimeout(reactionTimer.current), []);
  const choose = (type) => {
    const timestamp = Date.now();
    setBook((previous) => ({ selected:type.id, pets:{ ...previous.pets, [type.id]:previous.pets[type.id] ? advance(previous.pets[type.id], type, timestamp) : newPet(timestamp) } }));
    setNow(timestamp); setChoosing(false); setReaction('hello'); setReactionNumber((value) => value + 1); setMessage('');
    requestAnimationFrame(() => roomRef.current?.focus());
    clearTimeout(reactionTimer.current); reactionTimer.current = setTimeout(() => setReaction(''), 2400);
  };
  const sayHello = () => {
    if (sleeping) { setMessage('Shh... your friend is resting.'); return; }
    setReaction('hello'); setReactionNumber((value) => value + 1); setMessage('Hello, friend!');
    clearTimeout(reactionTimer.current); reactionTimer.current = setTimeout(() => setReaction(''), 2400);
  };
  const act = (action) => {
    if (!species || !displayPet) return;
    if (action === 'clean' && displayPet.poop === 0) { setMessage('All clean already!'); return; }
    if (action === 'medicine' && !displayPet.sick) { setMessage('Your friend is feeling well!'); return; }
    const timestamp = Date.now();
    setBook((previous) => ({ ...previous, pets:{ ...previous.pets, [species.id]:care(previous.pets[species.id], species, action, timestamp) } }));
    setNow(timestamp); setReaction(action); setReactionNumber((value) => value + 1);
    setMessage(({ feed:'Yum! That was tasty.', clean:'Fresh and clean!', play:'That was fun!', medicine:'Feeling better already!' })[action]);
    clearTimeout(reactionTimer.current); reactionTimer.current = setTimeout(() => setReaction(''), 2400);
  };
  return <FoundationProvider as="main" className="app-shell pet-shell" tokens={foundationTokens}>
    <header className="topbar"><Link className="brand" to="/" aria-label={t('Eight Bit home')}><span className="brand-mark">8</span><span>EIGHT<span className="brand-light">BIT</span><small>WALLPAPER LAB</small></span></Link><nav className="builder-nav" aria-label={t('Explore Eight Bit')}><Link to="/">{t('Photo editor')}</Link><Link to="/create/">{t('World builder')}</Link><Link to="/explore/">{t('Space explorer')}</Link><Link to="/pet/" aria-current="page">{t('Pocket pet')}</Link></nav><LanguageSelect /></header>
    <section className="pet-page">
      <div className="pet-heading"><div><div className="pet-overline">✦ {t('A LITTLE FRIEND FOR YOU')}</div><h1>{t('Pocket pet')}<span>!</span></h1><p>{t('A little friend, a little care, and lots of happy moments.')}</p></div><div className="pet-save-note">♡ {storageAvailable ? t('Saved on this device') : t('Saving is unavailable in this browser')}</div></div>
      {choosing ? <section ref={chooserRef} tabIndex={-1} className="pet-chooser" aria-label={t('Choose your pet')}>
        <div className="chooser-intro"><span>01 / {t('MEET YOUR FRIENDS')}</span><h2>{t('Who would you like to meet?')}</h2><p>{t('Pick a friend to care for. You can visit the others anytime!')}</p></div>
        <div className="pet-options">{PETS.map((item) => <button key={item.id} type="button" className="pet-option" onClick={() => choose(item)}><span className={`pet-option-art pet-option-${item.id}`}><PetArt type={item.id} /></span><span><b>{t(item.label)}</b><small>{t(item.habit)}</small></span><span className="pet-option-arrow" aria-hidden="true">↗</span>{book.pets[item.id] && <span className="pet-visited">{t('Your friend')}</span>}</button>)}</div>
      </section> : <div className="pet-workspace">
        <section ref={roomRef} tabIndex={-1} className="pet-playroom" aria-label={t('Your pet’s home')}>
          <div className="pet-room-bar"><span><i /> {night ? t('NIGHTTIME') : t('DAYTIME')}</span><button type="button" onClick={() => { setChoosing(true); setMessage(''); requestAnimationFrame(() => chooserRef.current?.focus()); }}>{t('Meet another pet')} ↗</button></div>
          <div className={`pet-scene ${night ? 'night' : 'day'} ${sleeping ? 'sleeping' : ''} reaction-${reaction}`}>
            <div className="pet-sky" aria-hidden="true"><div className="pet-sunmoon" /><div className="pet-cloud cloud-one" /><div className="pet-cloud cloud-two" /><div className="pet-sky-star star-one">✦</div><div className="pet-sky-star star-two">✧</div><div className="pet-sky-star star-three">✦</div></div>
            <div className="pet-hill hill-back" aria-hidden="true" /><div className="pet-hill hill-front" aria-hidden="true" />
            <div className="pet-room-plant plant-left" aria-hidden="true">✿</div><div className="pet-room-plant plant-right" aria-hidden="true">✿</div>
            <div className="pet-speech" aria-live="polite">{sleeping ? t('Zzz... resting!') : displayPet.sick ? t('A little under the weather!') : displayPet.food < 35 ? t('A snack, please?') : displayPet.joy < 35 ? t('Want to play?') : t('Happy to see you!')}</div>
            <button type="button" key={species.id} className={`pet-sprite-wrap pet-type-${species.id}`} aria-label={t('Say hello to your pet')} onClick={sayHello}><span key={`effect-${reactionNumber}`} className="pet-effect" aria-hidden="true">{reaction === 'feed' ? '✦ ♡' : reaction === 'clean' ? '✧ ✦' : reaction === 'medicine' ? '✚ ♡' : '♡ ✦'}</span><PetArt key={reactionNumber} type={species.id} className="pet-sprite" sleeping={sleeping} />{sleeping && <span className="sleep-z" aria-hidden="true">z z z</span>}</button>
            {displayPet.poop > 0 && <div className="pet-poops" aria-label={t('Your pet needs cleaning')}>{Array.from({ length:displayPet.poop }, (_, index) => <span key={index} aria-hidden="true"><PixelPoop /></span>)}</div>}
          </div>
          <div className="pet-room-foot"><div><span>{t('YOUR LITTLE FRIEND')}</span><h2>{t(species.label)} <span aria-hidden="true">♡</span></h2></div><p>{t(species.habit)}</p></div>
        </section>
        <aside className="pet-dashboard" aria-label={t('Pet care')}>
          <div className="pet-card-title"><span>✦ {t('CARE CORNER')}</span><h2>{t('How are they feeling?')}</h2><p>{t('Every friend has their own rhythm. Check in whenever you can!')}</p></div>
          <div className="pet-stats"><Stat label={t('Fullness')} value={displayPet.food} icon="◕" /><Stat label={t('Energy')} value={displayPet.energy} icon="☀" /><Stat label={t('Happiness')} value={displayPet.joy} icon="♡" /></div>
          <div className="pet-needs"><div><span>{t('Home')}</span><strong>{displayPet.poop ? `${displayPet.poop} × 💩` : `✦ ${t('Clean')}`}</strong></div><div><span>{t('Health')}</span><strong>{displayPet.sick ? t('Needs care') : t('Feeling good')}</strong></div><div><span>{t('Rest')}</span><strong>{sleeping ? t('Sleeping') : t('Awake')}</strong></div></div>
          <div className="pet-food-hint"><span>🍽</span><div><b>{t('Favorite food')}</b><small>{t(species.food)}</small></div></div>
          <h3>{t('Care for your friend')}</h3>
          <div className="pet-actions"><button type="button" onClick={() => act('feed')}><Apple size={17} />{t('Feed')}</button><button type="button" onClick={() => act('clean')}><Trash2 size={17} />{t('Clean up')}</button><button type="button" onClick={() => act('play')}><Sparkles size={17} />{t('Play')}</button><button type="button" onClick={() => act('medicine')}><Stethoscope size={17} />{t('Medicine')}</button></div>
          <p className="pet-response" role="status">{message ? t(message) : t('Tap an action to care for your pet.')}</p>
          <p className="pet-kind-note"><Heart size={13} aria-hidden="true" /> {t('Your friends will be here when you return.')}</p>
        </aside>
      </div>}
      <p className="pet-storage-info">{t('Pet progress is saved in this browser on this device. Clearing site data or using private browsing can remove it.')}</p>
    </section><footer><span>© 2026 EIGHTBIT LAB</span><span>{t('A LITTLE FRIEND FOR YOU')}</span><span>✦ ♡ ✦</span></footer>
  </FoundationProvider>;
}
