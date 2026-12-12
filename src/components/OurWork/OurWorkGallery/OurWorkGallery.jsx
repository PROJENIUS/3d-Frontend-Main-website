/**
 * FILE: OurWorkGallery.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/OurWork/OurWorkGallery/OurWorkGallery.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: "OUR WORK" section — genuine photos of finished ProJenius work, managed in the admin gallery.
 * IMPORTS: react, react-router-dom, ../../../utils/api.js, ../../../utils/siteInfo.js, ./OurWorkGallery.css
 * API PATH LITERALS: /gallery/public
 */
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiRequest } from "../../../utils/api.js";
import { SOCIAL_LINKS } from "../../../utils/siteInfo.js";
import "./OurWorkGallery.css";

const COLLECTIONS = [
  { value: "all", label: "All work" },
  { value: "personalized", label: "Personalized creations" },
  { value: "stem", label: "STEM & educational" },
  { value: "corporate", label: "Corporate & events" },
  { value: "product", label: "Products & decor" },
];
// Filters appear only when there is enough to filter (as the site brief asks).
const MIN_PHOTOS_FOR_FILTERS = 6;

export default function OurWorkGallery() {
  const [params, setParams] = useSearchParams();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(null);
  const type = params.get("type") || "all";
  const instagram = SOCIAL_LINKS.find((link) => link.label === "Instagram");

  useEffect(() => {
    let cancelled = false;
    apiRequest("/gallery/public")
      .then((payload) => {
        if (!cancelled) setPhotos(payload.data || payload.items || []);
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

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const available = useMemo(
    () => COLLECTIONS.filter((c) => c.value === "all" || photos.some((p) => p.type === c.value)),
    [photos],
  );
  const showFilters = photos.length >= MIN_PHOTOS_FOR_FILTERS && available.length > 2;
  const visible = type === "all" ? photos : photos.filter((photo) => photo.type === type);
  const shown = visible.length || !showFilters ? visible : photos;

  return (
    <section className="our-work" aria-labelledby="our-work-title">
      <div className="our-work__inner">
        <span className="eyebrow">OUR WORK</span>
        <h1 id="our-work-title">Made in our studio, loved in their homes</h1>
        <p className="lede">
          Real pieces we have designed, printed and finished for customers,
          schools and businesses — every photo here is genuine ProJenius work.
        </p>

        {showFilters && (
          <div className="our-work__filters" role="group" aria-label="Filter gallery">
            {available.map((collection) => (
              <button
                key={collection.value}
                type="button"
                className={type === collection.value ? "is-active" : ""}
                aria-pressed={type === collection.value}
                onClick={() =>
                  setParams(collection.value === "all" ? {} : { type: collection.value })
                }
              >
                {collection.label}
              </button>
            ))}
          </div>
        )}

        {loading && <p role="status" className="our-work__status">Loading our latest work…</p>}

        {!loading && (error || photos.length === 0) && (
          <div className="our-work__empty">
            <h2>Fresh photos are on their way</h2>
            <p>
              We&apos;re photographing recent orders for this gallery. Meanwhile,
              see our latest makes on Instagram or tell us what you&apos;d like made.
            </p>
            <div className="our-work__empty-actions">
              {instagram && (
                <a className="button coral" href={instagram.href} target="_blank" rel="noopener noreferrer">
                  See us on Instagram
                </a>
              )}
              <Link className="button outline" to="/custom-printing">
                Request a custom print
              </Link>
            </div>
          </div>
        )}

        {!loading && shown.length > 0 && (
          <ul className="our-work__grid">
            {shown.map((photo) => (
              <li key={photo._id}>
                <button type="button" className="our-work__card" onClick={() => setOpen(photo)}>
                  <img src={photo.imageUrl} alt={photo.title} loading="lazy" />
                  <span className="our-work__caption">
                    <strong>{photo.title}</strong>
                    {photo.description && <small>{photo.description}</small>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {open && (
        <div className="our-work__lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={open.imageUrl} alt={open.title} />
            <figcaption>
              <strong>{open.title}</strong>
              {open.description && <span>{open.description}</span>}
            </figcaption>
            <button type="button" className="our-work__close" onClick={() => setOpen(null)} aria-label="Close photo">
              ×
            </button>
          </figure>
        </div>
      )}
    </section>
  );
}
