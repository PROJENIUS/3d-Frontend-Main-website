/**
 * FILE: WhatWeMakeForYou.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Home/WhatWeMakeForYou/WhatWeMakeForYou.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: WhatWeMakeForYou module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: ServiceIllustration, FeaturedIllustration, ServiceCard, WhatWeMakeForYou
 * IMPORTS: react, react-router-dom, lucide-react, ./WhatWeMakeForYou.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./WhatWeMakeForYou.css";

/* ==========================================
   HOME SERVICES DATA
   Four regular services + one featured service
========================================== */

const services = [
  {
    id: "personalized-gifts",
    title: "Personalized Gifts & Keychains",
    description: "Name keychains, name plates and lamps with your words on them.",
    linkText: "Personalize a gift",
    href: "/personalized-gifts",
    theme: "gift",
  },
  {
    id: "photo-to-3d",
    title: "Photo-to-3D Figurines",
    description: "Couples, families, pets — from your photo to a figurine you can hold.",
    linkText: "Send a photo",
    href: "/photo-to-3d",
    theme: "figurine",
  },
  {
    id: "bulk-orders",
    title: "Bulk & Event Orders",
    description: "Return gifts, corporate mementos and fest merchandise, made to match.",
    linkText: "Get a bulk quote",
    href: "/bulk-orders",
    theme: "bulk",
  },
  {
    id: "design-services",
    title: "3D Design & Prototyping",
    description: "Got a sketch or just an idea? We model it and print a prototype.",
    linkText: "Share your idea",
    href: "/custom-printing?service=design",
    theme: "design",
  },
];

/* ==========================================
   SERVICE CARD ILLUSTRATIONS
========================================== */

function ServiceIllustration({ theme }) {
  return (
    <span
      className={`home-services__illustration home-services__illustration--${theme}`}
      aria-hidden="true"
    >
      {theme === "gift" && (
        <span className="hs-gift">
          <span className="hs-gift__lid" />
          <span className="hs-gift__body" />
          <span className="hs-gift__ribbon" />
          <span className="hs-gift__bow hs-gift__bow--left" />
          <span className="hs-gift__bow hs-gift__bow--right" />
        </span>
      )}

      {theme === "figurine" && (
        <span className="hs-figurine">
          <span className="hs-figurine__head" />
          <span className="hs-figurine__body" />
          <span className="hs-figurine__base" />
        </span>
      )}

      {theme === "bulk" && (
        <span className="hs-bulk">
          <span className="hs-bulk__box" />
          <span className="hs-bulk__ribbon" />
          <span className="hs-bulk__bow" />
        </span>
      )}

      {theme === "design" && (
        <span className="hs-design">
          <span className="hs-design__pencil" />
          <span className="hs-design__base" />
        </span>
      )}
    </span>
  );
}

/* ==========================================
   FEATURED CUSTOM PRINTING ILLUSTRATION
========================================== */

function FeaturedIllustration() {
  return (
    <div
      className="home-services__featured-art"
      aria-hidden="true"
    >
      <span className="hs-cube">
        <span className="hs-cube__top" />
        <span className="hs-cube__left" />
        <span className="hs-cube__right" />
        <span className="hs-cube__edge hs-cube__edge--one" />
        <span className="hs-cube__edge hs-cube__edge--two" />
        <span className="hs-cube__edge hs-cube__edge--three" />
      </span>

      <span className="hs-cube-shadow" />
    </div>
  );
}

/* ==========================================
   INDIVIDUAL SERVICE CARD
========================================== */

function ServiceCard({ service }) {
  return (
    <article
      className={`home-services__card home-services__card--${service.theme}`}
    >
      <ServiceIllustration theme={service.theme} />

      <h3>{service.title}</h3>

      <p>{service.description}</p>

      <Link
        className="home-services__card-link"
        to={service.href}
        aria-label={`${service.linkText}: ${service.title}`}
      >
        {service.linkText}
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </article>
  );
}

/* ==========================================
   HOME SERVICES SECTION
========================================== */

export default function WhatWeMakeForYou() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`home-services ${isVisible ? "is-visible" : ""}`}
      aria-labelledby="home-services-title"
    >
      <div className="home-services__container">

        {/* SECTION HEADER */}
        <header className="home-services__header">
          <div className="home-services__heading-group hs-reveal hs-reveal--heading">
            <span className="home-services__eyebrow">
              WHAT WE MAKE FOR YOU
            </span>

            <h2 id="home-services-title">
              One studio for
              <br className="home-services__desktop-break" />
              {" "}every 3D idea
            </h2>
          </div>

          <p className="home-services__intro hs-reveal hs-reveal--intro">
            Pick something ready, add a name, send a photo or a file — or just tell us the idea. We'll take it from there.
          </p>
        </header>

        {/* MAIN SERVICES LAYOUT */}
        <div className="home-services__layout">

          {/* FEATURED SERVICE */}
          <article className="home-services__featured hs-reveal hs-reveal--featured">
            <div className="home-services__featured-copy">
              <span className="home-services__badge">
                MOST REQUESTED
              </span>

              <h3>Custom 3D Printing</h3>

              <p>
                Already have a 3D model? Upload your STL, 3MF or OBJ file — we check it, suggest the right material and send a clear quote before we print.
              </p>

              <Link
                to="/custom-printing"
                className="home-services__featured-link"
              >
                Upload your file
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <FeaturedIllustration />
          </article>

          {/* FOUR SERVICE CARDS */}
          <div className="home-services__grid">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}