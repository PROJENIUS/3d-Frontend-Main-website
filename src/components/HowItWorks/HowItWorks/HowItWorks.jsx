/**
 * FILE: HowItWorks.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/HowItWorks/HowItWorks/HowItWorks.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: "HOW IT WORKS" section — ordering, customisation, approval and delivery steps.
 */
import { Link } from "react-router-dom";
import "./HowItWorks.css";

const JOURNEYS = [
  {
    key: "ready",
    title: "Ready-made products",
    intro: "Pick something from the shop and we take it from there.",
    steps: [
      ["Choose", "Browse the shop, add products to your cart and check out."],
      ["We confirm", "Our studio checks your order and contacts you to confirm it."],
      ["Packed with care", "Each piece is checked, wrapped and packed safely."],
      ["Delivered", "We ship it with tracking, or you pick it up at our Madurai studio."],
    ],
    action: { label: "Start shopping", to: "/shop" },
  },
  {
    key: "custom",
    title: "Personalised & custom prints",
    intro: "Names, photos, your own 3D file or a brand-new idea.",
    steps: [
      ["Tell us", "Upload a file or photo, or describe what you want made."],
      ["Quote & preview", "We review it and send a clear price — and a design preview where needed."],
      ["You approve", "Nothing is printed until you are happy with the details."],
      ["Print & deliver", "We print, finish, check and deliver your piece."],
    ],
    action: { label: "Request a custom print", to: "/custom-printing" },
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works" aria-labelledby="how-it-works-title">
      <div className="how-it-works__inner">
        <span className="eyebrow">HOW IT WORKS</span>
        <h1 id="how-it-works-title">From your idea to your door, step by step</h1>
        <p className="lede">
          Whether you pick a ready-made gift or send us your own design, this is
          exactly what happens after you order.
        </p>

        <div className="how-it-works__journeys">
          {JOURNEYS.map((journey) => (
            <article className={`hiw-journey hiw-journey--${journey.key}`} key={journey.key}>
              <h2>{journey.title}</h2>
              <p>{journey.intro}</p>
              <ol>
                {journey.steps.map(([title, text], index) => (
                  <li key={title}>
                    <span className="hiw-step-number" aria-hidden="true">{index + 1}</span>
                    <span>
                      <strong>{title}</strong>
                      <small>{text}</small>
                    </span>
                  </li>
                ))}
              </ol>
              <Link className="button coral" to={journey.action.to}>
                {journey.action.label}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
