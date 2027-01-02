import { useMemo } from "react";
import { CATEGORIES, DHIKRS, matchesQuery, type CategoryId, type Dhikr } from "../data/dhikrs";
import DhikrCard from "./DhikrCard";

export type CategoryFilter = CategoryId | "all";

interface Props {
  query: string;
  onQueryChange: (q: string) => void;
  category: CategoryFilter;
  onCategoryChange: (c: CategoryFilter) => void;
  countsById: Record<string, number>;
  activeId: string;
  onUse: (d: Dhikr) => void;
}

export default function Library({
  query, onQueryChange, category, onCategoryChange, countsById, activeId, onUse,
}: Props) {
  const results = useMemo(
    () =>
      DHIKRS.filter(
        (d) => (category === "all" || d.category === category) && matchesQuery(d, query),
      ),
    [query, category],
  );

  const countFor = (id: CategoryId | "all") =>
    id === "all" ? DHIKRS.length : DHIKRS.filter((d) => d.category === id).length;

  return (
    <section id="library" className="library" aria-label="Dhikr library">
      <div className="library-head">
        <h2>Dhikr Library <span lang="ar" className="section-ar">مكتبة الأذكار</span></h2>
        <p className="muted">
          Filter by purpose and virtue — فضائل وأغراض الأذكار. Every virtue shown is
          attributed to its source on the card; nothing is invented.
        </p>
      </div>

      <div className="search-row">
        <label className="sr-only" htmlFor="dhikr-search">Search dhikr</label>
        <input
          id="dhikr-search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search — e.g. istighfar, رزق, kursi, fatigue…"
          aria-describedby="search-hint"
        />
        <span id="search-hint" className="muted small" aria-live="polite">
          {results.length} shown
        </span>
      </div>

      <div className="tabs" role="tablist" aria-label="Filter by category">
        <button type="button" role="tab" aria-selected={category === "all"}
          className={category === "all" ? "tab active" : "tab"}
          onClick={() => onCategoryChange("all")}>
          All · <span lang="ar">الكل</span> ({countFor("all")})
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.id} type="button" role="tab" aria-selected={category === c.id}
            className={category === c.id ? "tab active" : "tab"}
            title={c.descEn}
            onClick={() => onCategoryChange(c.id)}>
            {c.en} · <span lang="ar">{c.ar}</span> ({countFor(c.id)})
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <p className="empty-state" role="status">
          No dhikr matches “{query}”. Try fewer words, or clear the search.
        </p>
      ) : (
        <div className="card-grid">
          {results.map((d) => (
            <DhikrCard
              key={d.id}
              dhikr={d}
              savedCount={countsById[d.id] ?? 0}
              isActive={d.id === activeId}
              onUse={onUse}
            />
          ))}
        </div>
      )}
    </section>
  );
}
