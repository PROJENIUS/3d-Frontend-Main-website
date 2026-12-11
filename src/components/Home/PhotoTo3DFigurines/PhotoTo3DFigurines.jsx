/**
 * FILE: PhotoTo3DFigurines.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Home/PhotoTo3DFigurines/PhotoTo3DFigurines.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: PhotoTo3DFigurines module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: PhotoIllustration, FigurineIllustration, ProcessCard, PhotoTo3DFigurines
 * IMPORTS: react, react-router-dom, lucide-react, ./PhotoTo3DFigurines.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Info } from "lucide-react";
import "./PhotoTo3DFigurines.css";

/* ==========================================
   PHOTO-TO-3D PROCESS — 8 STEPS
========================================== */

const steps = [
  {
    number: "Step 1",
    title: "Request",
    description: "Send clear photos and pick a style.",
  },
  {
    number: "Step 2",
    title: "Review",
    description: "We check the photos and details.",
  },
  {
    number: "Step 3",
    title: "Preview",
    description: "You see a 3D preview of your figurine.",
  },
  {
    number: "Step 4",
    title: "Revisions",
    description: "Ask for changes until it feels right.",
  },
  {
    number: "Step 5",
    title: "Quote",
    description: "Get one clear, final price.",
  },
  {
    number: "Step 6",
    title: "Approve",
    description: "Say yes to the preview and price.",
  },
  {
    number: "Step 7",
    title: "Printing",
    description: "We print and hand-paint the details.",
  },
  {
    number: "Step 8",
    title: "Delivery",
    description: "Packed safely and sent to your door.",
  },
];

/* ==========================================
   PHOTO ILLUSTRATION
========================================== */

function PhotoIllustration() {
  return (
    <div
      className="home-photo-3d__art home-photo-3d__art--photo"
      role="img"
      aria-label="Illustration of a photograph"
    >
      <div className="hp3d-photo">
        <span className="hp3d-photo__sun" />

        <svg
          className="hp3d-photo__landscape"
          viewBox="0 0 160 100"
          aria-hidden="true"
        >
          <path d="M10 90 L58 25 L88 61 L108 39 L150 90 Z" />
        </svg>
      </div>

      <span className="home-photo-3d__platform" />
    </div>
  );
}

/* ==========================================
   FIGURINE ILLUSTRATION
========================================== */

function FigurineIllustration() {
  return (
    <div
      className="home-photo-3d__art home-photo-3d__art--figurine"
      role="img"
      aria-label="Illustration of a finished 3D figurine"
    >
      <div className="hp3d-figurine">
        <span className="hp3d-figurine__head" />
        <span className="hp3d-figurine__body" />
        <span className="hp3d-figurine__base" />
      </div>

      <span className="home-photo-3d__platform" />
    </div>
  );
}

/* ==========================================
   PROCESS CARD
========================================== */

function ProcessCard({ step, index }) {
  return (
    <article
      className="home-photo-3d__step"
      style={{ "--hp3d-index": index }}
    >
      <span className="home-photo-3d__step-number">
        {step.number}
      </span>

      <h3>{step.title}</h3>

      <p>{step.description}</p>
    </article>
  );
}

/* ==========================================
   HOME PHOTO TO 3D
========================================== */

export default function PhotoTo3DFigurines() {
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
        rootMargin: "0px 0px -25px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`home-photo-3d ${
        isVisible ? "hp3d--visible" : ""
      }`}
      aria-labelledby="home-photo-3d-title"
    >
      <div className="home-photo-3d__container">

        {/* LEFT CONTENT */}
        <div className="home-photo-3d__content">

          <span className="home-photo-3d__eyebrow hp3d-reveal hp3d-reveal--1">
            PHOTO-TO-3D FIGURINES
          </span>

          <h2
            id="home-photo-3d-title"
            className="home-photo-3d__title hp3d-reveal hp3d-reveal--2"
          >
            Your favourite photo,
            <br className="home-photo-3d__desktop-break" />
            {" "}as a figurine you can hold
          </h2>

          <p className="home-photo-3d__description hp3d-reveal hp3d-reveal--3">
            Couples, families, kids, pets — send a few clear photos and choose a style. We design a 3D preview, refine it with you, and print only when you love it.
          </p>

          {/* INFORMATION NOTICE */}
          <div className="home-photo-3d__notice hp3d-reveal hp3d-reveal--4">
            <Info
              size={19}
              strokeWidth={1.8}
              aria-hidden="true"
            />

            <p>
              This is a free request, not an order. You pay nothing until you approve your preview and price.
            </p>
          </div>

          {/* CTA */}
          <div className="home-photo-3d__actions hp3d-reveal hp3d-reveal--5">
            <Link
              to="/photo-to-3d"
              className="home-photo-3d__button"
            >
              Start my figurine
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* RIGHT VISUALS */}
        <div className="home-photo-3d__visuals">

          {/* PHOTO TO FIGURINE COMPARISON */}
          <div className="home-photo-3d__comparison">

            <div className="home-photo-3d__visual-item hp3d-reveal hp3d-reveal--2">
              <PhotoIllustration />
            </div>

            <div
              className="home-photo-3d__arrow hp3d-reveal hp3d-reveal--3"
              aria-hidden="true"
            >
              <ArrowRight size={21} strokeWidth={1.8} />
            </div>

            <div className="home-photo-3d__visual-item hp3d-reveal hp3d-reveal--4">
              <FigurineIllustration />
            </div>

          </div>

          {/* EIGHT PROCESS CARDS */}
          <div className="home-photo-3d__steps">
            {steps.map((step, index) => (
              <ProcessCard
                key={step.number}
                step={step}
                index={index}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}