import { useEffect } from "react";

const BASE_URL = "https://neutronafrica.ma";

/**
 * Dynamically updates all SEO meta tags for a given page.
 * Restores the homepage defaults on unmount.
 *
 * @param {Object} opts
 * @param {string} opts.title        - Page <title>
 * @param {string} opts.description  - Meta description (150-155 chars)
 * @param {string} opts.canonical    - Full canonical URL
 * @param {string} [opts.ogImage]    - OG image URL
 */
export function useSEO({ title, description, canonical, ogImage }) {
  useEffect(() => {
    const defaults = {
      title: document.title,
      description: getMeta("description"),
      canonical: getLink("canonical"),
      ogTitle: getMeta("og:title", true),
      ogDesc: getMeta("og:description", true),
      ogUrl: getMeta("og:url", true),
      ogImage: getMeta("og:image", true),
      twTitle: getMeta("twitter:title"),
      twDesc: getMeta("twitter:description"),
    };

    // Title
    document.title = title;

    // Meta description
    setMeta("description", description);

    // Canonical
    setLink("canonical", canonical);

    // Open Graph
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:url", canonical, true);
    if (ogImage) setMeta("og:image", ogImage, true);

    // Twitter
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    // Hreflang — inject dynamic links for this product page
    const hreflangs = [
      { hreflang: "fr",      href: canonical },
      { hreflang: "fr-MA",   href: canonical },
      { hreflang: "fr-SN",   href: canonical },
      { hreflang: "x-default", href: canonical },
    ];
    const injected = hreflangs.map(({ hreflang, href }) => {
      const el = document.createElement("link");
      el.rel = "alternate";
      el.hreflang = hreflang;
      el.href = href;
      el.dataset.dynamic = "true";
      document.head.appendChild(el);
      return el;
    });

    return () => {
      // Restore defaults on unmount
      document.title = defaults.title;
      setMeta("description", defaults.description);
      setLink("canonical", defaults.canonical);
      setMeta("og:title", defaults.ogTitle, true);
      setMeta("og:description", defaults.ogDesc, true);
      setMeta("og:url", defaults.ogUrl, true);
      if (defaults.ogImage) setMeta("og:image", defaults.ogImage, true);
      setMeta("twitter:title", defaults.twTitle);
      setMeta("twitter:description", defaults.twDesc);
      injected.forEach((el) => el.remove());
    };
  }, [title, description, canonical, ogImage]);
}

// ── Helpers ──────────────────────────────────────────────

function getMeta(name, isProperty = false) {
  const attr = isProperty ? "property" : "name";
  return document.querySelector(`meta[${attr}="${name}"]`)?.getAttribute("content") ?? "";
}

function setMeta(name, value, isProperty = false) {
  if (!value) return;
  const attr = isProperty ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function getLink(rel) {
  return document.querySelector(`link[rel="${rel}"]`)?.getAttribute("href") ?? "";
}

function setLink(rel, href) {
  if (!href) return;
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}
