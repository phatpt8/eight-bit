import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Link, withPrefix } from 'gatsby';
import { GIFEncoder, applyPalette, quantize } from 'gifenc';
import { ArrowDownToLine, ImagePlus, LoaderCircle, RotateCcw, Sparkles, Upload, Maximize, Minimize } from 'lucide-react';
import { FoundationProvider } from 'agentic-design/react';
import foundationTokens from './foundation.tokens.json';
import './App.css';
import './builder/builder.css';
import { LanguageSelect, translate, useLocale } from './i18n/locale';

const ARTWORKS = [
  { src: '/nyan-cat.gif', title: 'Nyan Cat (still frame)', artist: 'Christopher Torres', date: '', url: 'https://www.nyan.cat/credits.php', copyright: '© Christopher Torres', config: { colorLevels: 10, effect: 4, intensity: 0.45 } },
  { src: '/red-fuji.jpg', title: 'South Wind, Clear Sky', artist: 'Katsushika Hokusai', date: 'c. 1830–1832', url: 'https://commons.wikimedia.org/wiki/File:Red_Fuji_southern_wind_clear_morning.jpg', aspect: 1920 / 1282, config: { colorLevels: 8, effect: 3, intensity: 0.45 } },
  { src: '/sailing-boats.jpg', title: 'Sailing Boats, Morning', artist: 'Hiroshi Yoshida', date: '1926', url: 'https://commons.wikimedia.org/wiki/File:Sailing_Boats,_Morning,_Hiroshi_Yoshida.jpg', aspect: 1167 / 1600, config: { colorLevels: 9, effect: 2, intensity: 0.45 } },
  { src: '/hakone-lake.jpg', title: 'The Lake at Hakone', artist: 'Katsushika Hokusai', date: 'c. 1830–1832', url: 'https://commons.wikimedia.org/wiki/File:The_lake_of_Hakone_in_the_Segami_province.jpg', config: { colorLevels: 8, effect: 1, intensity: 0.35 } },
  { src: '/evening-moon.jpg', title: 'Evening Moon at Ryogoku Bridge', artist: 'Utagawa Hiroshige', date: '', url: 'https://commons.wikimedia.org/wiki/File:Evening_moon_at_Ryogoku_Bridge_LCCN2008661032.jpg', config: { colorLevels: 9, effect: 3, intensity: 0.5 } },
  { src: '/moon-viewing.jpg', title: 'The Moon-Viewing Promontory', artist: 'Utagawa Hiroshige', date: '1857', url: 'https://commons.wikimedia.org/wiki/File:Clevelandart_1985.320.jpg', config: { colorLevels: 10, effect: 2, intensity: 0.4 } },
  { src: '/pixel-valley.svg', title: 'Pixel Valley', artist: 'Eight Bit', date: '', aspect: 16 / 9, config: { colorLevels: 8, effect: 4, intensity: 0.45 } },
];

