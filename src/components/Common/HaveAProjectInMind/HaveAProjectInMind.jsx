/**
 * FILE: HaveAProjectInMind.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Common/HaveAProjectInMind/HaveAProjectInMind.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: HaveAProjectInMind module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: HaveAProjectInMind
 * IMPORTS: react, react-router-dom, lucide-react, ./HaveAProjectInMind.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./HaveAProjectInMind.css";

export default function HaveAProjectInMind() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return undefined;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`home-contact-cta ${
        isVisible ? "home-contact-cta--visible" : ""
      }`}
      aria-labelledby="home-contact-cta-title"
    >
      <div className="home-contact-cta__inner">
        <div className="home-contact-cta__content">
          <span className="home-contact-cta__eyebrow">
            HAVE A PROJECT IN MIND?
          </span>

          <h2 id="home-contact-cta-title">
            Have something special
            <br className="home-contact-cta__desktop-break" /> in mind?
          </h2>

          <p>
            Send us a photo, a sketch, a file or just a sentence about your idea. We'll reply with options and a clear quote.
          </p>
        </div>

        <div className="home-contact-cta__actions">
          <Link
            to="/custom-printing"
            className="home-contact-cta__button home-contact-cta__button--primary"
          >
            Start my custom order
            <ArrowRight
              className="home-contact-cta__arrow"
              size={17}
              aria-hidden="true"
            />
          </Link>

          <Link
            to="/contact"
            className="home-contact-cta__button home-contact-cta__button--secondary"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
