/**
 * FILE: WhoWeAre.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Home/WhoWeAre/WhoWeAre.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: WhoWeAre module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: IllustrationGrid, WhoWeAre
 * IMPORTS: react, react-router-dom, lucide-react, ./WhoWeAre.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import "./WhoWeAre.css";

const features = [
  {
    title: "Checked by a real person",
    description:
      "Every name, photo and file is reviewed before we print it.",
  },
  {
    title: "One piece or a thousand",
    description:
      "A single keepsake gets the same care as a full event order.",
  },
  {
    title: "Clear price before we start",
    description:
      "Custom work is quoted upfront — you approve it first.",
  },
];

/* ==========================================
   FOUR REAL PRODUCT IMAGES
========================================== */

const whoImages = [
  {
    src: "/images/who-figurine.jpg",
    alt: "Custom 3D printed figurine",
  },
  {
    src: "/images/who-character.jpg",
    alt: "3D printed character model",
  },
  {
    src: "/images/who-custom-product.jpg",
    alt: "Custom 3D printed product",
  },
  {
    src: "/images/who-phone-stand.jpg",
    alt: "3D printed phone stand",
  },
];

/* ==========================================
   FOUR-IMAGE GALLERY
========================================== */

function IllustrationGrid() {
  return (
    <div className="who-visuals" aria-label="Our 3D printed products">
      {whoImages.map((image, index) => (
        <div
          className="who-visuals__item"
          key={image.src}
        >
          <img
            className="who-visuals__image"
            src={image.src}
            alt={image.alt}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        </div>
      ))}
    </div>
  );
}

/* ==========================================
   HOME WHO WE ARE
========================================== */

export default function WhoWeAre() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`home-who ${isVisible ? "is-visible" : ""}`}
      aria-labelledby="home-who-title"
    >
      <div className="home-who__container">

        {/* LEFT SIDE — FOUR PRODUCT IMAGES */}
        <div className="home-who__visual reveal-item reveal-item--visual">
          <IllustrationGrid />
        </div>

        {/* RIGHT SIDE — CONTENT */}
        <div className="home-who__content">

          <span className="home-who__eyebrow reveal-item reveal-item--1">
            WHO WE ARE
          </span>

          <h2
            id="home-who-title"
            className="home-who__title reveal-item reveal-item--2"
          >
            A small studio that makes
            <br className="home-who__desktop-break" />
            {" "}every print feel like a gift.
          </h2>

          <p className="home-who__description reveal-item reveal-item--3">
            ProJenius 3D is the making studio of ProJenius Innovation Technology in Madurai. From one name keychain to a hundred event mementos, we design, print and hand-finish every piece — and we only call it done when it looks right to us.
          </p>

          {/* FEATURES */}
          <ul className="home-who__features">
            {features.map((feature, index) => (
              <li
                className={`home-who__feature reveal-item reveal-item--${
                  index + 4
                }`}
                key={feature.title}
              >
                <Check
                  className="home-who__check"
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                />

                <div className="home-who__feature-copy">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* ABOUT BUTTON */}
          <Link
            to="/about"
            className="home-who__button reveal-item reveal-item--7"
          >
            Meet the studio
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

        </div>
      </div>
    </section>
  );
}