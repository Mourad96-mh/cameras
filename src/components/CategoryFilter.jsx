import { useRef, useState, useEffect } from "react";

export default function CategoryFilter({ active, onSelect, counts, categories }) {
  const scrollRef = useRef(null);
  const [dots, setDots]       = useState(1);
  const [activeDot, setActiveDot] = useState(0);

  /* recalculate dot count whenever layout changes */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const calc = () => {
      const pages = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth));
      setDots(pages);
    };

    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [categories]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const progress = el.scrollLeft / (el.scrollWidth - el.clientWidth || 1);
    setActiveDot(Math.round(progress * (dots - 1)));
  };

  return (
    <div className="category-filter-wrap">
      <div
        className="category-filter"
        id="categories"
        ref={scrollRef}
        onScroll={handleScroll}
      >
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`cat-btn ${active === cat.id ? "cat-btn--active" : ""}`}
            onClick={() => onSelect(cat.id)}
          >
            <span className="cat-label">{cat.label}</span>
            <span className="cat-count">{counts[cat.id] ?? 0}</span>
          </button>
        ))}
      </div>

      {dots > 1 && (
        <div className="filter-dots">
          {Array.from({ length: dots }).map((_, i) => (
            <span
              key={i}
              className={`filter-dot ${i === activeDot ? "filter-dot--active" : ""}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
