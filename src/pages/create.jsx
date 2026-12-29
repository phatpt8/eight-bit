import React, { useEffect, useState } from 'react';
import Builder from '../builder/Builder';
import '../index.css';
export default function CreatePage() { const [ready, setReady] = useState(false); useEffect(() => setReady(true), []); return ready ? <Builder /> : <main><p>Loading world builder…</p></main>; }
export function Head() { return <><title>World Builder | Eight Bit Wallpaper Lab</title><meta name="description" content="Create a pixel landscape with animated characters." /></>; }
