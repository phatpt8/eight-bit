import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'gatsby';
import { FoundationProvider } from 'agentic-design/react';
import { Apple, Heart, Sparkles, Stethoscope, Trash2 } from 'lucide-react';
import foundationTokens from '../foundation.tokens.json';
import { LanguageSelect, translate, useLocale } from '../i18n/locale';
import { PETS, ACTION_COOLDOWN, MESS_LIMIT, ROAM_PERIODS, advance, care, careReason, checkpoint, isNight, lifeStage, newPet, nourishment, petMood, resting, weatherAt } from './petLogic.mjs';
import { openPetStore } from './petStorage.mjs';
import PetArt from './PetArt';
import PetHabitat from './PetHabitat';
import PetShelter from './PetShelter';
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
  const [profileType, setProfileType] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [reaction, setReaction] = useState('');
  const [reactionNumber, setReactionNumber] = useState(0);
  const [message, setMessage] = useState('');
  const reactionTimer = useRef(null);
  const roomRef = useRef(null); const chooserRef = useRef(null); const profileRef = useRef(null);
  const species = PETS.find((item) => item.id === book.selected);
  const pet = species ? book.pets[species.id] : null;
  const displayPet = pet ? advance(pet, species, now) : null;
  const sleeping = displayPet ? resting(displayPet, species, now) : false;
  const night = isNight(now);
  const { season, weather } = weatherAt(now);
  const profile = PETS.find((item) => item.id === profileType);
  const weatherIcon = { Sunny:'☀', Rainy:'☂', Hot:'☀', Windy:'≋', Snowy:'❄', Cloudy:'☁' };
  const mood = displayPet ? petMood(displayPet, sleeping) : 'happy';
  const stage = displayPet ? lifeStage(displayPet, now) : 'young';
  const stageName = { young:'Young', grown:'Grown-up', old:'Old' };
  const surpriseText = { snack:'A burst of energy made your friend hungry!', mess:'Oops, your friend made a little mess!', bored:'Your friend found a toy and wants to play!', happy:'A happy surprise brightened their day!' };
  const recentSurprise = displayPet?.lastSurprise && now - displayPet.lastSurprise.at < 30 * 60000 ? displayPet.lastSurprise : null;
  const moodText = { sick:displayPet?.sickReason === 'mess' ? 'The mess made me feel unwell.' : displayPet?.sickReason === 'weather' ? 'This weather made me feel unwell.' : 'A little under the weather!', dirty:'My home needs cleaning!', hungry:'A snack, please?', thirsty:species?.id === 'dolphin' ? 'A fish, please?' : 'A drink, please?', sad:'I feel a little sad.', bored:'Want to play?', sleeping:'Zzz... resting!', happy:'Happy to see you!' };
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
    setNow(timestamp); setChoosing(false); setProfileType(null); setReaction('hello'); setReactionNumber((value) => value + 1); setMessage('');
    requestAnimationFrame(() => roomRef.current?.focus());
    clearTimeout(reactionTimer.current); reactionTimer.current = setTimeout(() => setReaction(''), 2400);
  };
  const sayHello = () => {
    if (sleeping) { setMessage('Shh... your friend is resting.'); return; }
    setReaction('hello'); setReactionNumber((value) => value + 1); setMessage('Hello, friend!');
    clearTimeout(reactionTimer.current); reactionTimer.current = setTimeout(() => setReaction(''), 2400);
  };
  const toggleShelter = async () => {
    if (!species) return;
    const timestamp = Date.now();
    const saved = await updateBook((previous) => {
      const current = previous.pets[species.id];
      if (!current) return previous;
      const updated = advance(current, species, timestamp);
      return { ...previous, pets:{ ...previous.pets, [species.id]:{ ...updated, sheltered:!updated.sheltered } } };
    });
    setNow(timestamp);
    setMessage(saved.pets[species.id]?.sheltered ? 'Your friend is cozy in the shelter.' : 'Your friend is exploring again.');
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
      {choosing && profile ? <section ref={profileRef} tabIndex={-1} className="pet-profile" aria-label={`${t('Pet profile')}: ${t(profile.label)}`}>
        <button type="button" className="profile-back" onClick={() => { setProfileType(null); requestAnimationFrame(() => chooserRef.current?.focus()); }}>← {t('Back to friends')}</button>
        <div className="profile-layout"><div className={`profile-portrait pet-option-${profile.id}`}><PetArt type={profile.id} stage={book.pets[profile.id] ? lifeStage(book.pets[profile.id], now) : 'young'} /></div>
          <div className="profile-details"><span className="profile-overline">✦ {t('MEET YOUR FRIEND')}</span><h2>{t(profile.label)} <span aria-hidden="true">♡</span></h2><p>{t(profile.habit)}</p>
            <dl className="profile-facts"><div><dt>{t('Favorite food')}</dt><dd>🍽 {t(profile.food)}</dd></div><div><dt>{t('Favorite weather')}</dt><dd>{weatherIcon[profile.favoriteWeather]} {t(profile.favoriteWeather)}</dd></div><div><dt>{t('Tricky weather')}</dt><dd>{weatherIcon[profile.leastWeather]} {t(profile.leastWeather)}</dd></div><div><dt>{t('Rest rhythm')}</dt><dd>{t(profile.id === 'owl' ? 'Most active at night' : 'Enjoys the daytime')}</dd></div><div><dt>{t('Care rhythm')}</dt><dd>{t(profile.hungerHours <= 5 ? 'Likes frequent snacks' : 'Likes a relaxed meal pace')}</dd></div><div><dt>{t('Shelter')}</dt><dd>{t(profile.shelter)}</dd></div><div><dt>{t('Challenge')}</dt><dd>{t(({gentle:'Gentle',steady:'Steady',lively:'Lively'})[book.pets[profile.id]?.challenge || challenge])}</dd></div></dl>
            <p className="profile-tip">{t('In this game, tricky weather can make your friend feel unwell. Clean messes within 45 minutes to help keep them healthy.')}</p>
            <button type="button" className="profile-play" onClick={() => choose(profile)}>{t('Play with this friend')} →</button></div></div>
      </section> : choosing ? <section ref={chooserRef} tabIndex={-1} className="pet-chooser" aria-label={t('Choose your pet')}>
        <div className="chooser-intro"><span>01 / {t('MEET YOUR FRIENDS')}</span><h2>{t('Who would you like to meet?')}</h2><p>{t('Pick a friend to care for. You can visit the others anytime!')}</p></div>
        <fieldset className="pet-challenge-picker"><legend>{t('Choose a challenge')}</legend><p>{t('Pick the pace for a new friend. You can change it later.')}</p><div className="challenge-options">{[
          { id:'gentle', name:'Gentle', description:'More time between care and fewer surprises.' },
          { id:'steady', name:'Steady', description:'A little care and a few surprises.' },
          { id:'lively', name:'Lively', description:'More care and more surprises!' },
        ].map((level) => <label key={level.id} className={`challenge-option ${challenge === level.id ? 'selected' : ''}`}><input type="radio" name="pet-challenge" value={level.id} checked={challenge === level.id} onChange={() => setChallenge(level.id)} /><span><b>{t(level.name)}</b><small>{t(level.description)}</small></span></label>)}</div><small>{t('Friends you have already met keep their own challenge.')}</small></fieldset>
        <div className="pet-options">{PETS.map((item) => <button key={item.id} type="button" className="pet-option" onClick={() => { setProfileType(item.id); requestAnimationFrame(() => profileRef.current?.focus()); }}><span className={`pet-option-art pet-option-${item.id}`}><PetArt type={item.id} /></span><span><b>{t(item.label)}</b><small>{t(item.habit)}</small></span><span className="pet-option-arrow" aria-hidden="true">↗</span>{book.pets[item.id] && <span className="pet-visited">{t('Your friend')}</span>}</button>)}</div>
      </section> : <div className="pet-workspace">
        <section ref={roomRef} tabIndex={-1} className="pet-playroom" aria-label={t('Your pet’s home')}>
          <div className="pet-room-bar"><span><i /> {night ? t('NIGHTTIME') : t('DAYTIME')}</span><button type="button" onClick={() => { setChoosing(true); setMessage(''); requestAnimationFrame(() => chooserRef.current?.focus()); }}>{t('Meet another pet')} ↗</button></div>
          <div className={`pet-scene habitat-${species.id} season-${season.toLowerCase()} ${night ? 'night' : 'day'} ${displayPet.sheltered ? 'pet-sheltered' : ''} ${sleeping ? 'sleeping' : ''} mood-${mood} reaction-${reaction}`}>
            <PetHabitat type={species.id} />
            <div className="pet-night-overlay" aria-hidden="true" />
            <div className="pet-season-tint" aria-hidden="true" />
            {['horse','rabbit','owl'].includes(species.id) && <svg className="pet-season-landscape" viewBox="0 0 640 320" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">{season === 'Winter' ? <path fill="#d9ece4" d="M0 290h75v-5h90v6h110v-7h85v6h120v-5h80v6h80v29H0z" /> : season === 'Autumn' ? <path fill="#dfaa6d" d="M45 278h18v5H45zm115 20h15v5h-15zm240-13h20v5h-20zm145 10h16v5h-16z" /> : season === 'Spring' ? <path fill="#fbe3ae" d="M55 279h7v7h-7zm120 16h7v7h-7zm260-13h7v7h-7zm110 14h7v7h-7z" /> : <path fill="#d9d38c" d="M65 283h20v4H65zm100 13h18v4h-18zm300-12h20v4h-20z" />}</svg>}
            <div className={`pet-weather-effects weather-${weather.toLowerCase()}`} aria-hidden="true">{Array.from({ length:8 }, (_, index) => <i key={index} style={{ left:`${8 + index * 12}%`, animationDelay:`${index * -.47}s` }}>{weather === 'Snowy' ? '✦' : weather === 'Windy' ? '﹏' : weather === 'Cloudy' ? '☁' : weather === 'Hot' ? '﹏' : weather === 'Sunny' ? '✦' : ''}</i>)}</div>
            <PetShelter type={species.id} sheltered={displayPet.sheltered} />
            <div className="pet-weather-badge"><span aria-hidden="true">{weatherIcon[weather]}</span> {t(season)} · {t(weather)}</div>
            <div className="pet-speech" aria-live="polite">{t(moodText[mood])}</div>
            <RoamingPet key={`${species.id}-${stage}-${sleeping || displayPet.sick}-${!!displayPet.sheltered}`} stage={stage} seed={displayPet.eventSeed}><button type="button" key={species.id} className={`pet-sprite-wrap pet-type-${species.id} stage-${stage}`} aria-label={t('Say hello to your pet')} onClick={sayHello}><span key={`effect-${reactionNumber}`} className="pet-effect" aria-hidden="true">{reaction === 'feed' ? '✦ ♡' : reaction === 'clean' ? '✧ ✦' : reaction === 'medicine' ? '✚ ♡' : '♡ ✦'}</span><span className="pet-growth"><PetArt key={reactionNumber} type={species.id} className="pet-sprite" sleeping={sleeping} mood={mood} stage={stage} /></span><span className="pet-mood-mark" aria-hidden="true">{({ sick:'✚', dirty:'✦', hungry:'🍽', thirsty:'💧', sad:'…', bored:'♪' })[mood]}</span>{sleeping && <span className="sleep-z" aria-hidden="true">z z z</span>}</button></RoamingPet>
            <button type="button" className="pet-shelter-toggle" onClick={toggleShelter}><span aria-hidden="true">⌂</span> {displayPet.sheltered ? t('Leave shelter') : t('Go to shelter')}</button>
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
          {displayPet.poop > 0 && <p className="pet-clean-hint">{now < displayPet.messSince + MESS_LIMIT ? <>{t('Clean the mess within')} {Math.ceil((displayPet.messSince + MESS_LIMIT - now) / 60000)} {t('min')}</> : t('This mess needs cleaning now.')}</p>}
          <div className="pet-weather-hint"><span>{weatherIcon[weather]} {t('Weather')}</span><strong>{t(weather)}</strong><small>{weather === species.favoriteWeather ? t('A favorite for this friend!') : weather === species.leastWeather ? t('Tricky weather: check in on your friend.') : t('A comfortable day for your friend.')}</small><small>{t('Seasons change every 7 days; weather changes every 6 hours.')}</small></div>
          <div className="pet-shelter-hint"><div><span>⌂ {t(species.shelter)}</span><strong>{displayPet.sheltered ? t('Inside') : t('Exploring')}</strong></div><small>{t('Shelter lowers the chance of illness from tricky weather. Food and cleanup still matter.')}</small></div>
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
