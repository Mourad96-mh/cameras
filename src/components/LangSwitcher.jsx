import { useLang } from "../context/LangContext";

export default function LangSwitcher({ variant = "header" }) {
  const { lang, setLang } = useLang();

  if (variant === "mobile") {
    return (
      <div className="lang-switcher-mobile">
        <button
          className={`lang-btn-mobile ${lang === "fr" ? "lang-btn--active" : ""}`}
          onClick={() => setLang("fr")}
        >
          FR
        </button>
        <button
          className={`lang-btn-mobile ${lang === "en" ? "lang-btn--active" : ""}`}
          onClick={() => setLang("en")}
        >
          EN
        </button>
      </div>
    );
  }

  return (
    <div className="lang-switcher">
      <button
        className={`lang-btn ${lang === "fr" ? "lang-btn--active" : ""}`}
        onClick={() => setLang("fr")}
      >
        FR
      </button>
      <span className="lang-sep">|</span>
      <button
        className={`lang-btn ${lang === "en" ? "lang-btn--active" : ""}`}
        onClick={() => setLang("en")}
      >
        EN
      </button>
    </div>
  );
}
