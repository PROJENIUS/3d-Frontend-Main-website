/**
 * FILE: ProductDetailsPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/ProductDetails/ProductDetailsPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Product details — photo gallery, specs, colour/personalisation options, add to cart or request a quote, related products.
 * IMPORTS: react, react-router-dom, formatPrice, CartContext, ProductCard, useDocumentTitle, api, ./ProductDetailsPage.css
 * API PATH LITERALS: /products/:id, /products, /settings/public
 */
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { formatPrice } from '../../utils/formatPrice.js';
import { useCart } from '../../context/CartContext.jsx';
import ProductCard from '../../components/Common/ProductCard/ProductCard.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { apiRequest, categoryKey, normalizeProduct } from '../../utils/api.js';
import './ProductDetailsPage.css';

const ICONS = { key: 'A', vase: '♨', lamp: '☾', dino: '〰', rocket: '🚀', paint: '✿' };

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [personalization, setPersonalization] = useState('');
  const [colour, setColour] = useState('');
  const [photo, setPhoto] = useState(0);
  const [added, setAdded] = useState(false);
  const [freeShippingAbove, setFreeShippingAbove] = useState(null);
  const cart = useCart();
  useDocumentTitle(product?.name || 'Product');

  useEffect(() => {
    let cancelled = false;
    setLoading(true); setError(''); setProduct(null); setAdded(false); setQty(1); setPersonalization(''); setColour(''); setPhoto(0);
    Promise.all([apiRequest(`/products/${encodeURIComponent(id)}`), apiRequest('/products?limit=60')])
      .then(([detail, list]) => {
        if (cancelled) return;
        const current = normalizeProduct(detail.data || detail);
        setProduct(current);
        const others = (list.data || list.items || []).map(normalizeProduct).filter((item) => item.id !== current.id);
        const sameCategory = others.filter((item) => categoryKey(item.category) === categoryKey(current.category));
        setRelated([...sameCategory, ...others.filter((item) => !sameCategory.includes(item))].slice(0, 4));
      })
      .catch((requestError) => { if (!cancelled) setError(requestError.message); })
      .finally(() => { if (!cancelled) setLoading(false); });
    apiRequest('/settings/public')
      .then((result) => {
        const threshold = Number((result.data || result)?.shippingThreshold);
        if (!cancelled && Number.isFinite(threshold) && threshold > 0) setFreeShippingAbove(threshold);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <section className="section container empty-state"><span className="eyebrow">PRODUCT CATALOGUE</span><h1>Loading product…</h1><p>Fetching the latest product details from the store.</p></section>;
  if (error || !product) return <section className="section container empty-state"><span className="eyebrow">PRODUCT NOT AVAILABLE</span><h1>We couldn't load this print.</h1><p>{error || 'The product may have been unpublished or removed.'}</p><Link className="button coral" to="/shop">Back to shop</Link></section>;

  const canOrder = !product.quoteOnly && (product.status !== 'Out of stock' || product.madeToOrder);
  const needsColour = product.colours.length > 1 && !colour;
  const photos = product.gallery;
  const specs = [
    ['Dimensions', product.dimensions],
    ['Material', product.material],
    ['Colours', product.colours.join(', ')],
    ['Type', product.productType],
  ].filter(([, value]) => value);

  function addToCart() {
    const note = [product.colours.length ? `Colour: ${colour || product.colours[0]}` : '', personalization.trim()].filter(Boolean).join(' · ');
    cart.add(product, qty, note);
    setAdded(true);
  }

  return <section className="section container product-page">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link> / <span>{product.name}</span></nav>
    <div className="product-detail">
      <div className="pd-gallery">
        <div className={`product-art detail-art art-${product.visual}`}>
          {photos.length ? <img src={photos[photo]} alt={`${product.name}${photos.length > 1 ? ` — photo ${photo + 1} of ${photos.length}` : ''}`} /> : <span className="art-icon">{ICONS[product.visual] || '◆'}</span>}
        </div>
        {photos.length > 1 && <div className="pd-thumbs" role="group" aria-label="Product photos">
          {photos.map((url, index) => <button key={url} type="button" className={index === photo ? 'is-active' : ''} aria-label={`Show photo ${index + 1}`} aria-pressed={index === photo} onClick={() => setPhoto(index)}><img src={url} alt="" loading="lazy" /></button>)}
        </div>}
      </div>
      <div className="pd-info">
        <div className="pd-labels"><span className="eyebrow">{product.category}</span><span className={`pd-type pd-type--${categoryKey(product.productType)}`}>{product.productType}</span></div>
        <h1>{product.name}</h1>
        {product.quoteOnly
          ? <p className="detail-price">Price on request</p>
          : <p className="detail-price">{formatPrice(product.price)} {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</p>}
        <p className="pd-description">{product.description || 'Product details will be confirmed by the ProJenius 3D team.'}</p>
        {specs.length > 0 && <dl className="pd-specs">{specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
        {!product.quoteOnly && <p className="stock">● {product.status}</p>}

        {product.colours.length > 1 && canOrder && <fieldset className="pd-colours"><legend>Colour</legend>
          {product.colours.map((name) => <label key={name} className={colour === name ? 'is-active' : ''}><input type="radio" name="colour" value={name} checked={colour === name} onChange={() => setColour(name)} />{name}</label>)}
        </fieldset>}
        {product.personalize && canOrder && <label className="option-field">Personalisation (name, date or message)<input value={personalization} onChange={(event) => setPersonalization(event.target.value)} maxLength={250} placeholder="e.g. Aadhya · 14.02.2027" /></label>}

        {canOrder ? <>
          <label className="option-field">Quantity<div className="quantity"><button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><output>{qty}</output><button type="button" aria-label="Increase quantity" onClick={() => setQty(Math.min(99, qty + 1))}>+</button></div></label>
          <button className="button coral" disabled={needsColour} onClick={addToCart}>{needsColour ? 'Choose a colour' : `Add to cart — ${formatPrice(product.price * qty)}`}</button>
          {added && <p className="form-success" role="status">Added to cart. <Link to="/cart">View cart ↗</Link></p>}
        </> : product.quoteOnly
          ? <Link className="button coral" to={`/contact?topic=quote&product=${encodeURIComponent(product.name)}`}>Request a quote</Link>
          : <><button className="button coral" disabled>Currently unavailable</button><p className="fine-print"><Link to="/contact">Ask us</Link> when it will be back, or about a custom version.</p></>}

        <ul className="pd-notes">
          {product.personalize && <li>We confirm your personalisation with you before printing.</li>}
          {product.madeToOrder && <li>Made to order — printed after you order, so it takes a little longer to ship.</li>}
          <li>{freeShippingAbove ? `Free standard delivery on orders above ${formatPrice(freeShippingAbove)}.` : 'Delivery charges are shown at checkout.'} Studio pickup in Madurai is free.</li>
          <li><Link to="/returns">Returns &amp; refunds</Link> · <Link to="/shipping">Shipping</Link></li>
        </ul>
      </div>
    </div>
    {related.length > 0 && <><h2 className="related-title">You may also like</h2><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></>}
  </section>;
}
