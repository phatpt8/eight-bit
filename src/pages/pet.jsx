import React, { useSyncExternalStore } from 'react';
import PocketPet from '../pet/PocketPet';
import '../index.css';

// Storage is read after hydration, so a saved pet never changes the server markup.
const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;
export default function PetPage() {
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  return ready ? <PocketPet /> : <main><p>Loading pocket pet…</p></main>;
}
export function Head() { return <><title>Pocket Pet | Eight Bit Wallpaper Lab</title><meta name="description" content="Care for a friendly pixel pet in your pocket." /></>; }
