'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { wedding } from '@/lib/wedding';
import { useMusic } from '@/lib/useMusic';
import Cover from './Cover';
import MusicToggle from './MusicToggle';

const OPEN_MS = 1900;
const OPEN_MS_REDUCED = 350;

export default function InvitationShell({ hasMusicFile, children }) {
  const [phase, setPhase] = useState('cover'); // cover -> opening -> open
  const music = useMusic(wedding.musicSrc, hasMusicFile);
  const mainRef = useRef(null);

  const handleOpen = useCallback(() => {
    if (phase !== 'cover') return;
    music.start(); // inside the click, so browsers allow playback
    window.scrollTo(0, 0);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPhase('opening');
    window.setTimeout(() => {
      setPhase('open');
      mainRef.current?.focus({ preventScroll: true });
    }, reduced ? OPEN_MS_REDUCED : OPEN_MS);
  }, [phase, music]);

  // Lock page scroll while the cover is showing.
  useEffect(() => {
    const root = document.documentElement;
    if (phase === 'open') root.classList.remove('is-locked');
    else root.classList.add('is-locked');
  }, [phase]);

  return (
    <>
      {phase !== 'open' && <Cover phase={phase} onOpen={handleOpen} />}
      <main
        id="invitation"
        ref={mainRef}
        tabIndex={-1}
        className={`invitation ${phase === 'cover' ? '' : 'is-open'}`}
        inert={phase === 'cover'}
        aria-hidden={phase === 'cover' ? true : undefined}
      >
        {children}
      </main>
      {phase !== 'cover' && music.available && (
        <MusicToggle playing={music.playing} onToggle={music.toggle} />
      )}
    </>
  );
}
