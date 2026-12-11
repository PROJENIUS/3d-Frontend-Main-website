/**
 * FILE: ProductCard.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Common/ProductCard/ProductCard.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Reusable product presentation component.
 * EXPORTS/DECLARATIONS: ProductCard
 * IMPORTS: react-router-dom, ../../../utils/formatPrice.js, ../../../context/CartContext.jsx
 * HOOKS: useCart
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { Link } from "react-router-dom";
import { formatPrice } from "../../../utils/formatPrice.js";
import { useCart } from "../../../context/CartContext.jsx";
export default function ProductCard({ product }) {
  const cart = useCart();
  return (
    <article className="product-card">
      <Link
        className={"product-art art-" + product.visual}
        to={"/product/" + product.id}
        aria-label={"View " + product.name}
      >
        {product.imageUrl ? (
          <img
            className="product-art-image"
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
          />
        ) : (
          <span className="art-icon">
            {
              {
                key: "A",
                vase: "♨",
                lamp: "☾",
                dino: "〰",
                rocket: "🚀",
                paint: "✿",
              }[product.visual]
            }
          </span>
        )}
        {product.oldPrice && (
          <span className="discount">
            −{Math.round((1 - product.price / product.oldPrice) * 100)}%
          </span>
        )}
      </Link>
      <div className="product-info">
        <small>{product.category.toUpperCase()}</small>
        <Link to={"/product/" + product.id} className="product-title">
          {product.name}
        </Link>
        <div className="price-line">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          <small
            className={product.status === "Low stock" ? "stock low" : "stock"}
          >
            ● {product.status}
          </small>
        </div>
        {product.personalize ? (
          <Link className="button dark full" to={"/product/" + product.id}>
            Personalise
          </Link>
        ) : (
          <button
            className="button dark full"
            disabled={product.status === "Out of stock" && !product.madeToOrder}
            onClick={() => cart.add(product)}
          >
            {product.status === "Out of stock" && !product.madeToOrder
              ? "Out of stock"
              : "Add to cart"}
          </button>
        )}
      </div>
    </article>
  );
}
