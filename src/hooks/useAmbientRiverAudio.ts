'use client';

import { useCallback, useRef, useState } from 'react';

export function useAmbientRiverAudio(onError: (msg: string) => void) {
  const [sndOn, setSndOn] = useState(false);
  const audioRef = useRef<{
    actx: AudioContext;
    master: GainNode;
  } | null>(null);

  const toggleSound = useCallback(async () => {
    try {
      if (!audioRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        const actx = new AudioCtx();
        const len = actx.sampleRate * 4;
        const buf = actx.createBuffer(2, len, actx.sampleRate);
        for (let c = 0; c < 2; c++) {
          const d = buf.getChannelData(c);
          let last = 0;
          for (let i = 0; i < len; i++) {
            const w = Math.random() * 2 - 1;
            last = (last + 0.02 * w) / 1.02;
            d[i] = last * 3.2;
          }
        }
        const src = actx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const lp = actx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 900;

        const bp = actx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 420;
        bp.Q.value = 0.6;

        const lfo = actx.createOscillator();
        lfo.frequency.value = 0.11;
        const lg = actx.createGain();
        lg.gain.value = 260;
        lfo.connect(lg);
        lg.connect(bp.frequency);

        const mix = actx.createGain();
        mix.gain.value = 0.55;

        const master = actx.createGain();
        master.gain.value = 0;

        src.connect(lp);
        lp.connect(master);
        src.connect(bp);
        bp.connect(mix);
        mix.connect(master);
        master.connect(actx.destination);

        src.start();
        lfo.start();
        audioRef.current = { actx, master };
      }
      await audioRef.current.actx.resume();
    } catch {
      onError('Sound is not available in this browser.');
      return;
    }

    const next = !sndOn;
    setSndOn(next);
    const { actx, master } = audioRef.current;
    const t = actx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(next ? 0.16 : 0, t + 1.2);
  }, [onError, sndOn]);

  return { sndOn, toggleSound };
}
