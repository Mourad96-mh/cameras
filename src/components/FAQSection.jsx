import { useState } from "react";
import { useLang } from "../context/LangContext";
import { translations } from "../translations";

export default function FAQSection() {
  const { lang } = useLang();
  const T = translations[lang].faq;

  const [open, setOpen]     = useState(null);
  const [search, setSearch] = useState("");

  const filtered = T.items.filter(
    (f) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (i) => setOpen((prev) => (prev === i ? null : i));

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            {T.title} <span className="accent">{T.titleAccent}</span>
          </h2>
          <p className="section-sub">{T.sub}</p>
        </div>

        <div className="faq-search-wrap">
          <span className="faq-search-icon">🔍</span>
          <input
            className="faq-search"
            type="text"
            placeholder={T.searchPlaceholder}
            value={search}
            onChange={(e) => { setSearch(e.target.value); setOpen(null); }}
          />
          {search && (
            <button className="faq-search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {filtered.length === 0 ? (
          <p className="faq-empty">{T.noResult(search)}</p>
        ) : (
          <ul className="faq-list">
            {filtered.map((faq, i) => (
              <li key={i} className={`faq-item ${open === i ? "faq-item--open" : ""}`}>
                <button className="faq-question" onClick={() => toggle(i)}>
                  <span>{faq.q}</span>
                  <span className="faq-icon">{open === i ? "−" : "+"}</span>
                </button>
                <div className="faq-answer-wrap">
                  <p className="faq-answer">{faq.a}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
