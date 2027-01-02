import { useEffect, useMemo, useRef, useState } from "react";
import type { Dhikr } from "../data/dhikrs";
import { categoryById } from "../data/dhikrs";
import { copyText, playTick, vibrate } from "../lib/persist";
import { VoiceNotice } from "./VoiceNotice";

const PRESETS = [3, 7, 33, 100, 500, 1000];
const INTERVAL_PRESETS = [0.5, 1, 2, 3, 5, 10];

export type CounterMode = "manual" | "auto";

interface Props {
  dhikr: Dhikr;
  count: number;
  onIncrement: () => void;
  onReset: () => void;
  onComplete: () => void;
  target: number | null;
  onTargetChange: (t: number | null) => void;
  intervalSec: number;
  onIntervalChange: (s: number) => void;
  sound: boolean;
  onSoundChange: (b: boolean) => void;
  haptics: boolean;
  onHapticsChange: (b: boolean) => void;
  fontSize: number;
  onFontSizeChange: (n: number) => void;
  focusMode: boolean;
  onToggleFocus: () => void;
  mode: CounterMode;
  onModeChange: (m: CounterMode) => void;
  playing: boolean;
  onPlayingChange: (p: boolean) => void;
  showFloating: boolean;
  onToggleFloating: () => void;
  pipOpen: boolean;
  onOpenPip: () => void;
  voice: boolean;
  onVoiceChange: (b: boolean) => void;
  voiceRate: number;
  onVoiceRateChange: (r: number) => void;
}

