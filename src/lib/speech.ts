/** Arabic voice-over via the Web Speech API (system voices, no audio files).
 *  Picks an Arabic voice when the OS provides one; otherwise falls back to
 *  the default voice with an Arabic language tag. */

export function stopSpeech() {
  try {
    window.speechSynthesis?.cancel();
  } catch {
    /* unsupported */
  }
}

function pickArabicVoice(): SpeechSynthesisVoice | null {
  try {
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang?.toLowerCase().startsWith("ar")) ?? null
    );
  } catch {
    return null;
  }
}

/** Speak the dhikr aloud. Cancels any utterance still playing (rapid auto
 *  ticks restart cleanly instead of queueing up). Rate: 0.5× – 2×. */
export function speakArabic(text: string, rate: number) {
  try {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ar-SA";
    const voice = pickArabicVoice();
    if (voice) u.voice = voice;
    u.rate = Math.min(2, Math.max(0.5, rate));
    u.pitch = 1;
    window.speechSynthesis.speak(u);
  } catch {
    /* speech unavailable — counting continues silently */
  }
}
