/**
 * FILE: ShopByCategory.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Home/ShopByCategory/ShopByCategory.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: ShopByCategory module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: ProductIllustration, CategoryCard, ShopByCategory
 * IMPORTS: react, react-router-dom, lucide-react, ../../../utils/api.js, ./ShopByCategory.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../../utils/api.js";
import { ArrowRight, ShoppingBag } from "lucide-react";
import "./ShopByCategory.css";

function categoryTheme(name = "") {
  const value = String(name).toLowerCase();
  if (value.includes("key")) return "keychain";
  if (value.includes("decor") || value.includes("vase") || value.includes("lamp")) return "vase";
  if (value.includes("toy") || value.includes("kid") || value.includes("kit")) return "dinosaur";
  if (value.includes("gift")) return "gift";
  if (value.includes("functional") || value.includes("stand") || value.includes("organ")) return "stand";
  if (value.includes("figurine") || value.includes("statue") || value.includes("model")) return "figurine";
  return "keychain";
}

// Friendly card lines used when a category has no description,
// or when the saved description only repeats the category name.
function friendlyDescription(title) {
  const value = title.toLowerCase();
  if (value.includes("key")) return "Names, logos & little charms";
  if (value.includes("decor") || value.includes("home")) return "Vases, lamps & planters for your space";
  if (value.includes("personal")) return "Made with their name on it";
  if (value.includes("toy") || value.includes("kid") || value.includes("kit")) return "Playful toys & creative kits";
  if (value.includes("functional") || value.includes("stand")) return "Stands, holders & handy prints";
  if (value.includes("figurine")) return "Keepsakes from your photos";
  if (value.includes("gift")) return "Thoughtful gifts for every occasion";
  return "Explore ready-made 3D prints";
}

function normalizeCategory(row) {
  const title = String(row?.name || row?.title || row?.categoryName || "").trim();
  const simplify = (text) => String(text || "").toLowerCase().replace(/[^a-z]/g, "").replace(/s$/, "");
  const saved = String(row?.description || "").trim();
  const savedIsUseful = saved && !simplify(saved).includes(simplify(title)) && !simplify(title).includes(simplify(saved));
  return {
    id: String(row?._id || row?.id || row?.slug || title),
    title,
    description: savedIsUseful ? saved : friendlyDescription(title),
    category: title,
    theme: categoryTheme(title),
  };
}

function ProductIllustration({ theme }) {
  return (
    <div className={`hpc-art hpc-art--${theme}`} aria-hidden="true">
      <span className="hpc-art__shadow" />

      {theme === "keychain" && (
        <div className="hpc-keychain">
          <span className="hpc-keychain__ring" />
          <span className="hpc-keychain__tag">NAME</span>
        </div>
      )}

      {theme === "vase" && (
        <div className="hpc-vase">
          <span className="hpc-vase__rim" />
          <span className="hpc-vase__line hpc-vase__line--one" />
          <span className="hpc-vase__line hpc-vase__line--two" />
          <span className="hpc-vase__line hpc-vase__line--three" />
          <span className="hpc-vase__line hpc-vase__line--four" />
        </div>
      )}

      {theme === "dinosaur" && (
        <div className="hpc-dino">
          <span className="hpc-dino__body" />
          <span className="hpc-dino__neck" />
          <span className="hpc-dino__head" />
          <span className="hpc-dino__eye" />
          <span className="hpc-dino__tail" />
          <span className="hpc-dino__leg hpc-dino__leg--one" />
          <span className="hpc-dino__leg hpc-dino__leg--two" />
          <span className="hpc-dino__spikes" />
        </div>
      )}

      {theme === "gift" && (
        <div className="hpc-gift">
          <span className="hpc-gift__box" />
          <span className="hpc-gift__ribbon" />
          <span className="hpc-gift__bow hpc-gift__bow--one" />
          <span className="hpc-gift__bow hpc-gift__bow--two" />
        </div>
      )}

      {theme === "stand" && (
        <div className="hpc-stand">
          <span className="hpc-stand__base" />
          <span className="hpc-stand__neck" />
          <span className="hpc-stand__holder" />
        </div>
      )}

      {theme === "figurine" && (
        <div className="hpc-figurine">
          <span className="hpc-figurine__head" />
          <span className="hpc-figurine__body" />
          <span className="hpc-figurine__base" />
          <span className="hpc-figurine__shine" />
        </div>
      )}
    </div>
  );
}

function CategoryCard({ category, index }) {
  const destination =
    category.href || `/shop?category=${encodeURIComponent(category.category)}`;

  return (
    <Link
      to={destination}
      className="hpc-card"
      style={{ "--hpc-index": index }}
      aria-label={`Explore ${category.title}`}
    >
      <div className="hpc-card__art-wrap">
        <ProductIllustration theme={category.theme} />

        <span className="hpc-card__art-badge" aria-hidden="true">
          <ShoppingBag size={15} strokeWidth={1.8} />
        </span>
      </div>

      <div className="hpc-card__content">
        <h3>{category.title}</h3>
        <p>{category.description}</p>

        <span className="hpc-card__link">
          Explore
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function ShopByCategory() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      apiRequest("/categories").catch((error) => ({ error })),
      apiRequest("/products?limit=300").catch((error) => ({ error })),
    ]).then(([categoryResult, productResult]) => {
      if (cancelled) return;
      const categoryRows = Array.isArray(categoryResult?.data) ? categoryResult.data : Array.isArray(categoryResult?.items) ? categoryResult.items : [];
      const productRows = Array.isArray(productResult?.data) ? productResult.data : Array.isArray(productResult?.items) ? productResult.items : [];
      let rows = categoryRows.map(normalizeCategory).filter((row) => row.title);
      if (!rows.length && productRows.length) {
        const uniqueNames = [...new Set(productRows.map((product) => String(product.categoryName || product.category?.name || product.category || "").trim()).filter(Boolean))];
        rows = uniqueNames.map((name) => normalizeCategory({ name, description: "Browse published 3D prints" }));
      }
      setCategories(rows);
      if (!rows.length && categoryResult?.error && productResult?.error) setCategoriesError(categoryResult.error.message || productResult.error.message || "Categories could not be loaded.");
    }).catch((error) => { if (!cancelled) setCategoriesError(error.message || "Categories could not be loaded."); })
      .finally(() => { if (!cancelled) setCategoriesLoading(false); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          // Reset when the section leaves the viewport,
          // so it animates again on the next visit.
          setIsVisible(false);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`home-product-categories ${isVisible ? "hpc--visible" : ""}`}
      aria-labelledby="hpc-title"
    >
      <div className="hpc-container">
        <header className="hpc-header">
          <div className="hpc-header__copy hpc-reveal">
            <span className="hpc-eyebrow">SHOP BY CATEGORY</span>

            <h2 id="hpc-title">
              Find the perfect <span>3D gift</span>
            </h2>

            <p className="hpc-header__mobile-description">
              Ready-made prints for every room, every age and every occasion.
            </p>
          </div>

          <Link to="/shop" className="hpc-view-all hpc-reveal">
            Browse all products
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </header>

        <div className="hpc-grid">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
        {categoriesLoading && <p className="hpc-empty" role="status">Loading categories…</p>}
        {!categoriesLoading && categoriesError && <p className="hpc-empty" role="alert">{categoriesError}</p>}
        {!categoriesLoading && !categoriesError && categories.length === 0 && <p className="hpc-empty">No product categories have been added yet.</p>}

        {/* <div className="hpc-bottom-note hpc-reveal">
          <span className="hpc-bottom-note__dot" />
          <p>
            Made with care. Personalised for you. Printed layer by layer.
          </p>
          <Link to="/custom-printing">
            Create your own
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div> */}
      </div>
    </section>
  );
}
