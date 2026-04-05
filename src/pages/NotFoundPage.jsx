import { Link } from "react-router-dom";
import { useSEO } from "../hooks/useSEO";

const QUICK_LINKS = [
  { label: "Caméras IP",        href: "/#produits" },
  { label: "Caméras PTZ",       href: "/#produits" },
  { label: "DVR Hybride",       href: "/#produits" },
  { label: "Systèmes d'alarme", href: "/#produits" },
  { label: "Casablanca",        href: "/casablanca" },
  { label: "Dakar",             href: "/dakar"      },
];

export default function NotFoundPage() {
  useSEO({
    title: "Page introuvable (404) | Neutron Africa Services",
    description: "Cette page n'existe pas. Retournez au catalogue de caméras de surveillance Neutron Africa.",
    canonical: "https://neutronafrica.ma/404",
  });

  return (
    <div className="not-found-page">
      <div className="not-found-inner">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">Page introuvable</h1>
        <p className="not-found-sub">
          Cette page n'existe pas ou a été déplacée. Utilisez les liens ci-dessous pour naviguer.
        </p>

        <Link to="/" className="btn btn-primary">
          ← Retour à l'accueil
        </Link>

        <div className="not-found-links">
          <p>Accès rapide :</p>
          <ul>
            {QUICK_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link to={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
