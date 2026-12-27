import { useCallback, useEffect, useRef } from "react";
import type { Dhikr } from "../data/dhikrs";
import type { CounterMode } from "./Counter";
import { playTick, usePersistedState, vibrate } from "../lib/persist";
import { VoiceNotice } from "./VoiceNotice";

interface Pos { x: number; y: number }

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
  onClose: () => void;
  intervalSec: number;
  sound: boolean;
  haptics: boolean;
  voice: boolean;
  onVoiceChange: (b: boolean) => void;
  voiceRate: number;
  onVoiceRateChange: (r: number) => void;
}

const FALLBACK_W = 228;
const FALLBACK_H = 250;

export default function FloatingCounter({
  dhikr, count, target, mode, playing, onModeChange, onPlayingChange,
  onIncrement, onReset, onClose, intervalSec, sound, haptics,
  voice, onVoiceChange, voiceRate, onVoiceRateChange,
}: Props) {
  const [pos, setPos] = usePersistedState<Pos | null>("floatingPos", null);
  const [minimized, setMinimized] = usePersistedState("floatingMinimized", false);
  const elRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ dx: number; dy: number; id: number } | null>(null);

  const feedback = useCallback(() => {
    if (sound) playTick();
    if (haptics) vibrate(12);
  }, [sound, haptics]);

  const tap = () => {
    onIncrement();
    feedback();
  };

  const togglePlay = () => {
    if (mode === "manual") {
      onModeChange("auto");
      onPlayingChange(true);
    } else {
      onPlayingChange(!playing);
    }
  };

  const clamp = useCallback((x: number, y: number) => {
    const w = elRef.current?.offsetWidth ?? FALLBACK_W;
    const h = elRef.current?.offsetHeight ?? FALLBACK_H;
    return {
      x: Math.min(Math.max(0, x), Math.max(0, window.innerWidth - w)),
      y: Math.min(Math.max(0, y), Math.max(0, window.innerHeight - h)),
    };
  }, []);

  // Keep the widget on-screen after a viewport resize.
  useEffect(() => {
    const onResize = () => {
      setPos((p) => (p ? clamp(p.x, p.y) : p));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [clamp, setPos]);

  // Clamp a restored position into the viewport on mount (e.g. saved on a
  // larger monitor) and whenever minimize/expand changes the widget size.
  useEffect(() => {
    setPos((p) => (p ? clamp(p.x, p.y) : p));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minimized]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const rect = elRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragRef.current = { dx: e.clientX - rect.left, dy: e.clientY - rect.top, id: e.pointerId };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    setPos(clamp(e.clientX - d.dx, e.clientY - d.dy));
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.id === e.pointerId) dragRef.current = null;
  };

  const progress = target ? Math.min(1, count / target) : 0;
  const reached = !!target && count >= target;
  const style: React.CSSProperties = pos
    ? { left: pos.x, top: pos.y }
    : { right: 18, bottom: 18 };

  return (
    <div
      ref={elRef}
      className={`floating-counter${minimized ? " minimized" : ""}`}
      style={style}
      role="region"
      aria-label={`Floating counter: ${dhikr.titleEn}, count ${count}${target ? ` of ${target}` : ""}`}
    >
      <div
        className="float-handle"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        title="Drag within this page · اسحب لتحريكها داخل الصفحة — to float over other tabs/sites use the extension, and over other apps use Pop-out"
        aria-label="Drag handle — drag the floating counter anywhere on the screen"
      >
        <span className="float-grip" aria-hidden="true">⠿</span>
        <span className="float-handle-title" lang="ar">{dhikr.titleAr}</span>
        <span className="float-handle-btns">
          <button type="button" className="float-icon-btn"
            onClick={() => setMinimized((m) => !m)}
            aria-label={minimized ? "Expand floating counter" : "Minimize floating counter"}>
            {minimized ? "＋" : "−"}
          </button>
          <button type="button" className="float-icon-btn"
            onClick={onClose}
            aria-label="Close floating counter">
            ✕
          </button>
        </span>
      </div>

      {minimized ? (
        <div className="float-mini-row">
          <button type="button" className="float-mini-count" onClick={tap}
            aria-label={`Tap to count in floating counter. Current count ${count}`}>
            {count}
          </button>
          <button type="button" className="float-play-btn"
            onClick={togglePlay}
            aria-pressed={playing}
            aria-label={playing ? "Pause automatic counting" : "Play automatic counting"}>
            {playing ? "❚❚" : "▶"}
          </button>
        </div>
      ) : (
        <>
          <button type="button" className="float-tap" onClick={tap}
            aria-label={`Tap to count. Current count ${count}${target ? ` of ${target}` : ""}`}>
            <span className="float-count">{count}</span>
            <span className="float-count-hint">
              {target ? `of ${target}${reached ? " ✓" : ` · ${Math.max(0, target - count)} to go`}` : "tap to count · اضغط للعدّ"}
            </span>
          </button>

          {target !== null && (
            <div className="float-progress" role="progressbar"
              aria-label="Progress toward target in floating counter"
              aria-valuemin={0} aria-valuemax={target} aria-valuenow={Math.min(count, target)}>
              <div className="float-progress-fill" style={{ width: `${progress * 100}%` }} />
            </div>
          )}

          <div className="float-controls">
            <button type="button" className="float-play-btn big"
              onClick={togglePlay}
              aria-pressed={playing}
              aria-label={playing ? "Pause automatic counting" : "Play automatic counting"}>
              {playing ? "❚❚" : "▶"}
            </button>
            <span className="float-mode-badge" aria-live="polite">
              {mode === "auto"
                ? <>Auto · {intervalSec.toFixed(1)}s</>
                : <>Manual · <span lang="ar">يدوي</span></>}
            </span>
            <button type="button" className="float-icon-btn bordered"
              onClick={() => { onPlayingChange(false); onReset(); }}
              aria-label="Reset count in floating counter">
              ↺
            </button>
          </div>

          <div className="float-voice-row">
            <button type="button"
              className={voice ? "chip active small-chip" : "chip small-chip"}
              onClick={() => onVoiceChange(!voice)}
              aria-pressed={voice}
              aria-label="Toggle voice-over reading the dhikr aloud">
              Voice · <span lang="ar">صوت</span>
            </button>
            {voice && (
              <label className="float-voice-speed">
                <span className="sr-only">Voice speed</span>
                <input type="range" min={0.5} max={2} step={0.1} value={voiceRate}
                  onChange={(e) => onVoiceRateChange(Number(e.target.value))}
                  aria-label="Voice speed from 0.5 to 2 times"
                  aria-valuetext={`${voiceRate.toFixed(1)} times`} />
                <span>{voiceRate.toFixed(1)}×</span>
              </label>
            )}
          </div>
          {voice && <VoiceNotice short />}
        </>
      )}
    </div>
  );
}
