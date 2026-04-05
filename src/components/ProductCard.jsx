import { useState } from "react";
import { Link } from "react-router-dom";
import ProductModal from "./ProductModal";
import config from "../config";
import { useLang } from "../context/LangContext";
import { translations } from "../translations";
import { getSlug } from "../utils/slug";

const categoryColor = {
  ip: "tag--ip", analog: "tag--analog", ptz: "tag--ptz",
  nvr: "tag--nvr", dvr: "tag--dvr", alarm: "tag--alarm",
  accessories: "tag--accessories", solar: "tag--solar", water: "tag--water",
  consumer: "tag--consumer", robots: "tag--robots", xray: "tag--xray",
};

export default function ProductCard({ product }) {
  const { lang } = useLang();
  const T  = translations[lang].products;
  const TC = translations[lang].categories;
  const TS = translations[lang].specs ?? {};

  const [qty, setQty]           = useState(1);
  const [showModal, setShowModal] = useState(false);
  const { model, name, img, category, price, specs = [] } = product;
  const previewSpecs = specs.slice(0, 4);

  const waLink = () => {
    const priceInfo = price
      ? `\nQuantité : ${qty}\nTotal : ${(price * qty).toLocaleString()} MAD`
      : "";
    const msg = T.waMsg(name, model) + priceInfo;
    return `https://wa.me/${config.wa}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <>
      <div className="product-card">
        <div className="card-img-wrap" onClick={() => setShowModal(true)} style={{ cursor: "pointer" }}>
          <img src={img} alt={`${name} ${model} – Neutron Africa`} loading="lazy" />
          <span className={`cat-tag ${categoryColor[category] ?? ""}`}>
            {TC[category] ?? category}
          </span>
        </div>

        <div className="card-body">
          <p className="card-model">{model}</p>
          <h3 className="card-name">{name}</h3>

          <ul className="card-specs">
            {previewSpecs.map(([label, value]) => (
              <li key={label}>
                <span className="spec-label">{TS[label] ?? label}</span>
                <span className="spec-val">{value}</span>
              </li>
            ))}
          </ul>

          <div className="card-price">
            {price
              ? <>
                  <span className="card-price__total">{(price * qty).toLocaleString()} MAD</span>
                  {qty > 1 && <span className="card-price__unit">{price.toLocaleString()} / unit</span>}
                </>
              : <span className="card-price__contact">{T.contactPrice}</span>
            }
          </div>

          {price && (
            <div className="card-qty">
              <button className="qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span className="qty-val">{qty}</span>
              <button className="qty-btn" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
          )}

          <div className="card-footer">
            <Link to={`/produits/${getSlug(model)}`} className="btn btn-outline btn-sm">
              {T.moreInfo}
            </Link>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {showModal && (
        <ProductModal product={product} qty={qty} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
