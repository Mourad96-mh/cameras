import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import config from "../config";
import { useLang } from "../context/LangContext";
import { translations } from "../translations";
import LangSwitcher from "./LangSwitcher";

export default function Header() {
  const { lang } = useLang();
  const T = translations[lang].nav;

  const NAV = [
    { label: T.home,     id: "hero"     },
    { label: T.products, id: "products" },
    { label: T.about,    id: "about"    },
    { label: T.faq,      id: "faq"      },
    { label: T.contact,  id: "contact"  },
  ];

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    if (!isHome) {
      setActiveId(pathname.startsWith("/produits") ? "products" : null);
      return;
    }
    const HEADER_H = 66;
    const handleScroll = () => {
      let current = NAV[0].id;
      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= HEADER_H + 10) current = id;
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, lang]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (!isHome) {
      navigate("/");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <div className="header-inner container">
        <div className="logo" onClick={() => isHome ? scrollTo("hero") : navigate("/")}>
          <img src="/logo.svg" alt="Neutron Africa Services" className="logo-img" />
        </div>

        <nav className={`nav ${menuOpen ? "nav--open" : ""}`}>
          {NAV.map(({ label, id }) => (
            <a
              key={id}
              onClick={() => scrollTo(id)}
              className={activeId === id ? "nav-active" : ""}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LangSwitcher variant="header" />
          <a href={`tel:${config.phone}`} className="btn btn-outline">
            📞 {config.phone}
          </a>
          <a href={`tel:${config.phone}`} className="btn-phone-icon" aria-label="Call us">
            📞
          </a>
          <button
            className={`hamburger ${menuOpen ? "hamburger--open" : ""}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
