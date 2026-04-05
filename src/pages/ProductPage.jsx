import { useParams, useNavigate, Link } from "react-router-dom";
import { products } from "../data/products";
import { findBySlug, getSlug } from "../utils/slug";
import { useLang } from "../context/LangContext";
import { translations } from "../translations";
import { useSEO } from "../hooks/useSEO";
import config from "../config";

const CATEGORY_FR = {
  ip:          "Caméras IP",
  ptz:         "Caméras PTZ",
  analog:      "Caméras Analogiques",
  nvr:         "NVR",
  dvr:         "DVR Hybride",
  alarm:       "Système de Sécurité",
  accessories: "Commutateurs PoE",
  water:       "Purificateur d'eau",
  solar:       "Énergie Solaire",
  consumer:    "Électronique",
  robots:      "Robots",
  xray:        "Détecteurs & Scanners",
};

function buildMetaDescription(product) {
  const specs = product.specs.slice(0, 4).map(([k, v]) => `${k}: ${v}`).join(", ");
  return `${product.name} – Modèle ${product.model}. ${specs}. Disponible au Maroc et au Sénégal. Contactez Neutron Africa Services.`;
}

function buildTitle(product) {
  return `${product.name} – ${product.model} | Neutron Africa`;
}

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { lang } = useLang();
  const T = translations[lang];

  const product = findBySlug(products, slug);

  const related = product
    ? products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4)
    : [];

  useSEO({
    title: product ? buildTitle(product) : "Produit introuvable | Neutron Africa",
    description: product ? buildMetaDescription(product) : "",
    canonical: `https://neutronafrica.ma/produits/${slug}`,
  });

  if (!product) {
    return (
      <div className="product-page-not-found">
        <h1>Produit introuvable</h1>
        <p>Ce produit n'existe pas ou a été retiré du catalogue.</p>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          ← Retour au catalogue
        </button>
      </div>
    );
  }

  const categoryLabel = CATEGORY_FR[product.category] ?? product.category;
  const waText = encodeURIComponent(
    `Bonjour, je suis intéressé(e) par *${product.name}* (${product.model}).\nMerci de m'envoyer un devis.`
  );
  const waUrl = `https://wa.me/${config.wa}?text=${waText}`;

  return (
    <div className="product-page">

      {/* ── Breadcrumb ── */}
      <nav className="breadcrumb" aria-label="breadcrumb">
        <ol>
          <li><Link to="/">Accueil</Link></li>
          <li><Link to="/#produits">Produits</Link></li>
          <li>{categoryLabel}</li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className="product-page-inner">

        {/* ── Image ── */}
        <div className="product-page-img-wrap">
          <img
            src={product.img}
            alt={`${product.name} ${product.model} – Neutron Africa`}
            loading="lazy"
          />
        </div>

        {/* ── Details ── */}
        <div className="product-page-details">
          <span className="product-page-category">{categoryLabel}</span>
          <h1 className="product-page-title">{product.name}</h1>
          <p className="product-page-model">Modèle : <strong>{product.model}</strong></p>

          {/* Specs table */}
          <div className="product-page-specs">
            <h2>Caractéristiques techniques</h2>
            <table>
              <tbody>
                {product.specs.map(([key, val]) => {
                  const label = T.specs?.[key] ?? key;
                  return (
                    <tr key={key}>
                      <th>{label}</th>
                      <td>{val}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* CTAs */}
          <div className="product-page-ctas">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              💬 Demander un devis WhatsApp
            </a>
            <a href={`tel:${config.phone}`} className="btn btn-outline">
              📞 Appeler
            </a>
          </div>

          <button
            className="product-page-back"
            onClick={() => navigate(-1)}
          >
            ← Retour au catalogue
          </button>
        </div>
      </div>

      {/* ── Related Products ── */}
      {related.length > 0 && (
        <section className="related-products">
          <h2>Produits similaires</h2>
          <div className="related-products__grid">
            {related.map((p) => (
              <Link
                to={`/produits/${getSlug(p.model)}`}
                key={p.id}
                className="related-product-card"
              >
                <img
                  src={p.img}
                  alt={`${p.name} ${p.model} – Neutron Africa`}
                  loading="lazy"
                />
                <div className="related-product-info">
                  <p className="related-product-model">{p.model}</p>
                  <p className="related-product-name">{p.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── JSON-LD Product Schema ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            model: product.model,
            image: product.img,
            description: buildMetaDescription(product),
            brand: {
              "@type": "Brand",
              name: "Neutron Africa",
            },
            offers: {
              "@type": "Offer",
              availability: "https://schema.org/InStock",
              priceCurrency: "MAD",
              seller: {
                "@type": "Organization",
                name: "Neutron Africa Services",
              },
            },
          }),
        }}
      />
    </div>
  );
}
