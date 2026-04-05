import { Link, useNavigate, useLocation } from "react-router-dom";
import config from "../config";
import { useLang } from "../context/LangContext";
import { translations } from "../translations";

const year = new Date().getFullYear();

const CITIES = [
  { label: "🇲🇦 Casablanca", slug: "casablanca" },
  { label: "🇲🇦 Rabat",       slug: "rabat"       },
  { label: "🇲🇦 Tanger",      slug: "tanger"      },
  { label: "🇲🇦 Marrakech",   slug: "marrakech"   },
  { label: "🇸🇳 Dakar",       slug: "dakar"       },
];

export default function Footer() {
  const { lang } = useLang();
  const T = translations[lang].footer;
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const scrollTo = (id) => {
    if (!isHome) {
      navigate("/");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="logo">
            <img src="/logo.svg" alt="Neutron Africa Services" className="logo-img" />
          </div>
          <p>{T.tagline}</p>
        </div>

        <div className="footer-col">
          <h4>{T.colProducts}</h4>
          <ul>
            <li><a onClick={() => scrollTo("products")}>{T.ipCameras}</a></li>
            <li><a onClick={() => scrollTo("products")}>{T.analogCameras}</a></li>
            <li><a onClick={() => scrollTo("products")}>{T.ptzCameras}</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{T.colCompany}</h4>
          <ul>
            <li><a onClick={() => scrollTo("about")}>{T.aboutUs}</a></li>
            <li><a onClick={() => scrollTo("contact")}>{T.colContact}</a></li>
            <li><a href="#">{T.privacy}</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{T.colCities}</h4>
          <ul>
            {CITIES.map(({ label, slug }) => (
              <li key={slug}>
                <Link to={`/${slug}`}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>{T.colContact}</h4>
          <ul>
            <li><a href={`tel:${config.phone}`}>📞 {config.phone}</a></li>
            <li><a href={`mailto:${config.email}`}>✉️ {config.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} Neutron Africa Services. {T.rights}</p>
      </div>
    </footer>
  );
}
