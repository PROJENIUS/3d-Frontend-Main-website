/**
 * FILE: CustomerReviews.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Home/CustomerReviews/CustomerReviews.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: CustomerReviews module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: ReviewCard, ReviewGroup, CustomerReviews
 * IMPORTS: react, ../../../utils/api.js, ./CustomerReviews.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { apiRequest } from "../../../utils/api.js";
import "./CustomerReviews.css";

function ReviewCard({ review, index }) {
  const rating = Math.min(
    5,
    Math.max(0, Number(review.rating) || 0)
  );

  const reviewText =
    review.body || review.text || review.review || "";

  const customerName =
    review.customerName || review.customer || review.name || "";

  const productName =
    review.productName ||
    review.product ||
    review.service ||
    "";

  return (
    <article
      className="home-reviews__card"
      style={{ "--review-index": index }}
    >
      <div
        className="home-reviews__stars"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from(
          { length: Math.floor(rating) },
          (_, starIndex) => (
            <span key={starIndex} aria-hidden="true">
              ★
            </span>
          )
        )}
      </div>

      <p className="home-reviews__text">
        {reviewText}
      </p>

      <div className="home-reviews__author">
        <span className="home-reviews__customer">
          {customerName}
        </span>

        {productName && (
          <>
            <span
              className="home-reviews__separator"
              aria-hidden="true"
            >
              ·
            </span>

            <span className="home-reviews__product">
              {productName}
            </span>
          </>
        )}
      </div>
    </article>
  );
}

function ReviewGroup({ reviews, groupIndex }) {
  const isDuplicate = groupIndex !== 0;

  return (
    <div
      className={`home-reviews__group ${
        isDuplicate ? "home-reviews__group--duplicate" : ""
      }`}
      aria-hidden={isDuplicate}
    >
      {reviews.map((review, index) => (
        <ReviewCard
          key={
            review._id ||
            review.id ||
            `${review.customerName || review.customer || review.name}-${index}`
          }
          review={review}
          index={index}
        />
      ))}
    </div>
  );
}

export default function CustomerReviews() {
  const sectionRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch published customer reviews.
  useEffect(() => {
    let cancelled = false;

    async function fetchReviews() {
      try {
        const payload = await apiRequest("/reviews");

        const rows = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.items)
            ? payload.items
            : [];

        if (!cancelled) {
          setReviews(
            rows.filter(
              (row) => row.body || row.text || row.review
            )
          );
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(
            requestError?.message ||
              "Unable to load customer reviews."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchReviews();

    return () => {
      cancelled = true;
    };
  }, []);

  // Start the reveal and scrolling animation when visible.
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return undefined;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (
      motionPreference.matches ||
      !("IntersectionObserver" in window)
    ) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -25px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Scale animation duration with the number of reviews.
  const animationDuration = `${Math.max(
    18,
    reviews.length * 9
  )}s`;

  // Show only genuine, published reviews: hide the section when there are none.
  if (!loading && (error || reviews.length === 0)) return null;

  return (
    <section
      ref={sectionRef}
      className={`home-reviews ${
        isVisible ? "home-reviews--visible" : ""
      }`}
      aria-labelledby="home-reviews-title"
    >
      <div className="home-reviews__container">
        <header className="home-reviews__header">
          <div className="home-reviews__heading">
            <span className="home-reviews__eyebrow">
              CUSTOMER REVIEWS
            </span>

            <h2 id="home-reviews-title">
              Kind words from our customers
            </h2>
          </div>

          <span className="home-reviews__notice">
            Customer feedback
          </span>
        </header>

        {loading && (
          <p className="home-reviews__empty" role="status">
            Loading published reviews…
          </p>
        )}

        {!loading && error && (
          <p className="home-reviews__empty" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && reviews.length === 0 && (
          <p className="home-reviews__empty">
            Reviews from our first customers are coming soon.
          </p>
        )}

        {!loading && !error && reviews.length > 0 && (
          <div
            className="home-reviews__marquee"
            role="region"
            aria-label="Customer reviews"
          >
            <div
              className="home-reviews__track"
              style={{
                "--review-duration": animationDuration,
              }}
            >
              {Array.from(
                { length: 4 },
                (_, groupIndex) => (
                  <ReviewGroup
                    key={groupIndex}
                    reviews={reviews}
                    groupIndex={groupIndex}
                  />
                )
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
