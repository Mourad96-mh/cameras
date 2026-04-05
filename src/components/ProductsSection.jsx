import { useState, useMemo } from "react";
import { products, categories as rawCategories } from "../data/products";
import { useLang } from "../context/LangContext";
import { translations } from "../translations";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";

const SORT_OPTIONS = ["default", "az", "za"];

export default function ProductsSection() {
  const { lang } = useLang();
  const T  = translations[lang].products;
  const TC = translations[lang].categories;

  const [activeCategory, setActiveCategory] = useState("ip");
  const [sort, setSort]   = useState("default");
  const [search, setSearch] = useState("");

  // Inject translated labels into categories
  const categories = useMemo(
    () => rawCategories
      .filter((c) => c.id !== "all")
      .map((c) => ({ ...c, label: TC[c.id] ?? c.label })),
    [TC]
  );

  const sortOptions = [
    { value: "default", label: T.sortDefault },
    { value: "az",      label: T.sortAZ },
    { value: "za",      label: T.sortZA },
  ];

  const counts = useMemo(() => {
    const c = { all: products.length };
    rawCategories.forEach((cat) => { if (cat.id !== "all") c[cat.id] = 0; });
    products.forEach((p) => { if (c[p.category] !== undefined) c[p.category]++; });
    return c;
  }, []);

  const filtered = useMemo(() => {
    let list = activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.model.toLowerCase().includes(q)
      );
    }

    if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") return [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [activeCategory, sort, search]);

  return (
    <section className="products-section" id="products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{T.title}</h2>
          <p className="section-sub">
            {T.sub(products.length, rawCategories.length - 1)}
          </p>
        </div>

        <CategoryFilter
          active={activeCategory}
          onSelect={setActiveCategory}
          counts={counts}
          categories={categories}
        />

        <div className="products-toolbar">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder={T.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="sort-wrap">
            <label>{T.sortBy}</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="sort-select"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <span className="result-count">{T.resultCount(filtered.length)}</span>
        </div>

        {filtered.length > 0 ? (
          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span>😕</span>
            <p>{T.noProducts}</p>
            <button
              className="btn btn-primary"
              onClick={() => { setSearch(""); setActiveCategory("all"); }}
            >
              {T.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
