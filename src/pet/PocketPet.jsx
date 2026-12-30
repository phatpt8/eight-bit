import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'gatsby';
import { FoundationProvider } from 'agentic-design/react';
import { Apple, Heart, Sparkles, Stethoscope, Trash2 } from 'lucide-react';
import foundationTokens from '../foundation.tokens.json';
import { LanguageSelect, translate, useLocale } from '../i18n/locale';
import { PETS, ACTION_COOLDOWN, ROAM_PERIODS, advance, care, careReason, checkpoint, isNight, lifeStage, newPet, nourishment, petMood, resting } from './petLogic.mjs';
import { openPetStore } from './petStorage.mjs';
import PetArt from './PetArt';
import PetHabitat from './PetHabitat';
import '../App.css';
import '../builder/builder.css';
import './pet.css';

function PixelPoop() {
  return <svg viewBox="0 0 12 10" shapeRendering="crispEdges" aria-hidden="true"><path fill="#8b5f49" d="M5 0h3v2h1v2h2v2h1v3h-1v1H1V9H0V6h1V4h2V3h2z" /><path fill="#bc8867" d="M3 4h6v1H3zM2 7h8v1H2z" /><path fill="#fbe9c7" d="M3 6h1v1H3zm5 0h1v1H8z" /></svg>;
}
function Stat({ label, value, icon }) {
  return <div className="pet-stat"><div><span>{icon} {label}</span><b>{Math.round(value)}%</b></div><div className="pet-stat-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}><span style={{ width:`${value}%` }} /></div></div>;
}
function RoamingPet({ stage, seed, children }) {
  // Match the wall-clock phase used to place each mess in the simulation.
  const [started] = useState(() => Date.now());
  const delay = -((started + (seed >>> 0)) % ROAM_PERIODS[stage]);
  return <div className={`pet-roamer roam-${stage}`} style={{ animationDelay:`${delay}ms` }}>{children}</div>;
}
function PocketPetContent({ store }) {
  const { locale, t } = useLocale();
  const [book, setBook] = useState(store.initial);
  const [storageAvailable, setStorageAvailable] = useState(store.mode !== 'memory');
  const [choosing, setChoosing] = useState(!store.initial.selected);
  const [challenge, setChallenge] = useState('steady');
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
  const mood = displayPet ? petMood(displayPet, sleeping) : 'happy';
  const stage = displayPet ? lifeStage(displayPet, now) : 'young';
  const stageName = { young:'Young', grown:'Grown-up', old:'Old' };
  const surpriseText = { snack:'A burst of energy made your friend hungry!', mess:'Oops, your friend made a little mess!', bored:'Your friend found a toy and wants to play!', happy:'A happy surprise brightened their day!' };
  const recentSurprise = displayPet?.lastSurprise && now - displayPet.lastSurprise.at < 30 * 60000 ? displayPet.lastSurprise : null;
  const moodText = { sick:'A little under the weather!', dirty:'My home needs cleaning!', hungry:'A snack, please?', thirsty:species?.id === 'dolphin' ? 'A fish, please?' : 'A drink, please?', sad:'I feel a little sad.', bored:'Want to play?', sleeping:'Zzz... resting!', happy:'Happy to see you!' };
  useEffect(() => { document.title = `${translate(locale, 'Pocket pet')} | Eight Bit Wallpaper Lab`; }, [locale]);
  const updateBook = useCallback(async (change) => {
    const saved = await store.update(change);
    setBook(saved); setStorageAvailable(store.mode !== 'memory');
    return saved;
  }, [store]);
  useEffect(() => {
    if (!book.selected) return undefined;
    let nextCheckpoint = Date.now() + 5 * 60000;
    const tick = () => {
      const timestamp = Date.now(); setNow(timestamp);
      if (timestamp >= nextCheckpoint) {
        void updateBook((previous) => checkpoint(previous, timestamp));
        nextCheckpoint = timestamp + 5 * 60000;
      }
    };
    const timer = window.setInterval(tick, 1000);
    const onVisible = () => { if (document.visibilityState === 'visible') tick(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', onVisible); };
  }, [book.selected, updateBook]);
  useEffect(() => {
    let active = true;
    const unsubscribe = store.subscribe(() => {
      store.read().then((saved) => { if (active) { setBook(saved); setNow(Date.now()); } }).catch(() => { if (active) setStorageAvailable(false); });
    });
    return () => { active = false; unsubscribe(); };
  }, [store]);
  useEffect(() => () => clearTimeout(reactionTimer.current), []);
  const choose = async (type) => {
    const timestamp = Date.now();
    await updateBook((previous) => {
      const saved = checkpoint(previous, timestamp);
      return { selected:type.id, pets:{ ...saved.pets, [type.id]:saved.pets[type.id] ? advance(saved.pets[type.id], type, timestamp) : newPet(timestamp, challenge, Math.floor(timestamp / 1000) ^ type.id.charCodeAt(0)) } };
    });
    setNow(timestamp); setChoosing(false); setReaction('hello'); setReactionNumber((value) => value + 1); setMessage('');
    requestAnimationFrame(() => roomRef.current?.focus());
    clearTimeout(reactionTimer.current); reactionTimer.current = setTimeout(() => setReaction(''), 2400);
  };
  const sayHello = () => {
    if (sleeping) { setMessage('Shh... your friend is resting.'); return; }
    setReaction('hello'); setReactionNumber((value) => value + 1); setMessage('Hello, friend!');
    clearTimeout(reactionTimer.current); reactionTimer.current = setTimeout(() => setReaction(''), 2400);
  };
  const careFor = async (action) => {
    if (!species || !displayPet) return;
    const timestamp = Date.now();
    let blocked = null;
    await updateBook((previous) => {
      const current = previous.pets[species.id] ?? newPet(timestamp);
      blocked = careReason(advance(current, species, timestamp), action, timestamp);
      return blocked ? previous : { ...previous, pets:{ ...previous.pets, [species.id]:care(current, species, action, timestamp) } };
    });
    if (blocked) { setNow(timestamp); setMessage(blocked); return; }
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
        <fieldset className="pet-challenge-picker"><legend>{t('Choose a challenge')}</legend><p>{t('Pick the pace for a new friend. You can change it later.')}</p><div className="challenge-options">{[
          { id:'gentle', name:'Gentle', description:'More time between care and fewer surprises.' },
          { id:'steady', name:'Steady', description:'A little care and a few surprises.' },
          { id:'lively', name:'Lively', description:'More care and more surprises!' },
        ].map((level) => <label key={level.id} className={`challenge-option ${challenge === level.id ? 'selected' : ''}`}><input type="radio" name="pet-challenge" value={level.id} checked={challenge === level.id} onChange={() => setChallenge(level.id)} /><span><b>{t(level.name)}</b><small>{t(level.description)}</small></span></label>)}</div><small>{t('Friends you have already met keep their own challenge.')}</small></fieldset>
        <div className="pet-options">{PETS.map((item) => <button key={item.id} type="button" className="pet-option" onClick={() => choose(item)}><span className={`pet-option-art pet-option-${item.id}`}><PetArt type={item.id} /></span><span><b>{t(item.label)}</b><small>{t(item.habit)}</small></span><span className="pet-option-arrow" aria-hidden="true">↗</span>{book.pets[item.id] && <span className="pet-visited">{t('Your friend')}</span>}</button>)}</div>
      </section> : <div className="pet-workspace">
        <section ref={roomRef} tabIndex={-1} className="pet-playroom" aria-label={t('Your pet’s home')}>
          <div className="pet-room-bar"><span><i /> {night ? t('NIGHTTIME') : t('DAYTIME')}</span><button type="button" onClick={() => { setChoosing(true); setMessage(''); requestAnimationFrame(() => chooserRef.current?.focus()); }}>{t('Meet another pet')} ↗</button></div>
          <div className={`pet-scene habitat-${species.id} ${night ? 'night' : 'day'} ${sleeping ? 'sleeping' : ''} mood-${mood} reaction-${reaction}`}>
            <PetHabitat type={species.id} />
            <div className="pet-night-overlay" aria-hidden="true" />
            <div className="pet-speech" aria-live="polite">{t(moodText[mood])}</div>
            <RoamingPet key={`${species.id}-${stage}-${sleeping || displayPet.sick}`} stage={stage} seed={displayPet.eventSeed}><button type="button" key={species.id} className={`pet-sprite-wrap pet-type-${species.id} stage-${stage}`} aria-label={t('Say hello to your pet')} onClick={sayHello}><span key={`effect-${reactionNumber}`} className="pet-effect" aria-hidden="true">{reaction === 'feed' ? '✦ ♡' : reaction === 'clean' ? '✧ ✦' : reaction === 'medicine' ? '✚ ♡' : '♡ ✦'}</span><span className="pet-growth"><PetArt key={reactionNumber} type={species.id} className="pet-sprite" sleeping={sleeping} mood={mood} stage={stage} /></span><span className="pet-mood-mark" aria-hidden="true">{({ sick:'✚', dirty:'✦', hungry:'🍽', thirsty:'💧', sad:'…', bored:'♪' })[mood]}</span>{sleeping && <span className="sleep-z" aria-hidden="true">z z z</span>}</button></RoamingPet>
            {displayPet.poop > 0 && <div className="pet-poops" aria-label={t('Your pet needs cleaning')}>{displayPet.poopSpots.map((position, index) => <span key={index} style={{ left:`${position}%` }} aria-hidden="true"><PixelPoop /></span>)}</div>}
          </div>
          <div className="pet-room-foot"><div><span>{t('YOUR LITTLE FRIEND')}</span><h2>{t(species.label)} <span aria-hidden="true">♡</span></h2><span className="pet-stage-badge">{t(stageName[stage])}</span></div><p>{t(species.habit)}</p></div>
        </section>
        <aside className="pet-dashboard" aria-label={t('Pet care')}>
          <div className="pet-card-title"><span>✦ {t('CARE CORNER')}</span><h2>{t('How are they feeling?')}</h2><p>{t('Every friend has their own rhythm. Check in whenever you can!')}</p></div>
          <div className="pet-life"><div><span>{t('Life stage')}</span><strong>{t(stageName[stage])}</strong></div><p>{stage === 'young' ? t('Grows up after 3 days together.') : stage === 'grown' ? t('Becomes old after 10 days together.') : t('A cherished old friend, here to stay.')}</p></div>
          <label className="pet-challenge-control"><span>{t('Challenge')}</span><select value={displayPet.challenge || 'steady'} onChange={(event) => { const level = event.target.value; const timestamp = Date.now(); void updateBook((previous) => { const current = previous.pets[species.id]; if (!current) return previous; return { ...previous, pets:{ ...previous.pets, [species.id]:{ ...advance(current, species, timestamp), challenge:level } } }; }); setNow(timestamp); }}><option value="gentle">{t('Gentle')}</option><option value="steady">{t('Steady')}</option><option value="lively">{t('Lively')}</option></select></label>
          {recentSurprise && <p className="pet-surprise" role="status"><b>✦ {t('Surprise!')}</b> {t(surpriseText[recentSurprise.kind])}</p>}
          <div className="pet-stats"><div><Stat label={t('Food & hydration')} value={nourishment(displayPet)} icon="◕" /><small className="pet-stat-hint">{t('Shows the lower of food and water.')}</small></div><Stat label={t('Energy')} value={displayPet.energy} icon="☀" /><Stat label={t('Happiness')} value={displayPet.joy} icon="♡" /></div>
          <div className="pet-needs"><div><span>{t('Home')}</span><strong>{displayPet.poop ? `${displayPet.poop} × 💩` : `✦ ${t('Clean')}`}</strong></div><div><span>{t('Health')}</span><strong>{displayPet.sick ? t('Needs care') : t('Feeling good')}</strong></div><div><span>{t('Rest')}</span><strong>{sleeping ? t('Sleeping') : t('Awake')}</strong></div></div>
          <div className="pet-food-hint"><span>🍽</span><div><b>{t('Favorite food')}</b><small>{t(species.food)}</small></div></div>
          <h3>{t('Care for your friend')}</h3>
          <div className="pet-actions">{[
            { id:'feed', label:species.id === 'dolphin' ? 'Food' : 'Food & water', Icon:Apple }, { id:'clean', label:'Clean up', Icon:Trash2 },
            { id:'play', label:'Play', Icon:Sparkles }, { id:'medicine', label:'Medicine', Icon:Stethoscope },
          ].map(({ id, label, Icon }) => {
            const reason = careReason(displayPet, id, now);
            return <button key={id} type="button" disabled={!!reason} onClick={() => careFor(id)}><span><Icon size={17} />{t(label)}</span>{reason && <small>{t(reason)}{reason === 'A little rest first' && ` · ${Math.ceil(((displayPet.lastActions?.[id] ?? 0) + ACTION_COOLDOWN[id] - now) / 1000)}s`}</small>}</button>;
          })}</div>
          <p className="pet-response" role="status">{message ? t(message) : t('Tap an action to care for your pet.')}</p>
          <p className="pet-kind-note"><Heart size={13} aria-hidden="true" /> {t('Your friends will be here when you return.')}</p>
        </aside>
      </div>}
      <p className="pet-storage-info">{t('Pet progress is saved in this browser on this device. Clearing site data or using private browsing can remove it.')}</p>
    </section><footer><span>© 2026 EIGHTBIT LAB</span><span>{t('A LITTLE FRIEND FOR YOU')}</span><span>✦ ♡ ✦</span></footer>
  </FoundationProvider>;
}

export default function PocketPet() {
  const { t } = useLocale();
  const [store, setStore] = useState(null);
  useEffect(() => {
    let active = true, opened;
    openPetStore().then((value) => { if (active) { opened = value; setStore(value); } else value.close(); });
    return () => { active = false; opened?.close(); };
  }, []);
  return store ? <PocketPetContent store={store} /> : <main className="app-shell pet-loading" role="status">{t('Loading your pocket pet…')}</main>;
}
