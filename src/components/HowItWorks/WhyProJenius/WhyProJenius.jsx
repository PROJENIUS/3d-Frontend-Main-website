/**
 * FILE: WhyProJenius.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/HowItWorks/WhyProJenius/WhyProJenius.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: "WHY PROJENIUS" section — four factual reasons to order (no unsupported claims).
 */
import "./WhyProJenius.css";

const REASONS = [
  ["Made in Madurai", "Every piece is designed, printed and finished in our own studio — not resold."],
  ["A real person checks it", "Our team reviews every custom file, photo and order before printing starts."],
  ["Price before we print", "Custom work is quoted first. You approve the price and details before we begin."],
  ["One piece or a thousand", "From a single name keychain to event and corporate orders, with a sample first for bulk."],
];

export default function WhyProJenius() {
  return (
    <section className="why-projenius" id="why-projenius" aria-labelledby="why-projenius-title">
      <div className="why-projenius__inner">
        <span className="eyebrow">WHY PROJENIUS</span>
        <h2 id="why-projenius-title">What you can count on</h2>
        <ul>
          {REASONS.map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