const preferredEffect = (value) => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : value;
const vertexShader = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const fragmentShader = `
  uniform sampler2D image;
  uniform vec2 resolution;
  uniform float imageAspect;
  uniform float viewportAspect;
  uniform float cropZoom;
  uniform vec2 cropPosition;
  uniform float pixelSize;
  uniform float colorLevels;
  uniform float effect;
  uniform float intensity;
  uniform float time;
  varying vec2 vUv;
  void main() {
    vec2 grid = max(vec2(1.0), resolution / pixelSize);
    vec2 uv = floor(vUv * grid) / grid;
    vec2 visible = vec2(min(1.0, viewportAspect / imageAspect), min(1.0, imageAspect / viewportAspect)) / cropZoom;
    uv = (1.0 - visible) * cropPosition + uv * visible;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      gl_FragColor = vec4(0.08, 0.12, 0.14, 1.0);
      return;
    }
    if (effect > 0.5 && effect < 1.5) uv.y += sin(uv.x * 6.283 + time) * intensity * 0.006;
    vec3 linearColor = texture2D(image, uv).rgb;
    vec3 color = mix(12.92 * linearColor, 1.055 * pow(linearColor, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), linearColor));
    float dither = (mod(floor(uv.x * grid.x) + floor(uv.y * grid.y), 2.0) - 0.5) * 0.012;
    color = floor(clamp(color + dither, 0.0, 1.0) * colorLevels) / colorLevels;
    float cycle = 0.5 + 0.5 * sin(time * 2.0);
    if (effect > 1.5 && effect < 2.5) color *= 1.0 - intensity * 0.32 * (1.0 - cycle);
    if (effect > 2.5 && effect < 3.5) {
      // A warm band sweeps across the image and returns smoothly.
      float center = 0.5 + 0.65 * sin(time);
      float beam = exp(-pow((vUv.x + vUv.y * 0.28 - center) / 0.19, 2.0));
      color = mix(color, vec3(1.0, 0.88, 0.52), beam * intensity * 0.42);
    }
    if (effect > 3.5 && effect < 4.5) {
      // A sparse field of pixel stars drifts upward in a seamless loop.
      vec2 starGrid = vec2(12.0, 7.0);
      vec2 travel = vec2(vUv.x, vUv.y - time / 6.283);
      vec2 starCell = floor(travel * starGrid);
      vec2 wrappedCell = vec2(starCell.x, mod(starCell.y, starGrid.y));
      vec2 local = fract(travel * starGrid) - 0.5;
      float seed = fract(sin(dot(wrappedCell, vec2(127.1, 311.7))) * 43758.5453);
      vec2 pixel = floor(abs(local) * 16.0);
      float star = max(step(pixel.x, 0.0) * step(pixel.y, 1.0), step(pixel.y, 0.0) * step(pixel.x, 1.0));
      float twinkle = 0.55 + 0.45 * sin(time + seed * 6.283);
      color = mix(color, vec3(1.0, 0.94, 0.65), step(0.84, seed) * star * twinkle * intensity * 0.8);
    }
    if (effect > 4.5 && effect < 5.5) {
      vec2 matrixGrid = vec2(48.0, 27.0);
      vec2 cell = floor(vUv * matrixGrid);
      vec2 local = fract(vUv * matrixGrid);
      float columnSeed = fract(sin(cell.x * 91.73) * 43758.5453);
      float head = fract(columnSeed + time / 6.283);
      float distance = mod(head - (1.0 - vUv.y) + 1.0, 1.0);
      float trail = (1.0 - smoothstep(0.0, 0.30, distance)) * step(0.35, columnSeed);
      float symbol = step(0.45, fract(sin(dot(cell, vec2(23.17, 91.41))) * 43758.5453));
      float glyph = step(0.16, local.x) * step(local.x, 0.84) * step(0.18, local.y) * step(local.y, 0.82);
      glyph *= max(step(abs(local.x - 0.5), 0.10), step(abs(local.y - (symbol > 0.5 ? 0.34 : 0.65)), 0.10));
      color = mix(color, vec3(0.14, 1.0, 0.48), trail * glyph * intensity * 0.55);
    }
    if (effect > 5.5 && effect < 6.5) {
      // Puffy pixel clouds float across the scene without covering its colors.
      vec2 cloudGrid = vec2(8.0, 4.0);
      vec2 cloudTravel = vec2(vUv.x - time / 6.283, vUv.y);
      vec2 cell = floor(cloudTravel * cloudGrid);
      vec2 local = fract(cloudTravel * cloudGrid);
      float seed = fract(sin(dot(vec2(mod(cell.x, cloudGrid.x), cell.y), vec2(43.1, 91.7))) * 43758.5453);
      vec2 p = floor(local * vec2(12.0, 8.0));
      float base = step(2.0, p.x) * step(p.x, 9.0) * step(2.0, p.y) * step(p.y, 3.0);
      float top = step(3.0, p.x) * step(p.x, 8.0) * step(4.0, p.y) * step(p.y, 5.0);
      float cloud = max(base, top) * step(0.75, seed);
      color = mix(color, vec3(1.0, 0.97, 0.88), cloud * intensity * 0.55);
    }
    if (effect > 6.5 && effect < 7.5) {
      // Round bubbles rise on a repeating, pixel-snapped grid.
      vec2 bubbleGrid = vec2(14.0, 9.0);
      vec2 travel = vec2(vUv.x, vUv.y - time / 6.283);
      vec2 cell = floor(travel * bubbleGrid);
      vec2 local = (floor(fract(travel * bubbleGrid) * 16.0) + 0.5) / 16.0 - 0.5;
      float seed = fract(sin(dot(vec2(cell.x, mod(cell.y, bubbleGrid.y)), vec2(17.3, 73.1))) * 43758.5453);
      float radius = length(local);
      float ring = step(0.26, radius) * (1.0 - step(0.38, radius)) * step(0.82, seed);
      color = mix(color, vec3(0.65, 0.95, 1.0), ring * intensity * 0.75);
    }
    if (effect > 7.5 && effect < 8.5) {
      // Pixel hearts drift up in repeating columns.
      vec2 heartGrid = vec2(14.0, 9.0);
      vec2 travel = vec2(vUv.x, vUv.y - time / 6.283);
      vec2 cell = floor(travel * heartGrid);
      vec2 pixel = floor(fract(travel * heartGrid) * 12.0);
      float seed = fract(sin(dot(vec2(cell.x, mod(cell.y, heartGrid.y)), vec2(31.7, 57.3))) * 43758.5453);
      float lobes = step(7.0, pixel.y) * step(pixel.y, 8.0) * max(step(3.0, pixel.x) * step(pixel.x, 4.0), step(7.0, pixel.x) * step(pixel.x, 8.0));
      float body = step(5.0, pixel.y) * step(pixel.y, 6.0) * step(3.0, pixel.x) * step(pixel.x, 8.0);
      float tip = step(3.0, pixel.y) * step(pixel.y, 4.0) * step(4.0, pixel.x) * step(pixel.x, 7.0);
      float heart = max(lobes, max(body, tip)) * step(0.86, seed);
      color = mix(color, vec3(1.0, 0.43, 0.52), heart * intensity * 0.8);
    }
    float scan = 1.0 - 0.035 * step(0.5, mod(floor(gl_FragCoord.y / pixelSize), 2.0));
    gl_FragColor = vec4(color * scan, 1.0);
  }
`;

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function makeScene(canvas, image, settings) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, alpha: false });
  renderer.setPixelRatio(1);
  renderer.setClearColor(0x11151c);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 2;
  let material;
  let resolveTexture;
  const ready = new Promise((resolve) => { resolveTexture = resolve; });
  const texture = new THREE.TextureLoader().load(image, (loaded) => {
    if (material) material.uniforms.imageAspect.value = loaded.image.width / loaded.image.height;
    resolveTexture();
  }, undefined, (error) => { resolveTexture(); console.error('Could not load preview image', error); });
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  material = new THREE.ShaderMaterial({
    uniforms: {
      image: { value: texture }, resolution: { value: new THREE.Vector2(800, 450) }, imageAspect: { value: 16 / 9 }, viewportAspect: { value: 16 / 9 },
      cropZoom: { value: settings.cropZoom }, cropPosition: { value: new THREE.Vector2(settings.cropX, 1 - settings.cropY) },
      pixelSize: { value: settings.pixelSize }, colorLevels: { value: settings.colorLevels },
      effect: { value: settings.effect }, intensity: { value: settings.intensity }, time: { value: 0 },
    },
    vertexShader, fragmentShader,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  scene.add(mesh);
  return { renderer, scene, camera, material, texture, ready };
}

export default function App() {
  const { locale, t } = useLocale();
  useEffect(() => { document.title = `${translate(locale, 'Photo editor')} | Eight Bit Wallpaper Lab`; }, [locale]);
  const canvasRef = useRef(null);
  const dragRef = useRef(null);
  const sceneRef = useRef(null);
  const fileRef = useRef(null);
  const previewRef = useRef(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(true);
  const [showFullscreenControl, setShowFullscreenControl] = useState(true);
  const hideControlTimer = useRef(null);
  const [initialArtwork] = useState(() => ARTWORKS[Math.floor(Math.random() * ARTWORKS.length)]);
  const [image, setImage] = useState(initialArtwork.src);
  const [filename, setFilename] = useState(`${initialArtwork.title} — ${initialArtwork.artist}${initialArtwork.date ? `, ${initialArtwork.date}` : ''}`);
  const artwork = ARTWORKS.find((item) => item.src === image);
  const preset = artwork?.config ?? { colorLevels: 8, effect: 3, intensity: 0.5 };
  const defaultZoom = preset.zoom ?? 1;
  const [pixelSize, setPixelSize] = useState(initialArtwork.config.pixelSize ?? 4);
  const [colorLevels, setColorLevels] = useState(initialArtwork.config.colorLevels);
  const [imageAspect, setImageAspect] = useState(16 / 9);
  const [cropZoom, setCropZoom] = useState(initialArtwork.config.zoom ?? 1);
  const [cropX, setCropX] = useState(initialArtwork.config.cropX ?? 0.5);
  const [cropY, setCropY] = useState(initialArtwork.config.cropY ?? 0.5);
  const [effect, setEffect] = useState(() => preferredEffect(initialArtwork.config.effect));
  const [intensity, setIntensity] = useState(initialArtwork.config.intensity);
  const [speed, setSpeed] = useState(1);
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = makeScene(canvas, image.startsWith('/') ? withPrefix(image) : image, { pixelSize, colorLevels, effect, intensity, cropZoom, cropX, cropY });
    sceneRef.current = scene;
    let active = true;
    scene.ready.then(() => {
      const loaded = scene.texture.image;
      if (active && loaded?.width && loaded?.height) setImageAspect(loaded.width / loaded.height);
    });
    let raf;
    let lastFrame;
    let phase = 0;
    const draw = (now) => {
      const { width, height } = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(width));
      const h = Math.max(1, Math.round(height));
      if (canvas.width !== w || canvas.height !== h) {
        scene.renderer.setSize(w, h, false);
        scene.material.uniforms.resolution.value.set(w, h);
        scene.material.uniforms.viewportAspect.value = w / h;
      }
      if (lastFrame !== undefined) phase = (phase + Math.min(now - lastFrame, 100) * speedRef.current * Math.PI * 2 / 10000) % (Math.PI * 2);
      lastFrame = now;
      scene.material.uniforms.time.value = phase;
      scene.renderer.render(scene.scene, scene.camera);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      scene.texture.dispose(); scene.material.dispose(); scene.scene.children[0]?.geometry.dispose(); scene.renderer.dispose();
    };
  }, [image]);

  useEffect(() => {
    const uniforms = sceneRef.current?.material.uniforms;
    if (!uniforms) return;
    uniforms.cropZoom.value = cropZoom;
    uniforms.cropPosition.value.set(cropX, 1 - cropY);
    uniforms.pixelSize.value = pixelSize;
    uniforms.colorLevels.value = colorLevels;
    uniforms.effect.value = effect;
    uniforms.intensity.value = intensity;
  }, [pixelSize, colorLevels, effect, intensity, cropZoom, cropX, cropY]);

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(document.fullscreenElement === previewRef.current);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const revealFullscreenControl = () => {
    setShowFullscreenControl(true);
    clearTimeout(hideControlTimer.current);
    if (document.fullscreenElement === previewRef.current) {
      hideControlTimer.current = setTimeout(() => setShowFullscreenControl(false), 2500);
    }
  };

  useEffect(() => {
    if (fullscreen) revealFullscreenControl();
    else { clearTimeout(hideControlTimer.current); setShowFullscreenControl(true); }
    return () => clearTimeout(hideControlTimer.current);
  }, [fullscreen]);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement === previewRef.current) await document.exitFullscreen();
      else if (previewRef.current?.requestFullscreen) await previewRef.current.requestFullscreen();
      else setMessage(t('Fullscreen is not supported in this browser.'));
    } catch {
      setMessage(t('Could not open fullscreen. Please try again.'));
    }
  };

  const canMoveHorizontally = Math.min(1, (16 / 9) / imageAspect) / cropZoom < 0.999;
  const canMoveVertically = Math.min(1, imageAspect / (16 / 9)) / cropZoom < 0.999;

  const startCropDrag = (event) => {
    if (event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const aspect = rect.width / rect.height;
    const visibleX = Math.min(1, aspect / imageAspect) / cropZoom;
    const visibleY = Math.min(1, imageAspect / aspect) / cropZoom;
    if (1 - visibleX <= 0.001 && 1 - visibleY <= 0.001) return;
    dragRef.current = { x: event.clientX, y: event.clientY, cropX, cropY, nextX: cropX, nextY: cropY, width: rect.width, height: rect.height, visibleX, visibleY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveCropDrag = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const clamp = (value) => Math.max(0, Math.min(1, value));
    if (1 - drag.visibleX > 0.001) drag.nextX = clamp(drag.cropX - (event.clientX - drag.x) / drag.width * drag.visibleX / (1 - drag.visibleX));
    if (1 - drag.visibleY > 0.001) drag.nextY = clamp(drag.cropY - (event.clientY - drag.y) / drag.height * drag.visibleY / (1 - drag.visibleY));
    sceneRef.current?.material.uniforms.cropPosition.value.set(drag.nextX, 1 - drag.nextY);
  };

  const endCropDrag = () => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    setCropX(drag.nextX);
    setCropY(drag.nextY);
  };

  const selectArtwork = (src) => {
    const selected = ARTWORKS.find((item) => item.src === src);
    if (!selected) return;
    if (image.startsWith('blob:')) URL.revokeObjectURL(image);
    setImage(selected.src);
    setFilename(`${selected.title} — ${selected.artist}${selected.date ? `, ${selected.date}` : ''}`);
    setPixelSize(selected.config.pixelSize ?? 4);
    setColorLevels(selected.config.colorLevels);
    setCropZoom(selected.config.zoom ?? 1);
    setCropX(selected.config.cropX ?? 0.5);
    setCropY(selected.config.cropY ?? 0.5);
    setEffect(preferredEffect(selected.config.effect));
    setIntensity(selected.config.intensity);
    setSpeed(1);
    setMessage('');
  };

  const onFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setMessage(t('Choose an image file to continue.')); return; }
    if (file.size > 20 * 1024 * 1024) { setMessage(t('That image is over 20 MB. Try a smaller file.')); return; }
    const next = URL.createObjectURL(file);
    setImage((old) => { if (old.startsWith('blob:')) URL.revokeObjectURL(old); return next; });
    setFilename(file.name);
    setCropZoom(1); setCropX(0.5); setCropY(0.5);
    setMessage('');
  };

  const downloadPng = () => {
    const canvas = canvasRef.current;
    canvas.toBlob((blob) => blob && saveBlob(blob, 'eight-bit-wallpaper.png'));
  };

  const downloadGif = async () => {
    const liveScene = sceneRef.current;
    if (!liveScene || exporting) return;
    setExporting(true); setMessage(t('Rendering 100 frames…'));
    try {
      const width = 480; const height = 270; const frames = 100; const rgbaFrames = [];
      const tempCanvas = document.createElement('canvas');
      const exportScene = makeScene(tempCanvas, image.startsWith('/') ? withPrefix(image) : image, { pixelSize, colorLevels, effect, intensity, cropZoom, cropX, cropY });
      await exportScene.ready;
      exportScene.renderer.setSize(width, height, false);
      exportScene.material.uniforms.resolution.value.set(width, height);
      exportScene.material.uniforms.viewportAspect.value = width / height;
      for (let i = 0; i < frames; i += 1) {
        exportScene.material.uniforms.time.value = (i / frames) * 6.283;
        exportScene.renderer.render(exportScene.scene, exportScene.camera);
        const gl = exportScene.renderer.getContext();
        const pixels = new Uint8Array(width * height * 4);
        gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        const rgba = new Uint8Array(pixels.length);
        for (let y = 0; y < height; y += 1) {
          const row = y * width * 4;
          rgba.set(pixels.subarray(row, row + width * 4), (height - y - 1) * width * 4);
        }
        rgbaFrames.push(rgba);
        if (i === 0 || (i + 1) % 6 === 0 || i === frames - 1) setMessage(`${t('Rendering')} ${i + 1} ${t('of')} ${frames} ${t('frames…')}`);
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      exportScene.texture.dispose(); exportScene.material.dispose(); exportScene.scene.children[0]?.geometry.dispose(); exportScene.renderer.dispose();
      const palette = quantize(rgbaFrames[0], 128, { format: 'rgb565' });
      const gif = GIFEncoder();
      rgbaFrames.forEach((rgba, index) => gif.writeFrame(applyPalette(rgba, palette), width, height, { palette: index === 0 ? palette : undefined, delay: 100 / speed, repeat: 0 }));
      gif.finish();
      saveBlob(new Blob([gif.bytes()], { type: 'image/gif' }), 'eight-bit-wallpaper.gif');
      setMessage(t('Your looping GIF is ready.'));
    } catch (error) {
      setMessage(`${t('GIF export failed:')} ${error.message}`);
    } finally { setExporting(false); }
  };

  return (
    <FoundationProvider as="main" className="app-shell" tokens={foundationTokens}>
      <header className="topbar">
        <a className="brand" href="#home" aria-label={t("Eight Bit home")}><span className="brand-mark">8</span><span>EIGHT<span className="brand-light">BIT</span><small>WALLPAPER LAB</small></span></a>
        <nav className="builder-nav" aria-label={t("Wallpaper tools")}><Link to="/" aria-current="page">{t("Photo editor")}</Link><Link to="/create/">{t("World builder")}</Link><Link to="/explore/">{t("Space explorer")}</Link><Link to="/pet/">{t("Pocket pet")}</Link></nav><LanguageSelect />
      </header>
      <section className={`workbench ${settingsOpen ? 'settings-open' : 'settings-closed'}`}>
        <section className="preview-area" aria-label={t('Wallpaper preview')}>
          <div className="preview-toolbar"><div><span className="live-dot" />{t("LIVE PREVIEW")}</div><button onClick={() => { setPixelSize(preset.pixelSize ?? 4); setColorLevels(preset.colorLevels); setCropZoom(defaultZoom); setCropX(preset.cropX ?? 0.5); setCropY(preset.cropY ?? 0.5); setEffect(preferredEffect(preset.effect)); setIntensity(preset.intensity); setSpeed(1); }}><RotateCcw size={13} />{t("RESET")}</button>{!settingsOpen && <button className="settings-toggle" type="button" aria-expanded="false" aria-controls="wallpaper-settings" onClick={() => setSettingsOpen(true)}>{t("SETTINGS")}<span aria-hidden="true">&gt;</span></button>}</div>
          <div className={`canvas-frame ${fullscreen && !showFullscreenControl ? 'controls-idle' : ''}`} ref={previewRef} onPointerMove={revealFullscreenControl} onPointerDown={revealFullscreenControl} onKeyDown={revealFullscreenControl}><canvas ref={canvasRef} aria-label={t('Pixel art wallpaper preview; use the crop sliders to adjust the image')} onPointerDown={startCropDrag} onPointerMove={moveCropDrag} onPointerUp={endCropDrag} onPointerCancel={endCropDrag} onLostPointerCapture={endCropDrag} /><div className="corner corner-tl" /><div className="corner corner-tr" /><div className="corner corner-bl" /><div className="corner corner-br" /><button className="fullscreen-button" onClick={toggleFullscreen} aria-label={t(fullscreen ? 'Exit fullscreen' : 'View wallpaper fullscreen')}>{fullscreen ? <Minimize size={18} /> : <Maximize size={18} />} </button></div>
          <div className="preview-foot"><span>{t("YOUR PIXEL WORLD")}</span><span>480 × 270 GIF · {10 / speed} {t("SEC LOOP")}</span></div>
          <div className="preview-intro"><h1>{t("Make it")} <em>{t("pixel.")}</em></h1><p>{t("Turn a photo into your own pixel world.")}</p></div>
        </section>
        <div className="settings-panel">
          {settingsOpen && <button className="panel-close" type="button" aria-controls="wallpaper-settings" aria-expanded="true" onClick={() => setSettingsOpen(false)}>&lt; {t('Close')}</button>}
          <aside id="wallpaper-settings" className="controls" aria-label={t('Wallpaper settings')} inert={settingsOpen ? undefined : ''}>
          <label className="artwork-label" htmlFor="default-artwork">{t("Choose a default image")}</label>
          <select className="artwork-select" id="default-artwork" value={artwork?.src ?? ''} onChange={(event) => selectArtwork(event.target.value)}>
            {!artwork && <option value="">{t("Your uploaded photo")}</option>}
            {ARTWORKS.map((item) => <option key={item.src} value={item.src}>{t(item.title)} — {item.artist}</option>)}
          </select>
          <div className="artwork-divider">{t("OR")}</div>
          <button className="upload-button" onClick={() => fileRef.current?.click()}><Upload size={16} />{t("Upload a photo")}</button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(event) => { onFile(event.target.files?.[0]); event.target.value = ''; }} />
          <div className="file-label"><ImagePlus size={14} /> <span>{artwork ? `${t(artwork.title)} — ${artwork.artist}${artwork.date ? `, ${artwork.date}` : ''}` : filename}</span></div>
          {artwork && <p className="art-credit">{t("Default artwork:")} {artwork.url ? <a href={artwork.url} target="_blank" rel="noreferrer">{t(artwork.title)}</a> : t(artwork.title)} {t('by')} {artwork.artist}{artwork.date ? `, ${artwork.date}` : ''}. {artwork.copyright ?? (artwork.url ? t('Public domain.') : '')}</p>}
          <div className="rule" />
          <div className="control-head"><span>01 / {t('PIXEL SCALE')}</span><strong>{pixelSize}px</strong></div>
          <input aria-label={t("Pixel scale")} type="range" min="3" max="22" value={pixelSize} onChange={(event) => setPixelSize(Number(event.target.value))} />
          <div className="range-labels"><span>{t("FINE")}</span><span>{t("CHUNKY")}</span></div>
          <div className="control-head second"><span>02 / {t('COLOR DEPTH')}</span><strong>{colorLevels} {t('tones')}</strong></div>
          <input aria-label={t("Color depth")} type="range" min="3" max="12" value={colorLevels} onChange={(event) => setColorLevels(Number(event.target.value))} />
          <div className="range-labels"><span>GAME BOY</span><span>ARCADE</span></div>
          <fieldset className="crop-controls">
            <legend>03 / {t('FRAME YOUR PHOTO')}</legend>
            <label>{t("Zoom")}<output>{cropZoom.toFixed(2)}×</output><input type="range" min={defaultZoom} max="3" step="0.01" value={cropZoom} onChange={(event) => setCropZoom(Number(event.target.value))} /></label>
            <label>{t("Move left / right")}<output>{Math.round(cropX * 100)}%</output><input type="range" min="0" max="1" step="0.01" disabled={!canMoveHorizontally} value={cropX} onChange={(event) => setCropX(Number(event.target.value))} /></label>
            <label>{t("Move up / down")}<output>{Math.round(cropY * 100)}%</output><input type="range" min="0" max="1" step="0.01" disabled={!canMoveVertically} value={cropY} onChange={(event) => setCropY(Number(event.target.value))} /></label>
            <small>{t("Drag the preview or use the sliders. Zoom in to move in every direction.")}</small>
            <button type="button" className="crop-reset" onClick={() => { setCropZoom(defaultZoom); setCropX(0.5); setCropY(0.5); }}>{t('Reset crop')} ({defaultZoom.toFixed(2)}×, 50%, 50%)</button>
          </fieldset>
          <fieldset className="effect-controls">
            <legend>04 / {t('MOTION')}</legend>
            <label htmlFor="effect">{t("Choose an effect")}</label>
            <select id="effect" value={effect} onChange={(event) => setEffect(Number(event.target.value))}>
              <option value={0}>{t("Still image")}</option>
              <option value={1}>{t("Pixel shimmer")}</option>
              <option value={2}>{t("Brightness pulse")}</option>
              <option value={3}>{t("Sunbeam sweep")}</option>
              <option value={4}>{t("Floating stars")}</option>
              <option value={5}>{t("Matrix rain")}</option>
              <option value={6}>{t("Drifting clouds")}</option>
              <option value={7}>{t("Floating bubbles")}</option>
              <option value={8}>{t("Pixel hearts")}</option>
            </select>
            <label htmlFor="intensity">{t("Intensity")}<output>{Math.round(intensity * 100)}%</output></label>
            <input id="intensity" type="range" min="0" max="1" step="0.05" value={intensity} disabled={effect === 0} onChange={(event) => setIntensity(Number(event.target.value))} />
            <label htmlFor="speed">{t("Speed")}</label>
            <select id="speed" value={speed} disabled={effect === 0} onChange={(event) => setSpeed(Number(event.target.value))} aria-describedby="speed-hint">
              <option value={0.5}>0.5× — {t('Slow')}</option>
              <option value={1}>1× — {t('Normal')}</option>
              <option value={1.25}>1.25× — {t('Brisk')}</option>
              <option value={2}>2× — {t('Fast')}</option>
            </select>
            <small id="speed-hint">{t('Applies to the preview and GIF. One loop:')} {10 / speed} {t('seconds.')}</small>
          </fieldset>
          <div className="exports">
            <button className="export-main" onClick={downloadPng}><ArrowDownToLine size={16} />{t("Save still")}<span>PNG</span></button>
            <button className="export-gif" onClick={downloadGif} disabled={exporting}>{exporting ? <LoaderCircle className="spin" size={16} /> : <Sparkles size={15} />} {exporting ? t('Making your loop…') : t('Export loop')} <span>GIF</span></button>
          </div>
          {message && <p className="status" role="status">{message}</p>}
          <p className="privacy">{t("Your photo stays on your device.")}</p>
          </aside>
        </div>
      </section>
      <footer><span>© 2026 EIGHTBIT LAB</span><span>{t("MADE FOR YOUR DESKTOP, BUILT IN YOUR BROWSER")}</span><span>{t("INSERT COIN")}<b>▮</b></span></footer>
    </FoundationProvider>
  );
}
