import { useLang } from "../context/LangContext";
import { translations } from "../translations";

export default function AboutSection() {
  const { lang } = useLang();
  const T = translations[lang].about;

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{T.title}</h2>
          <p className="section-sub">{T.sub}</p>
        </div>

        <div className="features-grid">
          {T.features.map((f) => (
            <div className="feature-card" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
