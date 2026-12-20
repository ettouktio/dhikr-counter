import { useState } from "react";
import type { Dhikr } from "../data/dhikrs";
import { categoryById } from "../data/dhikrs";
import { copyText } from "../lib/persist";

interface Props {
  dhikr: Dhikr;
  savedCount: number;
  isActive: boolean;
  onUse: (d: Dhikr) => void;
}

export default function DhikrCard({ dhikr, savedCount, isActive, onUse }: Props) {
  const [copied, setCopied] = useState(false);
  const cat = categoryById(dhikr.category);

  const handleCopy = async () => {
    if (await copyText(dhikr.arabic)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article className={`dhikr-card${isActive ? " active-card" : ""}`}>
      <div className="card-top">
        <span className="cat-chip">{cat.en} · <span lang="ar">{cat.ar}</span></span>
        {dhikr.recommended !== null ? (
          <span className="target-chip">Target {dhikr.recommended}×</span>
        ) : (
          <span className="target-chip open">Open count</span>
        )}
      </div>

      <h3>{dhikr.titleEn}</h3>
      <p className="card-title-ar" lang="ar">{dhikr.titleAr}</p>

      <p className="card-arabic" lang="ar" dir="rtl">{dhikr.arabic}</p>
      <p className="card-translation">{dhikr.translationEn}</p>

      <div className="virtue-box">
        <p className="virtue-label">Virtue · <span lang="ar">الفضل</span></p>
        <p>{dhikr.virtueEn}</p>
        <p className="source-line">Source: {dhikr.source}</p>
      </div>

      <p className="timing-line">
        {dhikr.timingEn} · <span lang="ar">{dhikr.timingAr}</span>
        {savedCount > 0 && <> · Saved count: <strong>{savedCount}</strong></>}
      </p>

      <div className="card-actions">
        <button type="button" className="btn primary"
          onClick={() => onUse(dhikr)}
          aria-label={`Load ${dhikr.titleEn} into the counter`}>
          {isActive ? "In counter ✓" : "Use in counter"}
        </button>
        <button type="button" className="btn ghost" onClick={handleCopy}
          aria-label={`Copy Arabic text of ${dhikr.titleEn}`}>
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
    </article>
  );
}
