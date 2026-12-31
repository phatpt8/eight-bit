import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'gatsby';
import { FoundationProvider } from 'agentic-design/react';
import { GIFEncoder, applyPalette, quantize } from 'gifenc';
import { ArrowDownToLine, Maximize, Minimize, Plus, RotateCcw, Trash2 } from 'lucide-react';
import foundationTokens from '../foundation.tokens.json';
import { CATEGORIES, LANDSCAPES, WIDTH, HEIGHT, renderScene, spriteSize, thoughtSpeakerCount } from './scene';
import { CHALLENGES, MAX_PAGES, MAX_TEXT, STORY_STORAGE, blankPage, copyPage, movePage, newStory, readStory, resetPageWorld } from './story.mjs';
import StoryPresentation from './StoryPresentation';
import { LANDSCAPE_GROUPS, landscapeGroupFor } from './landscapes.mjs';
import '../App.css';
import './builder.css';
import { LanguageSelect, translate, useLocale } from '../i18n/locale';

const MAX_SCENE_ITEMS = 20;
const landscapeIds = new Set(LANDSCAPES.map((item) => item.id));
const itemIds = new Set(CATEGORIES.flatMap((category) => category.items.map((item) => item.id)));
const nextFreeId = (items) => { let id = 1; const used = new Set(items.map((item) => item.id)); while (used.has(id)) id++; return id; };
const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
const labelFor = (type) => CATEGORIES.flatMap((category) => category.items).find((item) => item.id === type)?.label ?? type;
function download(blob, name) { const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }

function SceneThumbnail({ landscape }) {
  const ref = useRef(null);
  useEffect(() => { renderScene(ref.current.getContext('2d'), landscape, [], 0, null, false, 0); }, [landscape]);
  return <span className="landscape-thumb scene-thumb" aria-hidden="true"><canvas ref={ref} width={WIDTH} height={HEIGHT} /></span>;
}

