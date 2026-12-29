import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'gatsby';
import { FoundationProvider } from 'agentic-design/react';
import { GIFEncoder, applyPalette, quantize } from 'gifenc';
import { ArrowDownToLine, Maximize, Minimize, Plus, Trash2 } from 'lucide-react';
import foundationTokens from '../foundation.tokens.json';
import { CATEGORIES, LANDSCAPES, WIDTH, HEIGHT, renderScene, spriteSize, thoughtSpeakerCount } from './scene';
import '../App.css';
import './builder.css';
import { LanguageSelect, translate, useLocale } from '../i18n/locale';

const MAX_SCENE_ITEMS = 20;
const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
const labelFor = (type) => CATEGORIES.flatMap((category) => category.items).find((item) => item.id === type)?.label ?? type;
function download(blob, name) { const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }

export default function Builder() {
  const { locale, t } = useLocale();
  useEffect(() => { document.title = `${translate(locale, 'World builder')} | Eight Bit Wallpaper Lab`; }, [locale]);
  const [landscape, setLandscape] = useState('wheat');
  const [characters, setCharacters] = useState([{ id: 1, type: 'girl', x: 154, y: 145, seed: 1 }, { id: 2, type: 'dog', x: 202, y: 153, seed: 2 }]);
  const [selectedId, setSelectedId] = useState(null);
  const [categoryId, setCategoryId] = useState('characters');
  const [animated, setAnimated] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [thoughts, setThoughts] = useState(true);
  const [thoughtSeed] = useState(() => Math.floor(Math.random() * 10000));
  const [exporting, setExporting] = useState(false);
  const [status, setStatus] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(true);
  const settingsButtonRef = useRef(null); const closeButtonRef = useRef(null);
  const [showFullscreenControl, setShowFullscreenControl] = useState(true);
  const hideControlTimer = useRef(null);
  const canvasRef = useRef(null); const frameRef = useRef(null); const dragRef = useRef(null); const nextId = useRef(3);
  const sceneRef = useRef({ landscape, characters, selectedId, animated, thoughts, locale });
  sceneRef.current = { landscape, characters, selectedId, animated, thoughts, locale };
  const selected = characters.find((item) => item.id === selectedId);
  const category = CATEGORIES.find((item) => item.id === categoryId);
  const speakerCount = animated && thoughts ? thoughtSpeakerCount(characters) : 0;
  // Each turn lasts three seconds; complete six-second scenery cycles for a seamless loop.
  const gifCycles = Math.max(1, Math.ceil(speakerCount / 2));

  useEffect(() => {
    const canvas = canvasRef.current; const ctx = canvas.getContext('2d');
    let raf; let started;
    function draw(now) { if (started === undefined) started = now; const s = sceneRef.current; const phase = s.animated ? ((now - started) / 6000) * Math.PI * 2 : 0; renderScene(ctx, s.landscape, s.characters, phase, s.selectedId, s.animated && s.thoughts, thoughtSeed, Infinity, s.locale); raf = requestAnimationFrame(draw); }
    raf = requestAnimationFrame(draw); return () => cancelAnimationFrame(raf);
  }, [thoughtSeed]);
  useEffect(() => { const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current); document.addEventListener('fullscreenchange', onChange); return () => document.removeEventListener('fullscreenchange', onChange); }, []);
  const revealFullscreenControl = () => {
    setShowFullscreenControl(true);
    clearTimeout(hideControlTimer.current);
    if (document.fullscreenElement === frameRef.current) hideControlTimer.current = setTimeout(() => setShowFullscreenControl(false), 2500);
  };
  useEffect(() => {
    if (fullscreen) revealFullscreenControl();
    else { clearTimeout(hideControlTimer.current); setShowFullscreenControl(true); }
    return () => clearTimeout(hideControlTimer.current);
  }, [fullscreen]);
  const addCharacter = (type) => {
    if (characters.length >= MAX_SCENE_ITEMS) { setStatus(t('Your scene is full. Remove an item to add another.')); return; }
    const id = nextId.current++;
    const flying = ['airplane', 'helicopter', 'balloon', 'bird'].includes(type) || (landscape === 'space' && ['astronaut', 'buzz', 'spaceship', 'rocket', 'station'].includes(type));
    const candidates = (flying ? [45, 65, 85, 105] : [125, 140, 155, 172]).flatMap((y) => [35, 96, 160, 224, 285].map((x) => ({ x, y })));
    const start = candidates.reduce((best, candidate) => {
      const clearance = characters.length ? Math.min(...characters.map((item) => Math.hypot(candidate.x - item.x, candidate.y - item.y))) : Infinity;
      const bias = flying && candidate.y <= 95 ? 8 : 0;
      return clearance + bias > best.score ? { ...candidate, score: clearance + bias } : best;
    }, { x: 160, y: 145, score: -1 });
    const effectClearance = type === 'goku' ? 70 : type === 'godzilla' ? 28 : 0;
    const startX = effectClearance ? Math.min(start.x, WIDTH - spriteSize(type).width / 2 - effectClearance) : start.x;
    setCharacters((previous) => [...previous, { id, type, x: startX, y: start.y, seed: id, ...(type === 'traffic-light' ? { lightOn: true } : {}) }]);
    setSelectedId(id); setStatus(`${t(labelFor(type))} ${t('added. Drag or use the move buttons to place them.')}`);
  };
  const move = (id, x, y) => setCharacters((previous) => previous.map((item) => {
    if (item.id !== id) return item;
    const { width, height } = spriteSize(item.type);
    return { ...item, x: clamp(x, width / 2 + 2, WIDTH - width / 2 - 2), y: clamp(y, height + 4, HEIGHT - 4) };
  }));
  const point = (event) => { const rect = canvasRef.current.getBoundingClientRect(); return { x: (event.clientX - rect.left) / rect.width * WIDTH, y: (event.clientY - rect.top) / rect.height * HEIGHT }; };
  const onPointerDown = (event) => {
    if (event.button !== 0) return; const p = point(event);
    const hit = [...characters].sort((a,b) => b.y-a.y).find((item) => { const { width, height } = spriteSize(item.type); return p.x >= item.x - width / 2 - 4 && p.x <= item.x + width / 2 + 4 && p.y >= item.y - height - 4 && p.y <= item.y + 5; });
    if (!hit) { setSelectedId(null); return; }
    setSelectedId(hit.id); dragRef.current = { id: hit.id, dx: hit.x - p.x, dy: hit.y - p.y }; event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => { if (!dragRef.current) return; const p = point(event); const drag = dragRef.current; move(drag.id, p.x + drag.dx, p.y + drag.dy); };
  const toggleLight = () => setCharacters((previous) => previous.map((item) => item.id === selectedId && item.type === 'traffic-light' ? { ...item, lightOn: !item.lightOn } : item));
  const removeSelected = () => { if (!selected) return; setCharacters((previous) => previous.filter((item) => item.id !== selected.id)); setStatus(`${t(labelFor(selected.type))} ${t('removed.')}`); setSelectedId(null); };
  const renderExport = (phase, thoughtLimit = Infinity) => { const canvas = document.createElement('canvas'); canvas.width = WIDTH; canvas.height = HEIGHT; renderScene(canvas.getContext('2d'), landscape, characters, phase, null, animated && thoughts, thoughtSeed, thoughtLimit, locale); return canvas; };
  const saveStill = () => { const canvas = document.createElement('canvas'); canvas.width = 1920; canvas.height = 1080; const ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = false; ctx.drawImage(renderExport(0), 0, 0, canvas.width, canvas.height); canvas.toBlob((blob) => { if (blob) download(blob, 'pixel-world.png'); else setStatus(t('Could not export the image. Please try again.')); }); };
  const saveGif = async () => {
    if (exporting) return; setExporting(true); setStatus(t('Creating your animation…'));
    try {
      const frames = 50 * gifCycles; const output = document.createElement('canvas'); output.width = 480; output.height = 270; const ctx = output.getContext('2d', { willReadFrequently: true }); ctx.imageSmoothingEnabled = false;
      const gif = GIFEncoder(); let palette;
      for (let i=0; i<frames; i++) {
        ctx.drawImage(renderExport(animated ? i / 50 * Math.PI * 2 : 0, speakerCount), 0, 0, output.width, output.height);
        const rgba = ctx.getImageData(0,0,output.width,output.height).data;
        if (!palette) palette = [...quantize(rgba, 242), [236, 138, 94], [246, 200, 115], [238, 118, 113], [135, 200, 145], [255, 240, 173], [224, 213, 167], [196, 195, 160], [255, 253, 240], [41, 68, 62], [43, 54, 69], [154, 92, 90], [117, 215, 236], [175, 234, 243], [232, 251, 242]];
        gif.writeFrame(applyPalette(rgba, palette), output.width, output.height, { palette: i === 0 ? palette : undefined, delay: 120, repeat: 0 });
        if ((i+1)%12===0) { setStatus(`${t('Creating animation:')} ${i+1} ${t('of')} ${frames} ${t('frames…')}`); await new Promise((resolve) => setTimeout(resolve,0)); }
      }
      gif.finish(); download(new Blob([gif.bytes()], { type:'image/gif' }), 'pixel-world.gif'); setStatus(t('Your GIF is ready.'));
    } catch { setStatus(t('Could not export the GIF. Please try again.')); } finally { setExporting(false); }
  };
  const toggleSettings = (open) => {
    setSettingsOpen(open);
    requestAnimationFrame(() => (open ? closeButtonRef : settingsButtonRef).current?.focus());
  };
  const toggleFullscreen = async () => { try { if (document.fullscreenElement === frameRef.current) await document.exitFullscreen(); else if (frameRef.current?.requestFullscreen) await frameRef.current.requestFullscreen(); else setStatus(t('Fullscreen is not supported in this browser.')); } catch { setStatus(t('Could not open fullscreen. Please try again.')); } };

  return <FoundationProvider as="main" className="app-shell builder-shell" tokens={foundationTokens}>
    <header className="topbar"><Link className="brand" to="/" aria-label={t("Eight Bit home")}><span className="brand-mark">8</span><span>EIGHT<span className="brand-light">BIT</span><small>WALLPAPER LAB</small></span></Link><nav className="builder-nav" aria-label={t("Wallpaper tools")}><Link to="/">{t("Photo editor")}</Link><Link to="/create/" aria-current="page">{t("World builder")}</Link><Link to="/explore/">{t("Space explorer")}</Link><Link to="/pet/">{t("Pocket pet")}</Link></nav><LanguageSelect /></header>
    <section className={`workbench builder-workbench ${settingsOpen ? 'settings-open' : 'settings-closed'}`}>
      <section className="preview-area builder-preview" aria-label={t('Scene preview')}>
        <div className="preview-toolbar"><div><span className="live-dot" />{t("LIVE PREVIEW")}</div><span>{t("DRAG TO ARRANGE")}</span>{!settingsOpen && <button ref={settingsButtonRef} className="settings-toggle" type="button" aria-expanded="false" aria-controls="world-settings" onClick={() => toggleSettings(true)}>{t("SETTINGS")}<span aria-hidden="true">&gt;</span></button>}</div>
        <div className={`canvas-frame ${fullscreen && !showFullscreenControl ? 'controls-idle' : ''}`} ref={frameRef} onPointerMove={revealFullscreenControl} onPointerDown={revealFullscreenControl} onKeyDown={revealFullscreenControl}><canvas ref={canvasRef} width={WIDTH} height={HEIGHT} aria-label={t('Pixel landscape preview. Use item selection and move buttons to position items.')} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { dragRef.current = null; }} onPointerCancel={() => { dragRef.current = null; }} onLostPointerCapture={() => { dragRef.current = null; }} /><button className="fullscreen-button" onClick={toggleFullscreen} aria-label={t(fullscreen ? 'Exit fullscreen' : 'View wallpaper fullscreen')}>{fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}</button></div>
        <div className="preview-foot"><span>{t("YOUR LITTLE WORLD")}</span><span>480 × 270 GIF · {gifCycles * 6} {t('SEC LOOP')}</span></div>
        <div className="preview-intro"><span className="builder-kicker">{t("A LITTLE WORLD, MADE BY YOU ✦")}</span><h1>{t("Make a place")}<br /><em>{t("to get lost in.")}</em></h1><p>{t("Pick a view, invite some friends, and make it yours.")}</p></div>
      </section>
      <div className="settings-panel builder-settings-panel">
        {settingsOpen && <button ref={closeButtonRef} className="panel-close" type="button" aria-controls="world-settings" aria-expanded="true" onClick={() => toggleSettings(false)}>&lt; {t('Close')}</button>}
      <aside id="world-settings" className="builder-settings" aria-label={t('World builder settings')} aria-hidden={!settingsOpen} inert={settingsOpen ? undefined : ''}>
        <div className="builder-panel-title"><div><span className="builder-overline">{t("THE WORLD BUILDER")}</span><h2>{t("Make it yours")}<span>.</span></h2></div><span aria-hidden="true">✳</span></div>
        <fieldset className="builder-group"><legend><span>01</span>{t("Choose a landscape")}</legend><div className="landscape-grid">{LANDSCAPES.map((item) => <button key={item.id} type="button" className={`landscape-option ${landscape === item.id ? 'chosen' : ''}`} aria-pressed={landscape === item.id} onClick={() => setLandscape(item.id)}><span className={`landscape-thumb ${item.id}`} aria-hidden="true"><i /></span><span>{t(item.label)}</span></button>)}</div></fieldset>
        <fieldset className="builder-group"><legend><span>02</span>{t("Add to your world")}</legend>
          <p className="builder-hint">{t("Pick a group, then tap something to add it.")}</p>
          <div className="category-buttons" aria-label={t("Choose an item category")}>{CATEGORIES.map((item) => <button key={item.id} type="button" className={categoryId === item.id ? 'chosen' : ''} aria-pressed={categoryId === item.id} onClick={() => setCategoryId(item.id)}>{t(item.label)}</button>)}</div>
          <div className="character-grid" aria-label={`${t(category.label)}`}>{category.items.map((item) => <button type="button" key={item.id} onClick={() => addCharacter(item.id)}><span aria-hidden="true">{item.emoji}</span><b>{t(item.label)}</b><Plus size={12} aria-hidden="true" /></button>)}</div>
          <small>{t('Add up to')} {MAX_SCENE_ITEMS} {t('items. Drag them around your world!')}</small>
          <small>{t('Try a flower, a sheep, or a cow under a spaceship for a little surprise.')}</small>
        </fieldset>
        <fieldset className="builder-group"><legend><span>03</span>{t("Move or change an item")}</legend>{characters.length === 0 ? <p className="builder-hint">{t("Add something to start your world.")}</p> : <><label htmlFor="scene-character">{t("Pick an item")}</label><select id="scene-character" value={selectedId ?? ''} onChange={(event) => setSelectedId(event.target.value ? Number(event.target.value) : null)}><option value="">{t("Choose an item")}</option>{characters.map((item,index) => <option key={item.id} value={item.id}>{t(labelFor(item.type))} {index + 1}</option>)}</select><div className="move-controls"><button type="button" disabled={!selected} onClick={() => move(selected.id, selected.x - 4, selected.y)} aria-label={t('Move selected item left')}>←</button><button type="button" disabled={!selected} onClick={() => move(selected.id, selected.x, selected.y - 4)} aria-label={t('Move selected item up')}>↑</button><button type="button" disabled={!selected} onClick={() => move(selected.id, selected.x, selected.y + 4)} aria-label={t('Move selected item down')}>↓</button><button type="button" disabled={!selected} onClick={() => move(selected.id, selected.x + 4, selected.y)} aria-label={t('Move selected item right')}>→</button><button type="button" disabled={!selected} onClick={removeSelected} aria-label={t('Remove selected item')}><Trash2 size={15} /></button></div>{selected?.type === 'traffic-light' && <button className="light-toggle" type="button" aria-pressed={selected.lightOn} onClick={toggleLight}>🚦 {t('Light')}: {t(selected.lightOn ? 'On' : 'Off')}</button>}</>}</fieldset>
        <div className="builder-animation"><div><b>{t("Bring it to life")}</b><small>{t("Gentle looping animation")}</small></div><button type="button" className={`builder-switch ${animated ? 'on' : ''}`} aria-label={t("Animate scene")} aria-pressed={animated} onClick={() => setAnimated(!animated)}><span /></button></div>
        <div className="builder-animation"><div><b>{t("Thought bubbles")}</b><small>{t("People share thoughts and animals make sounds")}</small></div><button type="button" className={`builder-switch ${thoughts ? 'on' : ''}`} aria-label={t("Show thought bubbles")} aria-pressed={thoughts} onClick={() => setThoughts(!thoughts)}><span /></button></div>
        <div className="exports builder-exports"><button className="export-main" onClick={saveStill}><ArrowDownToLine size={16}/>{t("Save still")}<span>PNG</span></button><button className="export-gif" onClick={saveGif} disabled={exporting}>{exporting ? t('Creating…') : t('Export loop')} <span>GIF</span></button></div>
        <p className="status" role="status">{status}</p><p className="privacy">{t("Created right here, on your device.")}</p>
      </aside>
      </div>
    </section>
    <footer><span>© 2026 EIGHTBIT LAB</span><span>{t("MAKE SOMETHING THAT FEELS LIKE YOU")}</span><span>✦ ✦ ✦</span></footer>
  </FoundationProvider>;
}
