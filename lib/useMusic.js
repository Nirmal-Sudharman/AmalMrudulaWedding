'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createDrone } from './drone';

const FILE_VOLUME = 0.55;

/**
 * Optional background music.
 * - Never autoplays: `start()` is called from the "Open Invitation" click.
 * - Uses the MP3 at `src` if it exists (`hasFile`, checked at build time),
 *   otherwise a generated drone.
 * - Pauses while the tab is hidden and resumes when the guest returns.
 */
export function useMusic(src, hasFile) {
  const [mode, setMode] = useState(null); // null | 'file' | 'synth'
  const [playing, setPlaying] = useState(false);
  const fileAvailable = useRef(Boolean(hasFile));
  const audio = useRef(null);
  const synth = useRef(null);
  const wantPlaying = useRef(false);

  const playSynth = useCallback(() => {
    if (!synth.current) synth.current = createDrone();
    if (!synth.current) {
      setMode(null);
      return;
    }
    setMode('synth');
    wantPlaying.current = true;
    setPlaying(true);
    synth.current.play().catch(() => setPlaying(false));
  }, []);

  const playFile = useCallback(() => {
    if (!audio.current) {
      const el = new Audio(src);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      el.addEventListener('error', () => {
        // File vanished or can't be decoded: fall back to the drone on next tap.
        audio.current = null;
        fileAvailable.current = false;
        wantPlaying.current = false;
        setPlaying(false);
        setMode(createDrone ? 'synth' : null);
      });
      audio.current = el;
    }
    const el = audio.current;
    setMode('file');
    wantPlaying.current = true;
    el.play()
      .then(() => {
        setPlaying(true);
        // gentle fade in (ignored on iOS, where volume is fixed)
        let v = el.volume;
        const id = window.setInterval(() => {
          v = Math.min(FILE_VOLUME, v + 0.05);
          el.volume = v;
          if (v >= FILE_VOLUME) window.clearInterval(id);
        }, 180);
      })
      .catch(() => {
        wantPlaying.current = false;
        setPlaying(false);
      });
  }, [src]);

  const play = useCallback(() => {
    if (fileAvailable.current === false) playSynth();
    else playFile();
  }, [playFile, playSynth]);

  const pause = useCallback(() => {
    wantPlaying.current = false;
    setPlaying(false);
    audio.current?.pause();
    synth.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    if (playing) pause();
    else play();
  }, [playing, pause, play]);

  // Pause when the guest switches apps/tabs; resume when they come back.
  useEffect(() => {
    function onVisibility() {
      if (!wantPlaying.current) return;
      if (document.hidden) {
        audio.current?.pause();
        synth.current?.pause();
      } else if (mode === 'file' && audio.current) {
        audio.current.play().catch(() => {
          wantPlaying.current = false;
          setPlaying(false);
        });
      } else if (mode === 'synth' && synth.current) {
        synth.current.play().catch(() => {
          wantPlaying.current = false;
          setPlaying(false);
        });
      }
    }
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [mode]);

  return { start: play, toggle, playing, available: mode !== null };
}
