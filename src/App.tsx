import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createRoot, type Root } from "react-dom/client";
import Counter, { type CounterMode } from "./components/Counter";
import FloatingCounter from "./components/FloatingCounter";
import PipCounter from "./components/PipCounter";
import Library, { type CategoryFilter } from "./components/Library";
import { DHIKRS, dhikrById, categoryById, type Dhikr } from "./data/dhikrs";
import { usePersistedState } from "./lib/persist";
import { speakArabic, stopSpeech } from "./lib/speech";

type Theme = "light" | "dark" | "sepia";

interface HistoryEntry {
  dhikrId: string;
  count: number;
  at: string;
  kind: "completed" | "session";
}

const THEME_LABELS: { id: Theme; en: string; ar: string }[] = [
  { id: "light", en: "Light", ar: "فاتح" },
  { id: "dark", en: "Dark", ar: "داكن" },
  { id: "sepia", en: "Sepia", ar: "بني" },
];

export default function App() {
  const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
  const [selectedId, setSelectedId] = usePersistedState("selectedId", DHIKRS[0].id,
    (v) => typeof v === "string" && DHIKRS.some((d) => d.id === v));
  const [countsById, setCountsById] = usePersistedState<Record<string, number>>("counts", {},
    (v) => typeof v === "object" && v !== null && !Array.isArray(v));
  const [target, setTarget] = usePersistedState<number | null>("target", 100,
    (v) => v === null || (isNum(v) && v > 0));
  const [intervalSec, setIntervalSec] = usePersistedState("intervalSec", 2,
    (v) => isNum(v) && v >= 0.4 && v <= 10);
  const [theme, setTheme] = usePersistedState<Theme>("theme", "light",
    (v) => v === "light" || v === "dark" || v === "sepia");
  const [fontSize, setFontSize] = usePersistedState("fontSize", 32,
    (v) => isNum(v) && v >= 22 && v <= 52);
  const [sound, setSound] = usePersistedState("sound", true);
  const [haptics, setHaptics] = usePersistedState("haptics", true);
  const [voice, setVoice] = usePersistedState("voice", false);
  // Default speed for dhikr that don't have their own saved speed yet.
  const [defaultVoiceRate] = usePersistedState("voiceRate", 1,
    (v) => isNum(v) && v >= 0.5 && v <= 2);
  // Per-dhikr voice speed: each dhikr remembers its own rate.
  const [voiceRatesById, setVoiceRatesById] = usePersistedState<Record<string, number>>("voiceRates", {},
    (v) => typeof v === "object" && v !== null && !Array.isArray(v));
  const [lifetime, setLifetime] = usePersistedState("lifetime", 0, isNum);
  const [rounds, setRounds] = usePersistedState("rounds", 0, isNum);
  const [history, setHistory] = usePersistedState<HistoryEntry[]>("history", [], Array.isArray);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [focusMode, setFocusMode] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = usePersistedState<CounterMode>("mode", "manual",
    (v) => v === "manual" || v === "auto");
  const [playing, setPlaying] = useState(false);
  const [showFloating, setShowFloating] = usePersistedState("showFloating", false);

  const handleIntervalChange = useCallback((s: number) => {
    setIntervalSec(Math.min(10, Math.max(0.4, Math.round(s * 10) / 10)));
  }, [setIntervalSec]);

  const dhikr = dhikrById(selectedId);
  const count = countsById[selectedId] ?? 0;
  // The speed in effect for the currently selected dhikr.
  const voiceRate = voiceRatesById[selectedId] ?? defaultVoiceRate;

  const handleVoiceChange = useCallback((on: boolean) => {
    setVoice(on);
    if (!on) stopSpeech();
  }, [setVoice]);

  const handleVoiceRateChange = useCallback((r: number) => {
    const clamped = Math.min(2, Math.max(0.5, Math.round(r * 10) / 10));
    // Save the speed for this dhikr only — every dhikr keeps its own.
    setVoiceRatesById((prev) => ({ ...prev, [selectedId]: clamped }));
    stopSpeech(); // next count speaks at the new rate
  }, [selectedId, setVoiceRatesById]);

  // Stop any recitation when switching to another dhikr.
  useEffect(() => {
    stopSpeech();
  }, [selectedId]);

  // Keep the browser chrome (theme-color) and the page behind the app in step with the theme.
  useEffect(() => {
    const bg = theme === "dark" ? "#101511" : theme === "sepia" ? "#efe6d0" : "#f6f4ee";
    document.documentElement.style.backgroundColor = bg;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
  }, [theme]);

  const increment = useCallback(() => {
    setLifetime((n) => n + 1);
    setCountsById((prev) => ({
      ...prev,
      [selectedId]: (prev[selectedId] ?? 0) + 1,
    }));
    if (voice) speakArabic(dhikrById(selectedId).arabic, voiceRate);
  }, [selectedId, setCountsById, setLifetime, voice, voiceRate]);

  const handleComplete = useCallback(() => {
    setRounds((n) => n + 1);
    setHistory((prev) =>
      [{ dhikrId: selectedId, count: target ?? count, at: new Date().toISOString(), kind: "completed" as const }, ...prev].slice(0, 100),
    );
  }, [selectedId, target, count, setHistory, setRounds]);

  const handleReset = useCallback(() => {
    if (count > 0) {
      const last = history[0];
      const justCompleted =
        last?.kind === "completed" &&
        last.dhikrId === selectedId &&
        last.count === target &&
        Date.now() - new Date(last.at).getTime() < 60_000;
      if (!justCompleted) {
        setHistory((prev) =>
          [{ dhikrId: selectedId, count, at: new Date().toISOString(), kind: "session" as const }, ...prev].slice(0, 100),
        );
      }
    }
    setCountsById((prev) => ({ ...prev, [selectedId]: 0 }));
  }, [count, history, selectedId, target, setCountsById, setHistory]);

  // ── Desktop pop-out (Document Picture-in-Picture) ─────────────────────
  // A real always-on-top OS window that can be dragged anywhere on the
  // computer — over other apps and tabs — while counting continues.
  const pipRef = useRef<{ root: Root; win: Window } | null>(null);
  const pipOpeningRef = useRef(false);
  const [pipOpen, setPipOpen] = useState(false);
  const [pipMsg, setPipMsg] = useState("");

  const selectDhikrInPip = useCallback((id: string) => {
    const d = dhikrById(id);
    setSelectedId(d.id);
    setTarget(d.recommended);
    setPlaying(false);
  }, [setSelectedId, setTarget]);

  const renderPip = useCallback(() => {
    pipRef.current?.root.render(
      <PipCounter
        dhikr={dhikr}
        count={count}
        target={target}
        mode={mode}
        playing={playing}
        onModeChange={setMode}
        onPlayingChange={setPlaying}
        onIncrement={increment}
        onReset={handleReset}
        onSelectDhikr={selectDhikrInPip}
        onClose={() => pipRef.current?.win.close()}
        intervalSec={intervalSec}
        onIntervalChange={handleIntervalChange}
        sound={sound}
        onSoundChange={setSound}
        haptics={haptics}
        onHapticsChange={setHaptics}
        voice={voice}
        onVoiceChange={handleVoiceChange}
        voiceRate={voiceRate}
        onVoiceRateChange={handleVoiceRateChange}
        theme={theme}
        fontSize={fontSize}
      />,
    );
  }, [dhikr, count, target, mode, playing, increment, handleReset, selectDhikrInPip,
    intervalSec, handleIntervalChange, sound, setSound, haptics, setHaptics, theme, fontSize, setMode,
    voice, handleVoiceChange, voiceRate, handleVoiceRateChange]);

  // Keep the pop-out window in sync with app state.
  useEffect(() => {
    if (pipOpen) renderPip();
  }, [pipOpen, renderPip]);

  const openPip = useCallback(async () => {
    setPipMsg("");
    if (pipRef.current) {
      pipRef.current.win.focus();
      return;
    }
    if (pipOpeningRef.current) return; // ignore rapid double-clicks while opening
    pipOpeningRef.current = true;
    const dnd = (window as unknown as {
      documentPictureInPicture?: {
        requestWindow: (opts: { width: number; height: number }) => Promise<Window>;
      };
    }).documentPictureInPicture;
    if (!dnd) {
      pipOpeningRef.current = false;
      setPipMsg("Pop-out desktop windows need Chrome or Edge — the in-page floating counter works everywhere.");
      return;
    }
    try {
      const win = await dnd.requestWindow({ width: 330, height: 440 });
      // Copy the app stylesheet(s) so the pop-out looks identical.
      document.querySelectorAll("style, link[rel='stylesheet']").forEach((node) => {
        win.document.head.appendChild(node.cloneNode(true));
      });
      win.document.title = "Dhikr Counter — عدّاد عائم";
      const container = win.document.createElement("div");
      win.document.body.appendChild(container);
      const root = createRoot(container);
      pipRef.current = { root, win };
      win.addEventListener("pagehide", () => {
        try { root.unmount(); } catch { /* already closed */ }
        pipRef.current = null;
        setPipOpen(false);
      }, { once: true });
      setPipOpen(true);
    } catch {
      setPipMsg("Couldn't open the pop-out window. Click the button directly (the browser requires a real click), use Chrome or Edge, and allow pop-ups for this site.");
    } finally {
      pipOpeningRef.current = false;
    }
  }, []);

  const loadDhikr = useCallback((d: Dhikr) => {
    setSelectedId(d.id);
    // Load with its recommended target when it has one; otherwise open count.
    setTarget(d.recommended);
    setFocusMode(false);
    requestAnimationFrame(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("counter")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      document.getElementById("counter-tap")?.focus({ preventScroll: true });
    });
  }, [setSelectedId, setTarget]);

  const clearHistory = () => setHistory([]);

  // Smooth in-page navigation for the section menu (respects reduced motion).
  const scrollToId = useCallback((id: string, before?: () => void) => {
    before?.();
    setMenuOpen(false);
    requestAnimationFrame(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  }, []);

  // Close the mobile section menu on outside click or Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target;
      if (!(t instanceof Element) || !t.closest(".site-nav")) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const todayCount = useMemo(() => {
    const day = new Date().toDateString();
    return history
      .filter((h) => new Date(h.at).toDateString() === day)
      .reduce((s, h) => s + h.count, 0);
  }, [history]);

  return (
    <div
      className={`app${focusMode ? " focus-mode" : ""}`}
      data-theme={theme}
      style={{ "--dhikr-size": `${fontSize}px` } as CSSProperties}
    >
      {!focusMode && (
        <>
          <nav className={`site-nav${menuOpen ? " open" : ""}`} aria-label="Page sections">
            <div className="nav-inner">
              <ul className="nav-list" id="nav-menu">
                <li>
                  <a href="#counter" onClick={(e) => { e.preventDefault(); scrollToId("counter"); }}>
                    Counter · <span lang="ar">العدّاد</span>
                  </a>
                </li>
                <li>
                  <a href="#progress" onClick={(e) => { e.preventDefault(); scrollToId("progress"); }}>
                    Progress · <span lang="ar">تقدّمك</span>
                  </a>
                </li>
                <li>
                  <a href="#progress" onClick={(e) => {
                    e.preventDefault();
                    scrollToId("progress", () => setShowHistory(true));
                  }}>
                    History · <span lang="ar">السجل</span>
                  </a>
                </li>
                <li>
                  <a href="#library" onClick={(e) => { e.preventDefault(); scrollToId("library"); }}>
                    Library · <span lang="ar">المكتبة</span>
                  </a>
                </li>
              </ul>
              <button
                type="button"
                className="nav-toggle"
                aria-expanded={menuOpen}
                aria-controls="nav-menu"
                onClick={() => setMenuOpen((o) => !o)}
              >
                <span className="bars" aria-hidden="true"><i /><i /><i /></span>
                Menu · <span lang="ar">القائمة</span>
              </button>
            </div>
          </nav>
          <header className="app-header">
          <div className="brand">
            <p className="brand-ar" lang="ar">أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ</p>
            <p className="brand-sub">“Verily, in the remembrance of Allah do hearts find rest.” — Qur'an 13:28</p>
            <h1>Dhikr Counter <span lang="ar" className="brand-title-ar">— عدّاد التسبيح والأذكار</span></h1>
            <p className="muted">
              Istighfar, Taj al-Dhikr, Salawat ﷺ, Hawqala and essential Awrad —
              a calm counter that remembers your place.
            </p>
          </div>
          <div className="header-controls">
            <div className="segmented" role="group" aria-label="Theme">
              {THEME_LABELS.map((t) => (
                <button key={t.id} type="button"
                  className={theme === t.id ? "seg active" : "seg"}
                  aria-pressed={theme === t.id}
                  onClick={() => setTheme(t.id)}>
                  {t.en} · <span lang="ar">{t.ar}</span>
                </button>
              ))}
            </div>
            <button type="button" className="btn ghost" onClick={() => setShowFloating((f) => !f)}
              aria-pressed={showFloating}
              aria-label="Toggle the floating counter you can drag anywhere on the screen">
              Floating counter · <span lang="ar">عدّاد عائم</span>
            </button>
            <button type="button" className={pipOpen ? "btn ghost" : "btn primary"} onClick={() => void openPip()}
              aria-pressed={pipOpen}
              aria-label="Open the counter as a floating window on your desktop, always on top of YouTube, Google and other apps">
              {pipOpen ? "Desktop window ✓" : "Float over YouTube & apps"} · <span lang="ar">نافذة عائمة</span>
            </button>
            <button type="button" className="btn ghost" onClick={() => setFocusMode(true)}
              aria-pressed={focusMode}>
              Focus mode
            </button>
            {pipMsg && (
              <p className="pip-msg" role="status">{pipMsg}</p>
            )}
          </div>
          </header>
        </>
      )}

      <main className="main">
        <Counter
          dhikr={dhikr}
          count={count}
          onIncrement={increment}
          onReset={handleReset}
          onComplete={handleComplete}
          target={target}
          onTargetChange={setTarget}
          intervalSec={intervalSec}
          onIntervalChange={handleIntervalChange}
          sound={sound}
          onSoundChange={setSound}
          haptics={haptics}
          onHapticsChange={setHaptics}
          voice={voice}
          onVoiceChange={handleVoiceChange}
          voiceRate={voiceRate}
          onVoiceRateChange={handleVoiceRateChange}
          fontSize={fontSize}
          onFontSizeChange={setFontSize}
          focusMode={focusMode}
          onToggleFocus={() => setFocusMode((f) => !f)}
          mode={mode}
          onModeChange={setMode}
          playing={playing}
          onPlayingChange={setPlaying}
          showFloating={showFloating}
          onToggleFloating={() => setShowFloating((f) => !f)}
          pipOpen={pipOpen}
          onOpenPip={() => void openPip()}
        />

        {!focusMode && (
          <>
            <section id="progress" className="stats-card" aria-label="Your progress">
              <div className="stats-row">
                <div><strong>{lifetime.toLocaleString()}</strong><span>total counted</span></div>
                <div><strong>{rounds.toLocaleString()}</strong><span>targets completed</span></div>
                <div><strong>{todayCount.toLocaleString()}</strong><span>counted in logged sessions today*</span></div>
                <div><strong>{Object.values(countsById).filter((n) => n > 0).length}</strong><span>dhikr in progress</span></div>
              </div>
              <div className="stats-actions">
                <button type="button" className="btn ghost" onClick={() => setShowHistory((s) => !s)}
                  aria-expanded={showHistory}>
                  {showHistory ? "Hide history" : `History (${history.length})`}
                </button>
                {history.length > 0 && (
                  <button type="button" className="btn danger-ghost" onClick={clearHistory}>
                    Clear history
                  </button>
                )}
              </div>
              {showHistory && (
                history.length === 0 ? (
                  <p className="muted small">No completed or saved sessions yet. Reach a target or reset a count to log one.</p>
                ) : (
                  <ul className="history-list">
                    {history.slice(0, 12).map((h, i) => {
                      const d = dhikrById(h.dhikrId);
                      return (
                        <li key={`${h.at}-${i}`}>
                          <span>{d.titleEn} — {h.count}×</span>
                          <span className="muted small">
                            {h.kind === "completed" ? "target reached" : "session"} ·{" "}
                            {new Date(h.at).toLocaleString(undefined, {
                              month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
                            })}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )
              )}
              <p className="muted tiny">*Counts from logged completed/saved sessions entered today; in-progress counts are saved per dhikr automatically.</p>
            </section>

            <Library
              query={query}
              onQueryChange={setQuery}
              category={category}
              onCategoryChange={setCategory}
              countsById={countsById}
              activeId={selectedId}
              onUse={loadDhikr}
            />
          </>
        )}
      </main>

      {!focusMode && (
        <footer className="app-footer">
          <p>
            Texts are Qur'an and authentic/attributed reports as cited on each card
            ({categoryById(dhikr.category).ar}). Counts are habits, not quotas — sincerity and presence come first.
          </p>
          <p className="muted tiny">Progress is stored only in your browser (localStorage).</p>
        </footer>
      )}

      {showFloating && (
        <FloatingCounter
          dhikr={dhikr}
          count={count}
          target={target}
          mode={mode}
          playing={playing}
          onModeChange={setMode}
          onPlayingChange={setPlaying}
          onIncrement={increment}
          onReset={handleReset}
          onClose={() => setShowFloating(false)}
          intervalSec={intervalSec}
          sound={sound}
          haptics={haptics}
          voice={voice}
          onVoiceChange={handleVoiceChange}
          voiceRate={voiceRate}
          onVoiceRateChange={handleVoiceRateChange}
        />
      )}
    </div>
  );
}
