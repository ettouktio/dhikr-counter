import { useEffect, useState } from "react";

const PREFIX = "dhikr-app:";

/** useState persisted to localStorage (survives reloads).
 *  `validate` rejects corrupted/out-of-range stored values (e.g. from
 *  another version of the app) and falls back to the initial value. */
export function usePersistedState<T>(
  key: string,
  initial: T | (() => T),
  validate?: (v: unknown) => boolean,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (!validate || validate(parsed)) return parsed as T;
      }
    } catch {
      /* corrupted value — fall through to initial */
    }
    return typeof initial === "function" ? (initial as () => T)() : initial;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* storage full/blocked — app still works in-memory */
    }
  }, [key, value]);

  return [value, setValue];
}

/** Soft tick via WebAudio (no audio files). Created lazily on first tap. */
let audioCtx: AudioContext | null = null;
export function playTick() {
  try {
    audioCtx ??= new AudioContext();
    if (audioCtx.state === "suspended") void audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(620, t);
    osc.frequency.exponentialRampToValueAtTime(420, t + 0.07);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.05, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  } catch {
    /* audio unavailable — silent */
  }
}

export function vibrate(pattern: number | number[] = 15) {
  try {
    // Chrome logs a console error if vibrate() is called before the frame has
    // ever been activated by a real tap — skip silently until then.
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    if ("vibrate" in navigator) navigator.vibrate(pattern);
  } catch {
    /* unsupported */
  }
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
