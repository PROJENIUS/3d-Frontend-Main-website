/**
 * FILE: MakeItPersonal.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/PersonalizedGifts/MakeItPersonal/MakeItPersonal.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: "MAKE IT PERSONAL" section — name/text input with a live personalised-print preview.
 * IMPORTS: react
 */
import { useState } from "react";

const TEXT_EXAMPLES = [
  { label: "Your name", value: "" },
  { label: "Initials", value: "AB" },
  { label: "Custom text", value: "CREATE" },
];

export default function MakeItPersonal() {
  const [name, setName] = useState("");

  return (
    <section className="section gift-band">
      <div className="container">
        <div className="split-section">
          {/* NAME CUSTOMIZATION */}
          <div className="name-customizer">
            <div className="name-form-header">
              <span className="eyebrow">MAKE IT PERSONAL</span>
              <h2>Try their name on it</h2>
              <p>
                Type a name, initials or a short word and watch your gift take
                shape. We’ll match the colours and size with you.
              </p>
            </div>

            <div className="name-input-group">
              <label htmlFor="service-name">Your name or custom text</label>

              <input
                id="service-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={12}
                placeholder="e.g. Aadhya"
                autoComplete="off"
                aria-describedby="name-helper"
              />

              <div className="name-input-meta">
                <span id="name-helper">Maximum 12 characters</span>
                <span>{name.length}/12</span>
              </div>
            </div>

            <div className="name-chips" aria-label="Text examples">
              {TEXT_EXAMPLES.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={name === item.value ? "active" : ""}
                  onClick={() => setName(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <p className="name-preview-note">
              Preview is illustrative. Final colours, dimensions and spacing
              are confirmed with you before printing.
            </p>
          </div>

          {/* LIVE PREVIEW */}
          <div className="name-preview-wrapper">
            <div className="name-preview">
              <span className="name-preview-label">
                YOUR PERSONALIZED DESIGN
              </span>

              <div className="name-preview-product">
                <span className="name-preview-dot" />
                <span className="name-preview-text">
                  {name.trim() || "YOUR NAME"}
                </span>
              </div>

              <small>✳ Layer by layer · Made just for you</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
