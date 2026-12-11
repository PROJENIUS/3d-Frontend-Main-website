/**
 * FILE: Custom3DPrinting.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Home/Custom3DPrinting/Custom3DPrinting.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Custom3DPrinting module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: CubeIllustration, FilePreview, ProcessStep, Custom3DPrinting
 * IMPORTS: react, react-router-dom, lucide-react, ./Custom3DPrinting.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Upload,
  Box,
  CheckCircle2,
} from "lucide-react";
import "./Custom3DPrinting.css";

/* ==========================================
   CUSTOM PRINTING STEPS
========================================== */

const steps = [
  {
    number: "1",
    title: "Send your file",
    description: "STL, 3MF or OBJ, with size and colour",
  },
  {
    number: "2",
    title: "We check it",
    description: "Printability, material and finish",
  },
  {
    number: "3",
    title: "You approve the quote",
    description: "We print only after you say yes",
  },
];

/* ==========================================
   3D CUBE ILLUSTRATION
========================================== */

function CubeIllustration() {
  return (
    <div
      className="hcustom-cube-scene"
      role="img"
      aria-label="Illustration of a 3D printed cube"
    >
      <span className="hcustom-cube-shadow" />

      <div className="hcustom-cube">
        <span className="hcustom-cube__face hcustom-cube__face--top" />
        <span className="hcustom-cube__face hcustom-cube__face--left" />
        <span className="hcustom-cube__face hcustom-cube__face--right" />

        <span className="hcustom-cube__edge hcustom-cube__edge--left" />
        <span className="hcustom-cube__edge hcustom-cube__edge--center" />
        <span className="hcustom-cube__edge hcustom-cube__edge--right" />
      </div>
    </div>
  );
}

/* ==========================================
   FILE PREVIEW
========================================== */

function FilePreview() {
  return (
    <div className="hcustom-preview">
      <div className="hcustom-preview__top">
        <span className="hcustom-preview__filename">
          bracket-v2.stl
        </span>

        <span className="hcustom-preview__label">
          3D preview
        </span>
      </div>

      <div className="hcustom-preview__canvas">
        <CubeIllustration />
      </div>

      <div className="hcustom-preview__metadata">
        <span>≈ 84 × 40 × 22 mm</span>
        <span>PETG suggested</span>

        <span className="hcustom-preview__status">
          <span className="hcustom-preview__status-dot" />
          Waiting for review
        </span>
      </div>
    </div>
  );
}

/* ==========================================
   PROCESS STEP
========================================== */

function ProcessStep({ step }) {
  return (
    <div className="hcustom-step">
      <span className="hcustom-step__number">
        {step.number}
      </span>

      <div className="hcustom-step__copy">
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>

      <CheckCircle2
        className="hcustom-step__check"
        size={17}
        aria-hidden="true"
      />
    </div>
  );
}

/* ==========================================
   HOME CUSTOM PRINTING
========================================== */

export default function Custom3DPrinting() {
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
      className={`home-custom-printing ${
        isVisible ? "hcustom--visible" : ""
      }`}
      aria-labelledby="hcustom-title"
    >
      <div className="hcustom-container">
        <div className="hcustom-layout">

          {/* LEFT SIDE — 3D PREVIEW */}
          <div className="hcustom-visual hcustom-reveal hcustom-reveal--left">
            <FilePreview />
          </div>

          {/* RIGHT SIDE — CONTENT */}
          <div className="hcustom-content hcustom-reveal hcustom-reveal--right">

            <span className="hcustom-eyebrow">
              CUSTOM 3D PRINTING
            </span>

            <h2 id="hcustom-title">
              Got a 3D file?
              <br />
              We&apos;ll bring it to life.
            </h2>

            <p className="hcustom-description">
              Send your model with the size, colour and finish you have in mind. We check that it will print well and reply with a clear quote — nothing is printed until you approve.
            </p>

            {/* SUPPORTED FORMATS */}
            <div
              className="hcustom-formats"
              aria-label="Supported file formats"
            >
              <span>STL</span>
              <span>3MF</span>
              <span>OBJ</span>
            </div>

            {/* THREE PROCESS STEPS */}
            <div
              className="hcustom-steps"
              aria-label="Custom printing process"
            >
              {steps.map((step) => (
                <ProcessStep
                  key={step.number}
                  step={step}
                />
              ))}
            </div>

            {/* ACTION BUTTONS */}
            <div className="hcustom-actions">
              <Link
                to="/custom-printing"
                className="hcustom-button hcustom-button--primary"
              >
                <Upload size={16} aria-hidden="true" />

                <span>Upload my file</span>

                <ArrowRight size={15} aria-hidden="true" />
              </Link>

              <Link
                to="/custom-printing?service=design"
                className="hcustom-button hcustom-button--secondary"
              >
                <Box size={16} aria-hidden="true" />

                <span>No file? We'll design it</span>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}