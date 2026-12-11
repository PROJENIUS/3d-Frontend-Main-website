/**
 * FILE: KidsToysAndCreativeKits.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/KidsCreativeKits/KidsToysAndCreativeKits/KidsToysAndCreativeKits.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: "KIDS' TOYS & CREATIVE KITS" section — lists published toys and creative kits from the API.
 * IMPORTS: react, react-router-dom, ../../../utils/api.js, ../../../utils/formatPrice.js
 * API PATH LITERALS: /products
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, normalizeProduct } from "../../../utils/api.js";
import { formatPrice } from "../../../utils/formatPrice.js";

const FALLBACK_ICONS = {
  key: "⌁",
  vase: "♨",
  lamp: "☾",
  dino: "〰",
  rocket: "🚀",
  paint: "✿",
};

export default function KidsToysAndCreativeKits() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    apiRequest("/products?limit=300")
      .then((payload) => {
        if (cancelled) return;
        setProducts(
          (payload.data || payload.items || [])
            .map(normalizeProduct)
            .filter((product) =>
              /toy|creative kit|kids|figurine kit/i.test(
                `${product.category} ${product.name}`,
              ),
            ),
        );
      })
      .catch((requestError) => {
        if (!cancelled) setError(requestError.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="section container pj-page-hero pj-kids-page">
      <span className="eyebrow">KIDS' TOYS &amp; CREATIVE KITS</span>
      <h1>Toys that wiggle, build<br />and spark big ideas</h1>
      <p className="lede">
        Flexi animals, fidget toys, puzzles and paint-your-own kits — printed in
        our studio and made to be played with, gifted and shown off.
      </p>
      <p className="pj-safety-note">
        <strong>Safety first:</strong> some items have small parts and are not
        suitable for children under 3. Adult supervision recommended.
      </p>
      {loading && <p role="status">Fetching the toy box…</p>}
      {!loading && error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && products.length === 0 && (
        <div className="pj-empty-note">
          <p>New toys and kits are on the printer right now — check back soon.</p>
          <Link className="button coral" to="/contact">Ask about a custom toy</Link>
        </div>
      )}
      <div className="product-grid">
        {products.map((p) => (
          <article className="product-card" key={p.id}>
            <Link
              className={`product-art art-${p.visual}`}
              to={`/product/${p.id}`}
              aria-label={`View ${p.name}`}
            >
              {p.imageUrl ? (
                <img src={p.imageUrl} alt={p.name} loading="lazy" />
              ) : (
                <span className="art-icon">
                  {FALLBACK_ICONS[p.visual] || "◆"}
                </span>
              )}
            </Link>
            <div className="product-info">
              <small>{p.category}</small>
              <Link className="product-title" to={`/product/${p.id}`}>
                {p.name}
              </Link>
              <div className="price-line">
                <strong>{formatPrice(p.price)}</strong>
                <span
                  className={`stock ${p.status === "Low stock" ? "low" : ""}`}
                >
                  {p.status}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
