import { useParams, Link, useNavigate } from "react-router-dom";
import { cities } from "../data/cities";
import { useSEO } from "../hooks/useSEO";
import { products } from "../data/products";
import { getSlug } from "../utils/slug";
import config from "../config";

const BASE = "https://neutronafrica.ma";

// Featured categories per city type
const FEATURED_CATEGORIES = ["ip", "ptz", "dvr", "alarm"];

const FEATURES = [
  { icon: "🛡️", title: "Qualité Industrielle",  desc: "Boîtiers IP67, résistants aux chocs IK10, conçus pour les environnements extrêmes." },
  { icon: "🌙", title: "Vision 24h/24",          desc: "Technologies Smart IR, ColorVu et laser pour des images nocturnes cristallines." },
  { icon: "🤖", title: "IA Analytique",           desc: "Détection intelligente des personnes et véhicules, peu de fausses alertes." },
  { icon: "📱", title: "Accès à Distance",        desc: "Surveillez vos locaux depuis votre smartphone partout en Afrique." },
];

export default function CityPage() {
  const { city: citySlug } = useParams();
  const navigate = useNavigate();
  const city = cities[citySlug];

  useSEO(
    city
      ? {
          title: city.metaTitle,
          description: city.metaDescription,
          canonical: `${BASE}/${city.slug}`,
        }
      : {
          title: "Page introuvable | Neutron Africa",
          description: "",
          canonical: `${BASE}/`,
        }
  );

  if (!city) {
    return (
      <div className="product-page-not-found">
        <h1>Page introuvable</h1>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          ← Retour à l'accueil
        </button>
      </div>
    );
  }

  // Pick 4 featured products (one per key category)
  const featured = FEATURED_CATEGORIES.map(
    (cat) => products.find((p) => p.category === cat)
  ).filter(Boolean);

  const waText = encodeURIComponent(
    `Bonjour, je suis intéressé(e) par vos solutions de surveillance à ${city.name}.\nMerci de me contacter pour un devis.`
  );
  const waUrl = `https://wa.me/${config.wa}?text=${waText}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Store"],
    "@id": `${BASE}/${city.slug}#localbusiness`,
    name: "Neutron Africa Services",
    description: city.metaDescription,
    url: `${BASE}/${city.slug}`,
    telephone: `+${config.wa}`,
    email: config.email,
    image: `${BASE}/og-image.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: city.name,
      addressCountry: city.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: city.geo.lat,
      longitude: city.geo.lng,
    },
    areaServed: { "@type": "City", name: city.name },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: city.name, item: `${BASE}/${city.slug}` },
    ],
  };

  return (
    <div className="city-page">

      {/* ── JSON-LD ── */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* ── Breadcrumb ── */}
      <nav className="breadcrumb container" aria-label="breadcrumb">
        <ol>
          <li><Link to="/">Accueil</Link></li>
          <li aria-current="page">{city.flag} {city.name}</li>
        </ol>
      </nav>

      {/* ── Hero ── */}
      <section className="city-hero">
        <div className="container">
          <span className="city-hero__badge">{city.flag} {city.name}, {city.country}</span>
          <h1 className="city-hero__title">{city.h1}</h1>
          <p className="city-hero__sub">{city.cityContext}</p>
          <div className="city-hero__ctas">
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              💬 Demander un devis WhatsApp
            </a>
            <a href={`tel:${config.phone}`} className="btn btn-outline">
              📞 {config.phone}
            </a>
          </div>
          <p className="city-hero__stats">{city.statsLine}</p>
        </div>
      </section>

      {/* ── Why us ── */}
      <section className="city-features">
        <div className="container">
          <h2 className="section-title">Pourquoi choisir <span className="accent">Neutron Africa</span> à {city.name} ?</h2>
          <div className="city-features__grid">
            {FEATURES.map((f) => (
              <div className="city-feature-card" key={f.title}>
                <span className="city-feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured products ── */}
      <section className="city-products">
        <div className="container">
          <h2 className="section-title">Produits populaires à <span className="accent">{city.name}</span></h2>
          <div className="city-products__grid">
            {featured.map((p) => (
              <Link to={`/produits/${getSlug(p.model)}`} key={p.id} className="city-product-card">
                <img src={p.img} alt={`${p.name} ${p.model} – Neutron Africa ${city.name}`} loading="lazy" />
                <div className="city-product-info">
                  <p className="city-product-model">{p.model}</p>
                  <p className="city-product-name">{p.name}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="city-products__cta">
            <Link to="/#produits" className="btn btn-outline">
              Voir tout le catalogue →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="city-cta-banner">
        <div className="container">
          <h2>Sécurisez vos locaux à {city.name} dès aujourd'hui</h2>
          <p>Notre équipe vous accompagne dans le choix, la livraison et l'installation de votre système de surveillance.</p>
          <div className="city-hero__ctas">
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              💬 Devis gratuit sur WhatsApp
            </a>
            <a href={`mailto:${config.email}`} className="btn btn-outline">
              ✉️ {config.email}
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