export default function Builder() {
  const { locale, t } = useLocale();
  useEffect(() => { document.title = `${translate(locale, 'World builder')} | Eight Bit Playground`; }, [locale]);
  const [initial] = useState(() => {
    const fresh = newStory(); fresh.pages[0].animated = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try { const raw = localStorage.getItem(STORY_STORAGE); if (!raw) return { story: fresh, canSave: true }; const saved = readStory(raw, landscapeIds, itemIds); return saved ? { story: saved, canSave: true } : { story: fresh, canSave: false }; } catch { return { story: fresh, canSave: false }; }
  });
  const [story, setStory] = useState(initial.story);
  const [canSave, setCanSave] = useState(initial.canSave);
  const [storageProblem, setStorageProblem] = useState(!initial.canSave);
  const [pageId, setPageId] = useState(initial.story.pages[0].id);
  const [presenting, setPresenting] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const editorRef = useRef(null); const storySectionRef = useRef(null);
  const [storyStatus, setStoryStatus] = useState('');
  const presentButton = useRef(null); const fileRef = useRef(null);
  const page = story.pages.find((entry) => entry.id === pageId) ?? story.pages[0];
  const pageIndex = story.pages.findIndex((entry) => entry.id === page.id);
  const { landscape, characters, animated, thoughts } = page;
  const updatePage = (update) => setStory((previous) => ({ ...previous, pages: previous.pages.map((entry) => entry.id === page.id ? update(entry) : entry) }));
  const setLandscape = (value) => updatePage((entry) => ({ ...entry, landscape: value }));
  const setCharacters = (value) => updatePage((entry) => ({ ...entry, characters: typeof value === 'function' ? value(entry.characters) : value }));
  const setAnimated = (value) => updatePage((entry) => ({ ...entry, animated: value }));
  const setThoughts = (value) => updatePage((entry) => ({ ...entry, thoughts: value }));
  const [selectedId, setSelectedId] = useState(null);
  const [categoryId, setCategoryId] = useState('characters');
  const [sceneGroupId, setSceneGroupId] = useState(() => landscapeGroupFor(landscape));
  useEffect(() => { setSceneGroupId(landscapeGroupFor(landscape)); }, [page.id, landscape]);
  const storyRef = useRef(story); storyRef.current = story;
  useEffect(() => {
    if (!canSave) return undefined;
    const save = () => { try { localStorage.setItem(STORY_STORAGE, JSON.stringify(storyRef.current)); } catch { setCanSave(false); setStorageProblem(true); } };
    const timer = setTimeout(save, 350); window.addEventListener('pagehide', save);
    return () => { clearTimeout(timer); window.removeEventListener('pagehide', save); save(); };
  }, [story, canSave]);
  const [thoughtSeed] = useState(() => Math.floor(Math.random() * 10000));
  const [exporting, setExporting] = useState(false);
  const [status, setStatus] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(true);
  const settingsButtonRef = useRef(null); const closeButtonRef = useRef(null);
  const [showFullscreenControl, setShowFullscreenControl] = useState(true);
  const hideControlTimer = useRef(null);
  const canvasRef = useRef(null); const frameRef = useRef(null); const dragRef = useRef(null);
  const sceneRef = useRef({ landscape, characters, selectedId, animated, thoughts, locale });
  sceneRef.current = { landscape, characters, selectedId, animated, thoughts, locale };
  const selected = characters.find((item) => item.id === selectedId);
  const category = CATEGORIES.find((item) => item.id === categoryId);
  const sceneGroup = LANDSCAPE_GROUPS.find((group) => group.id === sceneGroupId);
  const landscapeLabel = LANDSCAPES.find((entry) => entry.id === landscape)?.label ?? landscape;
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
    const id = nextFreeId(characters);
    const flying = ['airplane', 'helicopter', 'balloon', 'bird', 'fairy'].includes(type) || (landscape === 'space' && ['astronaut', 'buzz', 'spaceship', 'rocket', 'station'].includes(type));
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
  const resetWorld = () => {
    if (!window.confirm(t('Reset this world to the starting scene? Your story words and other pages will stay.'))) return;
    const animateByDefault = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    dragRef.current = null;
    setSelectedId(null);
    updatePage((entry) => resetPageWorld(entry, animateByDefault));
    setStatus(t('World reset.'));
  };
  const toggleSettings = (open) => {
    setSettingsOpen(open);
    requestAnimationFrame(() => (open ? closeButtonRef : settingsButtonRef).current?.focus());
  };
  const toggleFullscreen = async () => { try { if (document.fullscreenElement === frameRef.current) await document.exitFullscreen(); else if (frameRef.current?.requestFullscreen) await frameRef.current.requestFullscreen(); else setStatus(t('Fullscreen is not supported in this browser.')); } catch { setStatus(t('Could not open fullscreen. Please try again.')); } };

  const openPage = (id) => { setPageId(id); setSelectedId(null); setStatus(''); };
  const addPage = (duplicate = false) => {
    if (story.pages.length >= MAX_PAGES) return;
    const id = nextFreeId(story.pages);
    const next = duplicate ? copyPage(page, id) : { ...blankPage(id), animated: !window.matchMedia('(prefers-reduced-motion: reduce)').matches };
    setStory((previous) => { const pages = [...previous.pages]; pages.splice(pageIndex + 1, 0, next); return { ...previous, pages }; }); openPage(id);
  };
  const deletePage = () => {
    if (story.pages.length < 2 || !window.confirm(t('Delete this page?'))) return;
    const pages = story.pages.filter((entry) => entry.id !== page.id);
    setStory((previous) => ({ ...previous, pages })); openPage(pages[Math.min(pageIndex, pages.length - 1)].id);
  };
  const goToEditor = () => { editorRef.current?.focus({ preventScroll: true }); editorRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };
  const goToStory = () => { setStoryOpen(true); requestAnimationFrame(() => { storySectionRef.current?.querySelector('summary')?.focus({ preventScroll: true }); storySectionRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }); };
  const saveStory = () => download(new Blob([JSON.stringify(story, null, 2)], { type: 'application/json' }), 'my-pixel-story.8bitstory.json');
  const openStory = async (event) => {
    const file = event.target.files?.[0]; event.target.value = ''; if (!file) return;
    try {
      const loaded = file.size <= 256000 ? readStory(await file.text(), landscapeIds, itemIds) : null;
      if (!loaded) { setStoryStatus(t('This story file could not be opened.')); return; }
      if (!window.confirm(t('Open this story and replace the current one?'))) return;
      setStory(loaded); openPage(loaded.pages[0].id); setCanSave(true); setStorageProblem(false); setStoryStatus(t('Story opened.'));
    } catch { setStoryStatus(t('This story file could not be opened.')); }
  };
  return <FoundationProvider as="main" className="app-shell builder-shell" tokens={foundationTokens}>
    <header className="topbar"><Link className="brand" to="/" aria-label={t("Eight Bit home")}><span className="brand-mark">8</span><span>EIGHT<span className="brand-light">BIT</span><small>PLAYGROUND</small></span></Link><nav className="builder-nav" aria-label={t("Explore Eight Bit")}><Link to="/">{t("Photo editor")}</Link><Link to="/create/" aria-current="page">{t("World builder")}</Link><Link to="/explore/">{t("Space explorer")}</Link><Link to="/pet/">{t("Pocket pet")}</Link></nav><LanguageSelect /></header>
    {storageProblem && <p className="story-save-warning" role="status">{t('Autosave is unavailable or your saved story could not be opened. Save a story file to keep your work.')} <button type="button" onClick={goToStory}>{t('Story pages')} ↓</button></p>}
    <section ref={editorRef} tabIndex={-1} aria-label={t('World builder')} className={`workbench builder-workbench ${settingsOpen ? 'settings-open' : 'settings-closed'}`}>
      <section className="preview-area builder-preview" aria-label={t('Scene preview')}>
        <div className="preview-toolbar"><div><span className="live-dot" />{t("LIVE PREVIEW")}</div><span className="builder-drag-hint">{t("DRAG TO ARRANGE")}</span><button type="button" onClick={resetWorld} aria-label={t('Reset world')}><RotateCcw size={13} aria-hidden="true" />{t('RESET')}</button>{!settingsOpen && <button ref={settingsButtonRef} className="settings-toggle" type="button" aria-expanded="false" aria-controls="world-settings" onClick={() => toggleSettings(true)}>{t("SETTINGS")}<span aria-hidden="true">&gt;</span></button>}</div>
        <div className={`canvas-frame ${fullscreen && !showFullscreenControl ? 'controls-idle' : ''}`} ref={frameRef} onPointerMove={revealFullscreenControl} onPointerDown={revealFullscreenControl} onKeyDown={revealFullscreenControl}><canvas ref={canvasRef} width={WIDTH} height={HEIGHT} aria-label={t('Pixel landscape preview. Use item selection and move buttons to position items.')} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { dragRef.current = null; }} onPointerCancel={() => { dragRef.current = null; }} onLostPointerCapture={() => { dragRef.current = null; }} /><button className="fullscreen-button" onClick={toggleFullscreen} aria-label={t(fullscreen ? 'Exit fullscreen' : 'View wallpaper fullscreen')}>{fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}</button></div>
        <div className="preview-foot"><span>{t("YOUR LITTLE WORLD")}</span><span>480 × 270 GIF · {gifCycles * 6} {t('SEC LOOP')}</span></div>
        {(storyOpen || story.pages.length > 1) && <div className="editing-page"><span>{t('Editing story page')} {pageIndex + 1} / {story.pages.length}</span><button type="button" onClick={goToStory}>{t('Story pages')} ↓</button></div>}
        <div className="preview-intro"><span className="builder-kicker">{t("A LITTLE WORLD, MADE BY YOU ✦")}</span><h1>{t("Make a place")}<br /><em>{t("to get lost in.")}</em></h1><p>{t("Pick a view, invite some friends, and make it yours.")}</p></div>
      </section>
      <div className="settings-panel builder-settings-panel">
        {settingsOpen && <button ref={closeButtonRef} className="panel-close" type="button" aria-controls="world-settings" aria-expanded="true" onClick={() => toggleSettings(false)}>&lt; {t('Close')}</button>}
      <aside id="world-settings" className="builder-settings" aria-label={t('World builder settings')} aria-hidden={!settingsOpen} inert={settingsOpen ? undefined : ''}>
        <div className="builder-panel-title"><div><span className="builder-overline">{t("THE WORLD BUILDER")}</span><h2>{t("Make it yours")}<span>.</span></h2></div><span aria-hidden="true">✳</span></div>
        <fieldset className="builder-group"><legend><span>01</span>{t("Choose a story setting")}</legend><p className="builder-hint">{t('Where does your adventure happen?')}</p><div className="scene-group-buttons" role="group" aria-label={t('Choose a setting category')}>{LANDSCAPE_GROUPS.map((group) => <button type="button" key={group.id} aria-pressed={sceneGroupId === group.id} onClick={() => setSceneGroupId(group.id)}><span aria-hidden="true">{group.emoji}</span> {t(group.label)}</button>)}</div><p className="scene-current">{t('Your setting:')} <b>{t(landscapeLabel)}</b></p><div className="landscape-grid">{sceneGroup.scenes.map((item) => <button key={item.id} type="button" className={`landscape-option ${landscape === item.id ? 'chosen' : ''}`} aria-pressed={landscape === item.id} onClick={() => setLandscape(item.id)}><SceneThumbnail landscape={item.id} /><span>{t(item.label)}</span></button>)}</div></fieldset>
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
    <details ref={storySectionRef} className="story-studio" open={storyOpen} onToggle={(event) => setStoryOpen(event.currentTarget.open)}>
      <summary className="story-summary"><span className="story-summary-icon" aria-hidden="true">📖</span><span className="story-summary-copy"><span className="story-eyebrow">{t('WHEN YOU ARE READY')}</span><strong>{t(story.pages.length > 1 || story.title || story.pages.some((entry) => entry.text) ? 'Continue your story' : 'Turn your world into a story')}</strong><span>{t('Make more worlds, add words, and tell your story.')}</span></span><span className="story-summary-action" aria-hidden="true">＋</span></summary>
      <div className="story-content">
      <div className="story-heading"><div><span className="story-eyebrow">{t('YOUR PICTURE BOOK')}</span><h2>{t('Build a story')} <span>✦</span></h2><p>{t('Make a world for every page, then tell your story!')}</p></div><button ref={presentButton} className="story-present" type="button" onClick={() => setPresenting(true)}>▶ {t('Present story')}</button></div>
      <div className="story-details"><label>{t('Story title')}<input maxLength={80} value={story.title} placeholder={t('My story')} onChange={(event) => setStory((previous) => ({ ...previous, title: event.target.value }))} /></label><label>{t('Story idea')}<select value={story.challenge} onChange={(event) => setStory((previous) => ({ ...previous, challenge: event.target.value }))}>{CHALLENGES.map((idea) => <option key={idea.id} value={idea.id}>{t(idea.label)}</option>)}</select></label></div>
      <div className="story-pages-heading"><b>{t('Your pages')}</b><span>{story.pages.length} / {MAX_PAGES}</span></div>
      <ol className="story-pages">{story.pages.map((entry, index) => <li key={entry.id}><button type="button" aria-current={entry.id === page.id ? 'page' : undefined} onClick={() => openPage(entry.id)}><span>{index + 1}</span><b>{t('Page')} {index + 1}</b><small>{entry.text || t('A new adventure')}</small></button></li>)}</ol>
      <p className="story-pages-hint">{t('Choose a page, then edit its world above.')}</p>
      <div className="story-actions"><button type="button" onClick={() => addPage()} disabled={story.pages.length >= MAX_PAGES}>＋ {t('Add page')}</button><button type="button" onClick={() => addPage(true)} disabled={story.pages.length >= MAX_PAGES}>{t('Copy page')}</button><button type="button" onClick={() => setStory((previous) => ({ ...previous, pages: movePage(previous.pages, pageIndex, -1) }))} disabled={pageIndex === 0} aria-label={t('Move page left')}>←</button><button type="button" onClick={() => setStory((previous) => ({ ...previous, pages: movePage(previous.pages, pageIndex, 1) }))} disabled={pageIndex === story.pages.length - 1} aria-label={t('Move page right')}>→</button><button type="button" onClick={deletePage} disabled={story.pages.length === 1}>{t('Delete page')}</button><button type="button" onClick={saveStory}>{t('Save story file')}</button><button type="button" onClick={() => fileRef.current?.click()}>{t('Open story file')}</button><input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={openStory} /></div>
      <div className="story-writing"><label htmlFor="story-page-text">{t('Words for this page')} · {t('Page')} {pageIndex + 1}</label><textarea id="story-page-text" rows="3" maxLength={MAX_TEXT} placeholder={t('Once upon a time…')} value={page.text} onChange={(event) => updatePage((entry) => ({ ...entry, text: event.target.value }))} /><div className="story-writing-foot"><button type="button" onClick={goToEditor}>↑ {t('Edit this world')}</button><small>{page.text.length} / {MAX_TEXT}</small></div></div>
      <p className="story-storage" role="status">{storyStatus && <>{storyStatus} </>}{t(storageProblem ? 'Autosave is unavailable or your saved story could not be opened. Save a story file to keep your work.' : 'Your story is saved in this browser. Save a story file to share it or keep a backup.')}</p>
      </div>
    </details>
    {presenting && <StoryPresentation story={story} locale={locale} t={t} onClose={() => { setPresenting(false); requestAnimationFrame(() => presentButton.current?.focus()); }} />}
    <footer><span>© 2026 EIGHTBIT LAB</span><span>{t("MAKE SOMETHING THAT FEELS LIKE YOU")}</span><span>✦ ✦ ✦</span></footer>
  </FoundationProvider>;
}
