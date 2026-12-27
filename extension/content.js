/* Dhikr Floating Counter — content script.
 * Injects a draggable floating counter (Shadow DOM, immune to site CSS)
 * over ANY website: YouTube, Google, news, lectures…
 * State persists in chrome.storage.local (shared across all sites).
 * Falls back to localStorage when chrome.storage is unavailable (testing).
 */
(function () {
  "use strict";
  if (window.__dhikrFloatInjected) return;
  window.__dhikrFloatInjected = true;

  var KEY = "dhikrFloatStateV1";

  var ADHKAR = [
    { id: "taj", en: "Sayyid al-Istighfar (Taj al-Dhikr)", ar: "سيد الاستغفار — تاج الذكر", target: 1,
      text: "اللَّهُمَّ أَنْتَ رَبِّي، لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ" },
    { id: "astaghfirullah", en: "Astaghfirullah wa Atubu Ilayh", ar: "أستغفر الله وأتوب إليه", target: 100,
      text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ" },
    { id: "astaghfir-azim", en: "Astaghfirullah al-'Azim", ar: "أستغفر الله العظيم الحي القيوم", target: 100,
      text: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ" },
    { id: "hawqala", en: "Hawqala", ar: "لا حول ولا قوة إلا بالله", target: 100,
      text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ" },
    { id: "ibrahimiyyah", en: "Al-Salawat al-Ibrahimiyyah", ar: "الصلاة الإبراهيمية", target: null,
      text: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ" },
    { id: "fatih", en: "Salat al-Fatih", ar: "صلاة الفاتح", target: null,
      text: "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ الْفَاتِحِ لِمَا أُغْلِقَ، وَالْخَاتِمِ لِمَا سَبَقَ، نَاصِرِ الْحَقِّ بِالْحَقِّ، وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ، وَعَلَى آلِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ" },
    { id: "salawat", en: "Short Salawat", ar: "اللهم صل وسلم على نبينا محمد", target: 100,
      text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ" },
    { id: "tahlil", en: "La Ilaha Illallah Wahdahu", ar: "لا إله إلا الله وحده لا شريك له", target: 100,
      text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ" },
    { id: "tasbih", en: "Subhanallahi wa Bihamdihi", ar: "سبحان الله وبحمده", target: 100,
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ" },
    { id: "hasbi", en: "Hasbi Allah (×7)", ar: "حسبي الله لا إله إلا هو", target: 7,
      text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ" },
    { id: "yunus", en: "Dua of Yunus", ar: "دعاء ذي النون", target: null,
      text: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ" },
    { id: "hayyu", en: "Ya Hayyu Ya Qayyum", ar: "يا حي يا قيوم برحمتك أستغيث", target: 3,
      text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ" },
    { id: "after-prayer", en: "Allahumma A'inni (after prayer)", ar: "اللهم أعني على ذكرك", target: 1,
      text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ" },
    { id: "kursi", en: "Ayat al-Kursi", ar: "آية الكرسي", target: 1,
      text: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ" }
  ];

  var DEFAULTS = {
    dhikrId: "taj",
    counts: {},
    target: 1,
    intervalSec: 2,
    pos: null,
    minimized: false,
    visible: true,
    sound: false,
    voice: false,
    voiceRate: 1,
    voiceRates: {},
    opacity: 96
  };
  var state = Object.assign({}, DEFAULTS);
  var playing = false;
  var timer = null;
  var saveTimeout = null;

  function storageGet() {
    return new Promise(function (resolve) {
      try {
        if (window.chrome && chrome.storage && chrome.storage.local) {
          chrome.storage.local.get(KEY, function (obj) { resolve((obj && obj[KEY]) || {}); });
        } else {
          resolve(JSON.parse(localStorage.getItem(KEY) || "{}"));
        }
      } catch (e) { resolve({}); }
    });
  }
  function save() {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(function () {
      try {
        if (window.chrome && chrome.storage && chrome.storage.local) {
          var o = {}; o[KEY] = state; chrome.storage.local.set(o);
        } else {
          localStorage.setItem(KEY, JSON.stringify(state));
        }
      } catch (e) { /* private mode etc. */ }
    }, 120);
  }

  var CSS = `
    :host { all: initial; }
    * { box-sizing: border-box; font-family: system-ui, 'Segoe UI', Roboto, sans-serif; }
    .fc {
      position: fixed; z-index: 2147483646; width: 248px; color: #edf3ee;
      background: rgba(16, 22, 18, 0.92); backdrop-filter: blur(14px) saturate(1.3);
      -webkit-backdrop-filter: blur(14px) saturate(1.3);
      border: 1px solid rgba(255,255,255,0.16); border-radius: 20px;
      box-shadow: 0 18px 48px rgba(0,0,0,0.45), 0 4px 14px rgba(0,0,0,0.3);
      overflow: hidden; user-select: none; animation: fcin .2s ease-out;
      display: flex; flex-direction: column; max-height: calc(100vh - 24px);
    }
    .fc.min { max-height: none; }
    @keyframes fcin { from { opacity: 0; transform: scale(.94); } to { opacity: 1; transform: none; } }
    .fc-rightbottom { right: 16px; bottom: 16px; }
    .handle {
      display: flex; align-items: center; gap: 8px; padding: 9px 8px 9px 12px;
      background: linear-gradient(135deg, rgba(127,199,155,0.28), transparent 75%);
      cursor: grab; touch-action: none;
    }
    .handle:active { cursor: grabbing; }
    .grip { color: #7fc79b; font-size: 1rem; line-height: 1; }
    .htitle { flex: 1; min-width: 0; font-size: 1.02rem; line-height: 1.5; text-align: right;
      font-family: Georgia, 'Times New Roman', serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .hbtns { display: inline-flex; gap: 4px; }
    .ibtn { width: 26px; height: 26px; border-radius: 50%; border: 0; background: transparent; color: #a9bcae;
      cursor: pointer; font-size: .95rem; display: inline-flex; align-items: center; justify-content: center; }
    .ibtn:hover { background: rgba(127,199,155,0.2); color: #7fc79b; }
    .ibtn.bordered { border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.06); }
    .body { padding: 4px 14px 14px; display: grid; gap: 9px; overflow-y: auto; }
    .fc.min .body { display: none; }
    .fc:not(.min) .mini { display: none; }
    select { width: 100%; background: rgba(255,255,255,0.07); color: #edf3ee; border: 1px solid rgba(255,255,255,0.16);
      border-radius: 10px; padding: 7px 9px; font-size: .85rem; }
    select option { color: #111; }
    .arabic { font-family: Georgia, 'Times New Roman', serif; font-size: 1.08rem; line-height: 1.95; text-align: right;
      max-height: 76px; overflow-y: auto; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px; padding: 7px 10px; margin: 0; }
    .tap { display: flex; flex-direction: column; align-items: center; gap: 1px; width: 100%;
      background: radial-gradient(circle at 50% 30%, rgba(127,199,155,0.3), rgba(255,255,255,0.03) 75%);
      border: 2px solid #7fc79b; border-radius: 18px; color: #edf3ee; cursor: pointer; padding: 9px 8px;
      touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
    .tap:active { transform: scale(.985); }
    .count { font-size: 2.5rem; font-weight: 700; line-height: 1.05; font-variant-numeric: tabular-nums; }
    .hint { color: #9fb3a5; font-size: .78rem; font-weight: 600; }
    .track { height: 6px; background: rgba(255,255,255,0.12); border-radius: 999px; overflow: hidden; }
    .fill { height: 100%; background: #7fc79b; border-radius: 999px; transition: width .25s ease; }
    .controls { display: flex; align-items: center; gap: 10px; }
    .play { width: 40px; height: 40px; border-radius: 50%; border: 0; flex: none; background: #7fc79b; color: #102018;
      cursor: pointer; font-size: .9rem; display: inline-flex; align-items: center; justify-content: center; }
    .play:hover { filter: brightness(1.08); }
    .badge { flex: 1; text-align: center; font-size: .8rem; font-weight: 700; color: #9fb3a5; font-variant-numeric: tabular-nums; }
    .row { display: flex; align-items: center; gap: 8px; font-size: .78rem; font-weight: 600; color: #9fb3a5; }
    .row input[type=range] { flex: 1; min-width: 0; accent-color: #7fc79b; }
    .row select { width: auto; flex: 1; }
    .checks { display: flex; gap: 14px; font-size: .8rem; color: #9fb3a5; }
    .checks label { display: flex; gap: 5px; align-items: center; cursor: pointer; }
    .vnotice { font-size: .74rem; line-height: 1.55; color: #9fb3a5; background: rgba(255,255,255,0.05);
      border: 1px dashed rgba(255,255,255,0.22); border-radius: 10px; padding: 7px 9px; }
    .vnotice span[lang="ar"] { display: block; margin-top: 2px; }
    .fc.min { width: auto; border-radius: 999px; }
    .mini { display: flex; align-items: center; gap: 8px; padding: 2px 10px 9px 12px; }
    .mini-count { background: transparent; border: 0; color: #edf3ee; cursor: pointer;
      font-size: 1.3rem; font-weight: 700; padding: 2px 4px; font-variant-numeric: tabular-nums; }
    .mini-play { width: 30px; height: 30px; border-radius: 50%; border: 0; background: #7fc79b; color: #102018;
      cursor: pointer; font-size: .72rem; display: inline-flex; align-items: center; justify-content: center; flex: none; }
  `;

  var host, root, el = {};
  var audioCtx = null;

  function current() {
    for (var i = 0; i < ADHKAR.length; i++) if (ADHKAR[i].id === state.dhikrId) return ADHKAR[i];
    return ADHKAR[0];
  }
  function count() { return state.counts[state.dhikrId] || 0; }

  function playTick() {
    if (!state.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(620, t);
      o.frequency.exponentialRampToValueAtTime(420, t + 0.07);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.04, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t + 0.1);
    } catch (e) { /* silent */ }
  }

  function stopSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* unsupported */ }
  }
  // True when the OS provides at least one Arabic text-to-speech voice.
  function hasArabicVoice() {
    try {
      var voices = (window.speechSynthesis && window.speechSynthesis.getVoices()) || [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf("ar") === 0) return true;
      }
    } catch (e) { /* unsupported */ }
    return false;
  }
  // Voice speed saved for the current dhikr; falls back to the default rate.
  function currentVoiceRate() {
    var r = state.voiceRates && state.voiceRates[state.dhikrId];
    if (typeof r === "number" && r >= 0.5 && r <= 2) return r;
    var d = Number(state.voiceRate);
    return d >= 0.5 && d <= 2 ? d : 1;
  }
  function speak(text) {
    if (!state.voice) return;
    try {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = "ar-SA";
      var voices = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf("ar") === 0) { u.voice = voices[i]; break; }
      }
      u.rate = currentVoiceRate();
      u.pitch = 1;
      window.speechSynthesis.speak(u);
    } catch (e) { /* speech unavailable — counting continues silently */ }
  }

  function increment(fromAuto) {
    state.counts[state.dhikrId] = count() + 1;
    if (!fromAuto) playTick();
    if (state.voice) speak(current().text);
    save();
    render();
    if (state.target && state.counts[state.dhikrId] === state.target) stopAuto();
  }

  function startAuto() {
    stopAuto(true);
    playing = true;
    timer = setInterval(function () {
      if (state.target && count() >= state.target) { stopAuto(); return; }
      increment(true);
      playTick();
    }, state.intervalSec * 1000);
    render();
  }
  function stopAuto(keepTimerSilent) {
    playing = false;
    if (timer) { clearInterval(timer); timer = null; }
    if (!keepTimerSilent) render();
  }

  function clampPos(x, y) {
    var w = (el.wrap && el.wrap.offsetWidth) || 248;
    var h = (el.wrap && el.wrap.offsetHeight) || 260;
    return {
      x: Math.min(Math.max(0, x), Math.max(0, window.innerWidth - w)),
      y: Math.min(Math.max(0, y), Math.max(0, window.innerHeight - h))
    };
  }
  function applyPos() {
    if (!el.wrap) return;
    if (state.pos) {
      var p = clampPos(state.pos.x, state.pos.y);
      el.wrap.style.left = p.x + "px";
      el.wrap.style.top = p.y + "px";
      el.wrap.style.right = "auto";
      el.wrap.style.bottom = "auto";
    } else {
      el.wrap.classList.add("fc-rightbottom");
    }
  }

  function render() {
    if (!el.wrap) return;
    var d = current();
    var c = count();
    el.wrap.classList.toggle("min", !!state.minimized);
    el.wrap.style.opacity = String((state.opacity || 96) / 100);
    host.style.display = state.visible === false ? "none" : "";
    if (el.htitle) el.htitle.textContent = d.ar;
    if (state.minimized) {
      if (el.miniCount) el.miniCount.textContent = String(c);
      if (el.miniPlay) el.miniPlay.textContent = playing ? "❚❚" : "▶";
      return;
    }
    if (el.arabic) el.arabic.textContent = d.text;
    if (el.count) el.count.textContent = String(c);
    if (el.hint) {
      el.hint.textContent = state.target
        ? ("of " + state.target + (c >= state.target ? " ✓" : " · " + Math.max(0, state.target - c) + " to go"))
        : "tap to count";
    }
    if (el.fill) el.fill.style.width = state.target ? Math.min(100, (c / state.target) * 100) + "%" : "0%";
    if (el.play) el.play.textContent = playing ? "❚❚" : "▶";
    if (el.badge) el.badge.textContent = playing ? ("Auto · " + Number(state.intervalSec).toFixed(1) + "s") : "Manual";
    if (el.intervalVal) el.intervalVal.textContent = Number(state.intervalSec).toFixed(1) + "s";
    if (el.voiceRange) {
      el.voiceRange.closest(".vrow").style.display = state.voice ? "" : "none";
      el.voiceRange.value = String(currentVoiceRate());
      if (el.voiceVal) el.voiceVal.textContent = currentVoiceRate().toFixed(1) + "×";
    }
    if (el.voiceIn) el.voiceIn.checked = !!state.voice;
    if (el.vnotice) el.vnotice.hidden = !(state.voice && !hasArabicVoice());
  }

  function build() {
    host = document.createElement("div");
    host.id = "dhikr-float-host";
    host.style.cssText = "position:fixed;inset:0;width:0;height:0;z-index:2147483647;pointer-events:none;";
    root = host.attachShadow({ mode: "open" });
    var style = document.createElement("style");
    style.textContent = CSS;
    root.appendChild(style);

    var wrap = document.createElement("div");
    wrap.className = "fc";
    wrap.style.pointerEvents = "auto";
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", "Floating dhikr counter — drag it anywhere");
    root.appendChild(wrap);
    el.wrap = wrap;

    var handle = document.createElement("div");
    handle.className = "handle";
    handle.title = "Drag anywhere · اسحب لأي مكان";
    handle.innerHTML =
      '<span class="grip">⠿</span>' +
      '<span class="htitle"></span>' +
      '<span class="hbtns">' +
      '<button type="button" class="ibtn minbtn" aria-label="Minimize">−</button>' +
      '<button type="button" class="ibtn closebtn" aria-label="Hide floating counter">✕</button>' +
      "</span>";
    wrap.appendChild(handle);
    el.htitle = handle.querySelector(".htitle");

    var body = document.createElement("div");
    body.className = "body";
    wrap.appendChild(body);

    var sel = document.createElement("select");
    sel.setAttribute("aria-label", "Choose dhikr");
    ADHKAR.forEach(function (d) {
      var o = document.createElement("option");
      o.value = d.id; o.textContent = d.en;
      sel.appendChild(o);
    });
    sel.value = state.dhikrId;
    body.appendChild(sel);
    el.select = sel;

    var arabic = document.createElement("p");
    arabic.className = "arabic";
    arabic.setAttribute("lang", "ar");
    arabic.setAttribute("dir", "rtl");
    body.appendChild(arabic);
    el.arabic = arabic;

    var tap = document.createElement("button");
    tap.type = "button";
    tap.className = "tap";
    tap.innerHTML = '<span class="count"></span><span class="hint"></span>';
    body.appendChild(tap);
    el.count = tap.querySelector(".count");
    el.hint = tap.querySelector(".hint");

    var track = document.createElement("div");
    track.className = "track";
    track.innerHTML = '<div class="fill"></div>';
    body.appendChild(track);
    el.fill = track.querySelector(".fill");

    var controls = document.createElement("div");
    controls.className = "controls";
    controls.innerHTML =
      '<button type="button" class="play" aria-label="Play or pause automatic counting">▶</button>' +
      '<span class="badge">Manual</span>' +
      '<button type="button" class="ibtn bordered reset" aria-label="Reset count">↺</button>';
    body.appendChild(controls);
    el.play = controls.querySelector(".play");
    el.badge = controls.querySelector(".badge");

    var irow = document.createElement("div");
    irow.className = "row";
    irow.innerHTML = '<span>every</span><input type="range" min="0.4" max="10" step="0.1" aria-label="Interval seconds 0.4 to 10"><span class="ival"></span>';
    body.appendChild(irow);
    el.interval = irow.querySelector("input");
    el.interval.value = String(state.intervalSec);
    el.intervalVal = irow.querySelector(".ival");

    var vrow = document.createElement("div");
    vrow.className = "row vrow";
    vrow.innerHTML = '<span title="Speed is saved for each dhikr · السرعة محفوظة لكل ذكر">voice</span><input type="range" min="0.5" max="2" step="0.1" aria-label="Voice speed 0.5 to 2 times, saved for this dhikr"><span class="vval"></span>';
    body.appendChild(vrow);
    el.voiceRange = vrow.querySelector("input");
    el.voiceRange.value = String(currentVoiceRate());
    el.voiceVal = vrow.querySelector(".vval");

    var trow = document.createElement("div");
    trow.className = "row";
    trow.innerHTML =
      "<span>target</span>" +
      '<select aria-label="Target count">' +
      [3, 7, 33, 100, 500].map(function (n) { return '<option value="' + n + '">' + n + "</option>"; }).join("") +
      '<option value="">open ∞</option></select>';
    body.appendChild(trow);
    el.targetSel = trow.querySelector("select");
    el.targetSel.value = state.target ? String(state.target) : "";

    var orow = document.createElement("div");
    orow.className = "row";
    orow.innerHTML = '<span>opacity</span><input type="range" min="45" max="100" step="1" aria-label="Opacity percent"><span class="oval"></span>';
    body.appendChild(orow);
    el.opacityIn = orow.querySelector("input");
    el.opacityIn.value = String(state.opacity || 96);
    el.opacityVal = orow.querySelector(".oval");

    var checks = document.createElement("div");
    checks.className = "checks";
    checks.innerHTML = '<label><input type="checkbox" class="snd"> sound</label><label><input type="checkbox" class="vce"> voice · صوت</label>';
    body.appendChild(checks);
    el.soundIn = checks.querySelector(".snd");
    el.soundIn.checked = !!state.sound;
    el.voiceIn = checks.querySelector(".vce");
    el.voiceIn.checked = !!state.voice;

    var vnotice = document.createElement("div");
    vnotice.className = "vnotice";
    vnotice.setAttribute("role", "status");
    vnotice.hidden = true;
    vnotice.innerHTML =
      "No Arabic voice installed — voice-over is silent. " +
      '<span lang="ar" dir="rtl">لا يوجد صوت عربي — القراءة صامتة.</span>';
    body.appendChild(vnotice);
    el.vnotice = vnotice;
    // Chrome loads system voices asynchronously — re-check when they arrive.
    try {
      if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
        window.speechSynthesis.addEventListener("voiceschanged", render);
      }
    } catch (e) { /* unsupported */ }

    var mini = document.createElement("div");
    mini.className = "mini";
    mini.innerHTML =
      '<button type="button" class="mini-count" aria-label="Tap to count">0</button>' +
      '<button type="button" class="mini-play" aria-label="Play or pause">▶</button>';
    wrap.appendChild(mini);
    el.mini = mini;
    el.miniCount = mini.querySelector(".mini-count");
    el.miniPlay = mini.querySelector(".mini-play");

    // ── interactions ──
    tap.addEventListener("click", function () { increment(false); });
    el.miniCount.addEventListener("click", function () { increment(false); });
    el.play.addEventListener("click", function () { playing ? stopAuto() : startAuto(); });
    el.miniPlay.addEventListener("click", function () { playing ? stopAuto() : startAuto(); });
    controls.querySelector(".reset").addEventListener("click", function () {
      stopAuto(true);
      stopSpeech();
      state.counts[state.dhikrId] = 0;
      save(); render();
    });
    sel.addEventListener("change", function () {
      stopAuto(true);
      stopSpeech();
      state.dhikrId = sel.value;
      var d = current();
      state.target = d.target;
      el.targetSel.value = state.target ? String(state.target) : "";
      save(); render();
    });
    el.targetSel.addEventListener("change", function () {
      state.target = el.targetSel.value ? parseInt(el.targetSel.value, 10) : null;
      save(); render();
    });
    el.interval.addEventListener("input", function () {
      state.intervalSec = Math.min(10, Math.max(0.4, Math.round(parseFloat(el.interval.value) * 10) / 10));
      save(); render();
      if (playing) startAuto();
    });
    el.opacityIn.addEventListener("input", function () {
      state.opacity = parseInt(el.opacityIn.value, 10);
      el.opacityVal.textContent = state.opacity + "%";
      save(); render();
    });
    el.soundIn.addEventListener("change", function () {
      state.sound = el.soundIn.checked;
      save();
    });
    el.voiceIn.addEventListener("change", function () {
      state.voice = el.voiceIn.checked;
      if (!state.voice) stopSpeech();
      save(); render();
    });
    el.voiceRange.addEventListener("input", function () {
      // Save the speed for this dhikr only — every dhikr keeps its own.
      state.voiceRates = state.voiceRates || {};
      state.voiceRates[state.dhikrId] = Math.min(2, Math.max(0.5, Math.round(parseFloat(el.voiceRange.value) * 10) / 10));
      stopSpeech(); // next dhikr speaks at the new speed
      save(); render();
    });
    handle.querySelector(".minbtn").addEventListener("click", function () {
      state.minimized = !state.minimized;
      this.textContent = state.minimized ? "＋" : "−";
      save(); render(); applyPos();
    });
    handle.querySelector(".closebtn").addEventListener("click", function () {
      stopAuto(true);
      stopSpeech();
      state.visible = false;
      save(); render();
    });

    // ── dragging (handle only, works with mouse + touch) ──
    var drag = null;
    handle.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      var r = wrap.getBoundingClientRect();
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId };
      try { handle.setPointerCapture(e.pointerId); } catch (err) { /* synthetic */ }
    });
    handle.addEventListener("pointermove", function (e) {
      if (!drag || drag.id !== e.pointerId) return;
      var p = clampPos(e.clientX - drag.dx, e.clientY - drag.dy);
      state.pos = p;
      applyPos();
    });
    function endDrag(e) { if (drag && drag.id === e.pointerId) { drag = null; save(); } }
    handle.addEventListener("pointerup", endDrag);
    handle.addEventListener("pointercancel", endDrag);

    document.documentElement.appendChild(host);
    window.addEventListener("resize", function () { applyPos(); });
  }

  function init() {
    storageGet().then(function (saved) {
      if (saved && typeof saved === "object") {
        state = Object.assign({}, DEFAULTS, saved);
        if (typeof state.intervalSec !== "number" || state.intervalSec < 0.4 || state.intervalSec > 10) state.intervalSec = 2;
        if (typeof state.voiceRate !== "number" || state.voiceRate < 0.5 || state.voiceRate > 2) state.voiceRate = 1;
        if (!state.voiceRates || typeof state.voiceRates !== "object" || Array.isArray(state.voiceRates)) state.voiceRates = {};
        Object.keys(state.voiceRates).forEach(function (k) {
          var r = state.voiceRates[k];
          if (typeof r !== "number" || r < 0.5 || r > 2) delete state.voiceRates[k];
        });
        if (!state.counts || typeof state.counts !== "object") state.counts = {};
      }
      build();
      applyPos();
      render();
    }).catch(function () { build(); applyPos(); render(); });
  }

  if (window.chrome && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener(function (msg) {
      if (msg && msg.type === "dhikr-toggle") {
        state.visible = state.visible === false ? true : false;
        save(); render(); applyPos();
      }
    });
  }
  // Keyboard toggle fallback when extension APIs are absent (Alt+Shift+D)
  document.addEventListener("keydown", function (e) {
    if (e.altKey && e.shiftKey && (e.key === "D" || e.key === "d")) {
      state.visible = state.visible === false ? true : false;
      save(); if (el.wrap) { render(); applyPos(); }
    }
  });

  if (document.documentElement) init();
  else document.addEventListener("DOMContentLoaded", init);
})();
