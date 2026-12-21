# Dhikr Floating Counter — عدّاد عائم · Browser Extension

A draggable floating dhikr counter that appears over **any website** —
YouTube, Google, lectures, news — and stays there while you browse.

عدّاد أذكار عائم يظهر فوق **أي موقع** — يوتيوب، جوجل، المحاضرات، الأخبار —
ويبقى هناك أثناء تصفحك.

## Install (Chrome / Edge, 1 minute)

1. Open `chrome://extensions` (Edge: `edge://extensions`)
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** and choose this `extension` folder
4. Done — the floating counter appears on every page. Drag it by its top bar.

**التثبيت:** افتح `chrome://extensions` → فعّل **Developer mode** →
**Load unpacked** واختر مجلد `extension` → يظهر العدّاد على كل صفحة،
اسحبه من شريطه العلوي.

## Use

- **Tap the big number** to count manually.
- **▶/❚❚** runs automatic counting; the **every 0.4s–10s** slider sets the
  interval between each dhikr (auto-stops at the target).
- Pick any dhikr from the dropdown (Taj al-Dhikr, Hawqala, Salawat
  al-Ibrahimiyyah, Salat al-Fatih, Ayat al-Kursi…) and a target (3–500 or open).
- **Voice · صوت** reads every dhikr aloud (Arabic text-to-speech) with a
  **0.5–2× speed** slider — the speed is **saved for each dhikr**
  individually, same as the web app.
- **− / ＋** minimizes to a pill; **✕** hides it. Bring it back with the
  keyboard shortcut **Alt+Shift+D** or the toolbar icon button
  (*Show / hide on this page*).
- Position, counts, dhikr choice, target, interval, voice and opacity are
  saved and shared across all sites (`chrome.storage.local`). It always
  starts paused after a reload.
- The widget lives in a Shadow DOM with the highest stacking order, dark
  glass styling readable on light and dark sites (including YouTube),
  and its position is clamped to the viewport.

**الاستخدام:** اضغط الرقم الكبير للعدّ اليدوي، ▶ للعدّ التلقائي،
ومرّر شريط **0.4s–10s** لضبط السرعة. فعّل **صوت** لنطق كل ذكر
بسرعة تتراوح بين 0.5× و 2× **محفوظة لكل ذكر على حدة**. اختصار الإظهار/الإخفاء: **Alt+Shift+D**.

## Notes

- Pages where Chrome blocks extensions (`chrome://`, the Chrome Web
  Store, some PDF viewers) cannot show it — every normal website can.
- Extension counts are stored separately from the full web app
  (`dhikr-app-react`); both persist independently.
- For a floating window over desktop apps outside the browser, use the
  web app's **Float over YouTube & apps** button (Document
  Picture-in-Picture).
