# Dhikr Counter — عدّاد التسبيح والأذكار

**🌐 Live: https://ettouktio.github.io/dhikr-counter/** · **📦 Repo: https://github.com/ettouktio/dhikr-counter**

> *أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ*
> “Verily, in the remembrance of Allah do hearts find rest.” — Qur'an 13:28

A calm, distraction-free dhikr counter with **voice-over**, a **draggable
floating counter**, an **always-on-top desktop window**, and a **browser
extension** that floats over any website (YouTube, Google, …).

عدّاد أذكار هادئ بلا مشتّتات، مع **قراءة صوتية** لكل ذكر، و**عدّاد عائم**
قابل للسحب، و**نافذة سطح مكتب** فوق كل شيء، و**إضافة متصفح** تظهر فوق أي موقع.

## Features — المميزات

- **28 dhikr in 6 categories** by virtue/purpose: Istighfar & Taj al-Dhikr,
  Salawat (Al-Ibrahimiyyah, Salat al-Fatih), Rizq, Distress & Grief,
  Ease in Worship, and essential Awrad (Al-Fatihah, Ayat al-Kursi,
  Al-Ikhlas…). Every card carries vocalized Arabic, the recommended count,
  a translation, and an **attributed** virtue with its source — nothing
  is invented.
- **Manual counter** — tap, or press **Space / Enter**; soft tick sound,
  vibration, presets 3 / 7 / 33 / 100 / 500 / 1000 / custom / open ∞,
  reset, and a completion banner.
- **Automatic counter** — play/pause with an interval slider from
  **0.4s to 10s**, presets, and auto-stop when the target is reached.
- **Voice-over (Arabic TTS)** — every count reads the dhikr aloud with a
  **0.5×–2× speed** slider that is **saved per dhikr** (each dhikr
  remembers its own speed), in the main counter, the floating counter,
  the desktop pop-out, and the browser extension.
- **Floating counter (in-page)** — draggable anywhere on the page,
  minimizable to a pill, position remembered, works in manual & auto mode.
- **Desktop pop-out window** — a real always-on-top window
  (Document Picture-in-Picture, Chrome/Edge) that floats over other apps.
- **Browser extension** (Manifest V3) — the same floating counter over
  *any* website, with counts shared across all sites, `Alt+Shift+D` toggle.
- **Search & category tabs**, light / dark / sepia themes, adjustable
  Arabic font size, focus mode, copy-text button, history & stats —
  everything saved locally in your browser (localStorage), nothing sent
  anywhere.

**مختصر:** عدّ يدوي (مسافة/Enter) أو تلقائي (0.4–10 ثوانٍ)، قراءة صوتية
عربية بسرعة قابلة للتغيير، عدّاد عائم يُسحب فوق الصفحة، نافذة عائمة فوق
برامج سطح المكتب، وإضافة متصفح تظهر فوق يوتيوب وجوجل، مع بحث وتصنيفات
ومظهر فاتح/داكن/بني ووضع التركيز وسجل الإحصاءات.

## Quick start — البدء السريع

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build
```

Requires Node 18+.

Every push to `main` auto-deploys to GitHub Pages via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
(<https://ettouktio.github.io/dhikr-counter/>).

## Browser extension — إضافة المتصفح

1. Open `chrome://extensions` (Edge: `edge://extensions`)
2. Enable **Developer mode**
3. **Load unpacked** → select the `extension/` folder
4. The floating counter appears on every page — drag it by its top bar.
   Toggle with **Alt+Shift+D** or the toolbar popup.

See [`extension/README.md`](extension/README.md) for details.

## Voice-over — القراءة الصوتية

Enable **Voice-over · قراءة صوتية** in the counter Settings, the floating
counter, the pop-out window, or the extension. Each count speaks the
dhikr in Arabic (`ar-SA`, system voices via the Web Speech API) and the
speed slider (0.5×–2×) applies everywhere. No audio files, no network.

Requires an **Arabic system voice** (e.g. Windows: Settings › Time &
language › Language & region › Arabic › Speech). If none is installed,
the app shows a bilingual notice instead of failing silently.

فعّل **القراءة الصوتية** من إعدادات العدّاد أو من أي نافذة عائمة؛
ينطق كل ذكر بالعربية عبر أصوات النظام مع شريط سرعة 0.5×–2×
**محفوظ لكل ذكر على حدة**، بلا ملفات صوتية وبلا إنترنت.

يتطلب **صوتًا عربيًا مثبّتًا على النظام**؛ وإن لم يكن مثبّتًا تظهر
إشعار ثنائي اللغة بدل الصمت الكامل.

## Project structure — بنية المشروع

```
src/
  App.tsx                 root state: counter, theme, voice, pop-out window
  components/
    Counter.tsx           main counter (manual/auto, targets, settings)
    FloatingCounter.tsx   draggable in-page floating counter
    PipCounter.tsx        desktop pop-out (Document PiP) window
    Library.tsx           search + category tabs
    DhikrCard.tsx         card: Arabic, virtue, source, load-into-counter
  data/dhikrs.ts          all 28 dhikr + 6 categories (edit here)
  lib/speech.ts           Arabic text-to-speech helper
  persist.ts / index.css  storage, sounds, themes & styles
extension/                Manifest V3 floating counter for all sites
```

## Data & sources — المنهجية

Every text is Qur'an or an attributed report, and each card cites its
source (e.g. *Sahih al-Bukhari 6306*). Virtues are never invented — if a
source is not established, the card says so. Counts are habits, not
quotas: sincerity and presence come first.

## Privacy — الخصوصية

100% local. Counts, history and settings live in your browser's
localStorage (web) or `chrome.storage.local` (extension). No accounts,
no analytics, no network requests.

## License

MIT