export default function Counter({
  dhikr, count, onIncrement, onReset, onComplete, target, onTargetChange,
  intervalSec, onIntervalChange, sound, onSoundChange, haptics, onHapticsChange,
  fontSize, onFontSizeChange, focusMode, onToggleFocus,
  mode, onModeChange, playing, onPlayingChange, showFloating, onToggleFloating,
  pipOpen, onOpenPip, voice, onVoiceChange, voiceRate, onVoiceRateChange,
}: Props) {
  const [custom, setCustom] = useState("");
  const [copied, setCopied] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const [tapPulse, setTapPulse] = useState(0);
  const prevCountRef = useRef<number | null>(null);
  const armedRef = useRef(true);
  const bannerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tapRef = useRef<HTMLButtonElement>(null);

  const cat = categoryById(dhikr.category);
  const progress = useMemo(() => {
    if (!target) return 0;
    return Math.min(1, count / target);
  }, [count, target]);
  const remaining = target ? Math.max(0, target - count) : null;

  const feedback = () => {
    if (sound) playTick();
    if (haptics) vibrate(12);
  };

  const manualTap = () => {
    onIncrement();
    feedback();
    setTapPulse((p) => p + 1);
  };

  // Switching dhikr: stop auto, clear completion marker.
  useEffect(() => {
    onPlayingChange(false);
    setJustCompleted(false);
    setCopied(false);
  }, [dhikr.id]);

  // Prime the previous-count tracker when the item or target changes, so a
  // saved count that already equals/exceeds the target does not spuriously
  // log a completion on load. If the current count is past the target but
  // not aligned to it (e.g. target just lowered below the count), stay
  // disarmed until the count is reset below the target.
  useEffect(() => {
    prevCountRef.current = count;
    armedRef.current = !target || count < target || count % target === 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dhikr.id, target]);

  // Completion: log only when the count actually crosses a multiple of the
  // target via an increment while armed; auto-stop. Mounts/loads never
  // trigger this, and lowering the target mid-count cannot fake one.
  useEffect(() => {
    const prev = prevCountRef.current;
    prevCountRef.current = count;
    if (!target || prev === null) return;
    if (count < target) armedRef.current = true;
    if (!armedRef.current) return;
    if (count % target !== 0) return;
    if (Math.floor(prev / target) >= Math.floor(count / target)) return;
    onPlayingChange(false);
    setJustCompleted(true);
    if (bannerTimerRef.current) clearTimeout(bannerTimerRef.current);
    bannerTimerRef.current = setTimeout(() => setJustCompleted(false), 4000);
    if (haptics) vibrate([30, 60, 30]);
    onComplete();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, target, dhikr.id]);

  // Automatic mode timer.
  useEffect(() => {
    if (!playing || mode !== "auto") return;
    const id = setInterval(() => {
      if (target && count >= target) {
        onPlayingChange(false);
        return;
      }
      onIncrement();
      feedback();
      setTapPulse((p) => p + 1);
    }, intervalSec * 1000);
    return () => clearInterval(id);
    // feedback/count intentionally read fresh via closure re-subscription on count change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, mode, intervalSec, count, target, sound, haptics]);

  // Keyboard: Space / Enter taps the counter (unless typing or on another control,
  // where native button activation applies).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.code !== "Space" && e.key !== "Enter") return;
      const t = e.target as HTMLElement | null;
      if (!t) return;
      if (t.closest("input, textarea, select, [contenteditable='true']")) return;
      if (t.closest("button, a")) return; // native activation handles it
      e.preventDefault();
      manualTap();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sound, haptics]);

  const handleCopy = async () => {
    if (await copyText(dhikr.arabic)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const applyCustom = () => {
    const n = parseInt(custom, 10);
    if (Number.isFinite(n) && n > 0) {
      onTargetChange(n);
      setCustom("");
    }
  };

  const R = 96;
  const C = 2 * Math.PI * R;

  return (
    <section id="counter" className="counter-card" aria-label="Dhikr counter">
      <div className="counter-head">
        <div>
          <p className="eyebrow">{cat.en} · <span lang="ar">{cat.ar}</span></p>
          <h2>{dhikr.titleEn}</h2>
          <p className="counter-title-ar" lang="ar">{dhikr.titleAr}</p>
        </div>
        <div className="counter-actions">
          <button type="button" className="btn ghost" onClick={handleCopy}
            aria-label={`Copy Arabic text of ${dhikr.titleEn}`}>
            {copied ? "Copied ✓" : "Copy text"}
          </button>
          <button type="button" className="btn ghost" onClick={onToggleFloating}
            aria-pressed={showFloating}
            aria-label={showFloating ? "Hide floating counter" : "Show floating counter you can drag anywhere"}>
            {showFloating ? "Hide floating" : "Floating counter"}
          </button>
          <button type="button" className="btn ghost" onClick={onOpenPip}
            aria-pressed={pipOpen}
            aria-label="Pop the counter out into a floating window on your desktop that stays on top of other apps">
            {pipOpen ? "Desktop ✓" : "Pop-out"}
          </button>
          <button type="button" className="btn ghost" onClick={onToggleFocus}
            aria-pressed={focusMode}
            aria-label={focusMode ? "Exit focus mode" : "Enter focus mode"}>
            {focusMode ? "Exit focus" : "Focus mode"}
          </button>
        </div>
      </div>

      <p className="dhikr-text" lang="ar" dir="rtl">{dhikr.arabic}</p>
      <p className="dhikr-translation">{dhikr.translationEn}</p>
      <p className="dhikr-source">
        {dhikr.source} · {dhikr.timingEn} · <span lang="ar">{dhikr.timingAr}</span>
      </p>

      {justCompleted && (
        <p className="completed-banner" role="status">
          Alhamdulillah — target reached. <span lang="ar">تقبل الله</span>
        </p>
      )}

      <div className="tap-zone">
        <div className="ring-wrap" aria-hidden="true">
          <svg viewBox="0 0 220 220" className="ring" role="presentation">
            <circle cx="110" cy="110" r={R} className="ring-track" />
            <circle cx="110" cy="110" r={R} className="ring-fill"
              strokeDasharray={C} strokeDashoffset={C - progress * C}
              transform="rotate(-90 110 110)" />
          </svg>
        </div>
        <button
          id="counter-tap"
          ref={tapRef}
          type="button"
          className="tap-button"
          onClick={manualTap}
          aria-label={`Tap to count. Current count ${count}${target ? ` of ${target}` : ""}. Space or Enter also counts.`}
        >
          <span className="tap-pulse" key={tapPulse} aria-hidden="true" />
          <span className="tap-count" aria-live={playing ? "off" : "polite"}>{count}</span>
          <span className="tap-hint">
            {target ? `of ${target} · ${remaining} to go` : "tap · Space · Enter"}
          </span>
        </button>
      </div>

      {target && (
        <div className="progress-track" role="progressbar"
          aria-label="Progress toward target"
          aria-valuemin={0} aria-valuemax={target} aria-valuenow={Math.min(count, target)}>
          <div className="progress-fill" style={{ width: `${progress * 100}%` }} />
        </div>
      )}

      <div className="controls-grid">
        <fieldset className="control-group">
          <legend>Mode</legend>
          <div className="segmented" role="group" aria-label="Counter mode">
            <button type="button" aria-pressed={mode === "manual"}
              className={mode === "manual" ? "seg active" : "seg"}
              onClick={() => { onModeChange("manual"); onPlayingChange(false); }}>Manual</button>
            <button type="button" aria-pressed={mode === "auto"}
              className={mode === "auto" ? "seg active" : "seg"}
              onClick={() => onModeChange("auto")}>Automatic</button>
          </div>
          {mode === "auto" && (
            <div className="auto-controls">
              <div className="auto-row">
                <button type="button" className="btn primary"
                  onClick={() => onPlayingChange(!playing)}
                  aria-pressed={playing}
                  aria-label={playing ? "Pause automatic counting" : "Play automatic counting"}>
                  {playing ? "❚❚ Pause" : "▶ Play"}
                </button>
                <span className="interval-readout" aria-live="polite">
                  every <strong>{intervalSec.toFixed(1)}s</strong> · <span lang="ar">كل {intervalSec.toFixed(1)} ثانية</span>
                </span>
              </div>
              <label className="interval-slider" htmlFor="interval-range">
                <span>0.4s</span>
                <input
                  id="interval-range"
                  type="range"
                  min={0.4}
                  max={10}
                  step={0.1}
                  value={intervalSec}
                  onChange={(e) => onIntervalChange(Number(e.target.value))}
                  aria-label="Interval between each dhikr in seconds, from 0.4 to 10"
                  aria-valuetext={`${intervalSec.toFixed(1)} seconds`}
                />
                <span>10s</span>
              </label>
              <div className="chip-row interval-presets" role="group" aria-label="Interval presets">
                {INTERVAL_PRESETS.map((s) => (
                  <button key={s} type="button"
                    className={Math.abs(intervalSec - s) < 0.05 ? "chip active small-chip" : "chip small-chip"}
                    aria-pressed={Math.abs(intervalSec - s) < 0.05}
                    onClick={() => onIntervalChange(s)}>{s}s</button>
                ))}
              </div>
            </div>
          )}
        </fieldset>

        <fieldset className="control-group">
          <legend>Target</legend>
          <div className="chip-row" role="group" aria-label="Target presets">
            {PRESETS.map((n) => (
              <button key={n} type="button"
                className={target === n ? "chip active" : "chip"}
                aria-pressed={target === n}
                onClick={() => onTargetChange(n)}>{n}</button>
            ))}
            <button type="button"
              className={target === null ? "chip active" : "chip"}
              aria-pressed={target === null}
              onClick={() => onTargetChange(null)}>Open ∞</button>
          </div>
          <div className="custom-target">
            <label htmlFor="custom-target">Custom</label>
            <input id="custom-target" type="number" min={1} inputMode="numeric"
              placeholder="e.g. 786" value={custom}
              onChange={(e) => setCustom(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") applyCustom(); }} />
            <button type="button" className="btn small" onClick={applyCustom}>Set</button>
          </div>
        </fieldset>

        <fieldset className="control-group">
          <legend>Settings</legend>
          <label className="check-row">
            <input type="checkbox" checked={sound} onChange={(e) => onSoundChange(e.target.checked)} />
            Soft sound
          </label>
          <label className="check-row">
            <input type="checkbox" checked={haptics} onChange={(e) => onHapticsChange(e.target.checked)} />
            Vibration
          </label>
          <label className="check-row">
            <input type="checkbox" checked={voice} onChange={(e) => onVoiceChange(e.target.checked)} />
            <span className="nb">Voice-over</span> <span lang="ar">قراءة صوتية للذكر</span>
          </label>
          {voice && (
            <label className="range-row">
              Voice speed · <span lang="ar">سرعة القراءة</span>
              <input type="range" min={0.5} max={2} step={0.1} value={voiceRate}
                aria-label="Voice speed from 0.5 to 2 times, saved for this dhikr"
                aria-valuetext={`${voiceRate.toFixed(1)} times`}
                onChange={(e) => onVoiceRateChange(Number(e.target.value))} />
              <span>{voiceRate.toFixed(1)}×</span>
            </label>
          )}
          {voice && (
            <p className="muted tiny" lang="ar" dir="rtl">
              السرعة محفوظة لكل ذكر على حدة — تُستدعى عند اختياره.
            </p>
          )}
          {voice && <VoiceNotice />}
          <label className="range-row">
            Arabic text size
            <input type="range" min={22} max={52} step={2} value={fontSize}
              aria-label="Arabic font size"
              onChange={(e) => onFontSizeChange(Number(e.target.value))} />
            <span>{fontSize}px</span>
          </label>
          <button type="button" className="btn danger-ghost"
            onClick={() => { onPlayingChange(false); onReset(); }}
            aria-label="Reset current count">
            Reset count
          </button>
        </fieldset>
      </div>
    </section>
  );
}
