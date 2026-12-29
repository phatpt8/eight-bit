import React, { useEffect, useState } from 'react';
import App from '../App';
import '../index.css';

export default function IndexPage() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? <App /> : <main><p>Loading wallpaper editor…</p></main>;
}

export function Head() {
  return <><title>Eight Bit Wallpaper Lab</title><meta name="description" content="Turn a photo into a pixel-art wallpaper and export a looping GIF. Your image stays in your browser." /><meta name="theme-color" content="#f6faf7" /></>;
}
