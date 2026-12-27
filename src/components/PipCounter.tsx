import { useEffect, useRef } from "react";
import { DHIKRS, type Dhikr } from "../data/dhikrs";
import type { CounterMode } from "./Counter";
import { playTick, usePersistedState, vibrate } from "../lib/persist";
import { VoiceNotice } from "./VoiceNotice";

interface Props {
  dhikr: Dhikr;
  count: number;
  target: number | null;
  mode: CounterMode;
  playing: boolean;
  onModeChange: (m: CounterMode) => void;
  onPlayingChange: (p: boolean) => void;
  onIncrement: () => void;
  onReset: () => void;
  onSelectDhikr: (id: string) => void;
  onClose: () => void;
  intervalSec: number;
  onIntervalChange: (s: number) => void;
  sound: boolean;
  onSoundChange: (b: boolean) => void;
  haptics: boolean;
  onHapticsChange: (b: boolean) => void;
  voice: boolean;
  onVoiceChange: (b: boolean) => void;
  voiceRate: number;
  onVoiceRateChange: (r: number) => void;
  theme: string;
  fontSize: number;
}

/**
 * Rendered inside a Document Picture-in-Picture window: a real OS-level
 * always-on-top window the user can drag anywhere on the desktop — over
 * other apps and other browser tabs — while counting continues.
 */
export default function PipCounter({
  dhikr, count, target, mode, playing, onModeChange, onPlayingChange,
  onIncrement, onReset, onSelectDhikr, onClose, intervalSec, onIntervalChange,
  sound, onSoundChange, haptics, onHapticsChange, voice, onVoiceChange,
  voiceRate, onVoiceRateChange, theme, fontSize,
}: Props) {
  const [opacity, setOpacity] = usePersistedState("pipOpacity", 96);
  const shellRef = useRef<HTMLDivElement>(null);

  const tap = () => {
    onIncrement();
    if (sound) playTick();
    if (haptics) vibrate(12);
  };

  const togglePlay = () => {
    if (mode === "manual") {
      onModeChange("auto");
      onPlayingChange(true);
    } else {
      onPlayingChange(!playing);
    }
  };

  // Space / Enter taps the counter while the pop-out window has focus.
  useEffect(() => {
    const doc = shellRef.current?.ownerDocument;
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.code !== "Space" && e.key !== "Enter") return;
      const t = e.target as HTMLElement | null;
      if (!t || t.closest("input, textarea, select, button, a")) return;
      e.preventDefault();
      tap();
    };
    doc.addEventListener("keydown", onKey);
    return () => doc.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sound, haptics]);

  const progress = target ? Math.min(1, count / target) : 0;

  return (
    <div
      ref={shellRef}
      className="app pip-shell"
      data-theme={theme}
      style={{ "--dhikr-size": `${fontSize}px`, opacity: opacity / 100 } as React.CSSProperties}
    >
      <div className="pip-head">
        <span className="pip-grip" aria-hidden="true">⠿</span>
        <span className="pip-title" lang="ar">{dhikr.titleAr}</span>
        <button type="button" className="float-icon-btn" onClick={onClose}
          aria-label="Close pop-out floating window">
          ✕
        </button>
      </div>
      <p className="pip-drag-hint">
        ⠿ اسحب النافذة من شريطها العلوي لتنقّلها فوق أي برنامج —
        drag the window by its title bar to move it over any app
      </p>

      <label className="pip-select-row">
        <span>Dhikr</span>
        <select
          value={dhikr.id}
          onChange={(e) => onSelectDhikr(e.target.value)}
          aria-label="Choose dhikr in floating window"
        >
          {DHIKRS.map((d) => (
            <option key={d.id} value={d.id}>{d.titleEn}</option>
          ))}
        </select>
      </label>

      <p className="pip-arabic" lang="ar" dir="rtl">{dhikr.arabic}</p>

      <button type="button" className="pip-tap" onClick={tap}
        aria-label={`Tap to count in floating desktop window. Current count ${count}${target ? ` of ${target}` : ""}. Space or Enter also counts.`}>
        <span className="pip-count">{count}</span>
        <span className="pip-count-hint">
          {target ? `of ${target}${count >= target ? " ✓" : ` · ${Math.max(0, target - count)} to go`}` : "tap · Space · Enter"}
        </span>
      </button>

      {target !== null && (
        <div className="float-progress pip-progress" role="progressbar"
          aria-label="Progress toward target in floating window"
          aria-valuemin={0} aria-valuemax={target} aria-valuenow={Math.min(count, target)}>
          <div className="float-progress-fill" style={{ width: `${progress * 100}%` }} />
        </div>
      )}

      <div className="pip-controls">
        <button type="button" className="float-play-btn big" onClick={togglePlay}
          aria-pressed={playing}
          aria-label={playing ? "Pause automatic counting" : "Play automatic counting"}>
          {playing ? "❚❚" : "▶"}
        </button>
        <span className="float-mode-badge" aria-live="polite">
          {mode === "auto" ? <>Auto · {intervalSec.toFixed(1)}s</> : <>Manual · <span lang="ar">يدوي</span></>}
        </span>
        <button type="button" className="float-icon-btn bordered"
          onClick={() => { onPlayingChange(false); onReset(); }}
          aria-label="Reset count in floating window">
          ↺
        </button>
      </div>

      <div className="pip-sliders">
        <label className="pip-slider-row" htmlFor="pip-interval">
          <span>every {intervalSec.toFixed(1)}s</span>
          <input id="pip-interval" type="range" min={0.4} max={10} step={0.1} value={intervalSec}
            onChange={(e) => onIntervalChange(Number(e.target.value))}
            aria-label="Interval between each dhikr in seconds, 0.4 to 10" />
          <span>0.4–10s</span>
        </label>
        <label className="pip-slider-row" htmlFor="pip-opacity">
          <span>opacity</span>
          <input id="pip-opacity" type="range" min={45} max={100} step={1} value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            aria-label="Floating window opacity percent" />
          <span>{opacity}%</span>
        </label>
      </div>

      <div className="pip-checks">
        <label className="check-row compact">
          <input type="checkbox" checked={sound} onChange={(e) => onSoundChange(e.target.checked)} />
          Sound
        </label>
        <label className="check-row compact">
          <input type="checkbox" checked={haptics} onChange={(e) => onHapticsChange(e.target.checked)} />
          Vibration
        </label>
        <label className="check-row compact">
          <input type="checkbox" checked={voice} onChange={(e) => onVoiceChange(e.target.checked)} />
          Voice · <span lang="ar">صوت</span>
        </label>
      </div>

      {voice && (
        <label className="pip-slider-row" htmlFor="pip-voice-rate">
          <span>voice {voiceRate.toFixed(1)}×</span>
          <input id="pip-voice-rate" type="range" min={0.5} max={2} step={0.1} value={voiceRate}
            onChange={(e) => onVoiceRateChange(Number(e.target.value))}
            aria-label="Voice speed from 0.5 to 2 times" />
          <span>0.5–2×</span>
        </label>
      )}
      {voice && <VoiceNotice />}
    </div>
  );
}
