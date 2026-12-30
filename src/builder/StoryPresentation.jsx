import React, { useEffect, useRef, useState } from 'react';
import { HEIGHT, WIDTH, renderScene } from './scene';

export default function StoryPresentation({ story, locale, t, onClose }) {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const dialog = useRef(null); const canvas = useRef(null);
  const page = story.pages[index];
  useEffect(() => {
    dialog.current?.focus();
    const oldOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const fullscreenChanged = () => setFullscreen(document.fullscreenElement === dialog.current);
    document.addEventListener('fullscreenchange', fullscreenChanged);
    return () => { document.body.style.overflow = oldOverflow; document.removeEventListener('fullscreenchange', fullscreenChanged); };
  }, []);
  useEffect(() => {
    const context = canvas.current.getContext('2d'); let frame; let start;
    const draw = (now) => { if (start === undefined) start = now; const phase = page.animated ? (now - start) / 6000 * Math.PI * 2 : 0; renderScene(context, page.landscape, page.characters, phase, null, page.animated && page.thoughts, 0, Infinity, locale); frame = requestAnimationFrame(draw); };
    frame = requestAnimationFrame(draw); return () => cancelAnimationFrame(frame);
  }, [page, locale]);
  const close = async () => { if (document.fullscreenElement === dialog.current) { try { await document.exitFullscreen(); } catch { /* Still close the presentation. */ } } onClose(); };
  const onKeyDown = (event) => {
    if (event.key === 'Escape' && !document.fullscreenElement) { event.preventDefault(); close(); }
    if (event.key === 'ArrowRight') { event.preventDefault(); setIndex((value) => Math.min(story.pages.length - 1, value + 1)); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); setIndex((value) => Math.max(0, value - 1)); }
    if (event.key === 'Tab') {
      const buttons = [...dialog.current.querySelectorAll('button:not(:disabled)')];
      if (event.shiftKey && (document.activeElement === buttons[0] || document.activeElement === dialog.current)) { event.preventDefault(); buttons[buttons.length - 1]?.focus(); }
      else if (!event.shiftKey && document.activeElement === buttons[buttons.length - 1]) { event.preventDefault(); buttons[0]?.focus(); }
    }
  };
  const toggleFullscreen = async () => { try { if (document.fullscreenElement === dialog.current) await document.exitFullscreen(); else await dialog.current?.requestFullscreen(); } catch { /* The presentation still fills the browser. */ } };
  return <div ref={dialog} className="story-presentation" role="dialog" aria-modal="true" aria-label={t('Story presentation')} tabIndex={-1} onKeyDown={onKeyDown}>
    <header><strong>{story.title || t('My story')}</strong><div><button type="button" onClick={toggleFullscreen}>{t(fullscreen ? 'Exit fullscreen' : 'Fullscreen')}</button><button type="button" onClick={close}>{t('Close presentation')} ✕</button></div></header>
    <div className="story-show"><canvas ref={canvas} width={WIDTH} height={HEIGHT} aria-label={`${t('Story illustration')}: ${t('Page')} ${index + 1}`} /><div className="story-show-text" aria-live="polite"><span>{t('Page')} {index + 1} {t('of')} {story.pages.length}</span><p>{page.text || t('Tell your story out loud!')}</p></div></div>
    <nav className="story-show-nav" aria-label={t('Story pages')}><button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0}>← {t('Previous page')}</button><span>{index + 1} / {story.pages.length}</span><button type="button" onClick={() => setIndex(index + 1)} disabled={index === story.pages.length - 1}>{t('Next page')} →</button></nav>
  </div>;
}
