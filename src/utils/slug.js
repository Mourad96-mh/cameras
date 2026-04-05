/**
 * Generates a clean URL slug from a product model number.
 * e.g. "NTL-PT-12WBOD-3MP" → "ntl-pt-12wbod-3mp"
 */
export function getSlug(model) {
  return model
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Finds a product by its slug.
 */
export function findBySlug(products, slug) {
  return products.find((p) => getSlug(p.model) === slug) ?? null;
}
