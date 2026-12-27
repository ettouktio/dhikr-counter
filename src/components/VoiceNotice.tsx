import { useArabicVoiceAvailable } from "../lib/speech";

/** Shown next to a Voice-over control that is ON but the device has no
 *  Arabic text-to-speech voice installed (OS setting), so the counter stays
 *  silent instead of speaking gibberish in another language.
 *  `short` is for the narrow floating counter. */
export function VoiceNotice({ short = false }: { short?: boolean }) {
  const available = useArabicVoiceAvailable();
  if (available) return null;
  return (
    <p className="voice-notice" role="status">
      {short ? (
        <>
          No Arabic voice installed — voice-over is silent.{" "}
          <span lang="ar" dir="rtl">
            لا يوجد صوت عربي — القراءة صامتة.
          </span>
        </>
      ) : (
        <>
          No Arabic voice is installed on this device — voice-over stays silent
          until you add one (Windows: Settings › Time & language › Language &
          region › Arabic › Speech).{" "}
          <span lang="ar" dir="rtl">
            لا يوجد صوت عربي مثبّت على هذا الجهاز — لن تعمل القراءة الصوتية حتى
            تثبّته من إعدادات ويندوز.
          </span>
        </>
      )}
    </p>
  );
}
