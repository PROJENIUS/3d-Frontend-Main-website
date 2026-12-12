/**
 * FILE: PolicyPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/Policies/PolicyPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Shared layout for the Shipping, Returns, Privacy and Terms pages.
 * IMPORTS: react-router-dom, ./policyContent.js, ../../hooks/useDocumentTitle.js, ./PolicyPage.css
 */
import { Link } from "react-router-dom";
import useDocumentTitle from "../../hooks/useDocumentTitle.js";
import { COMPANY, POLICIES } from "./policyContent.js";
import "./PolicyPage.css";

const LINKS = [
  ["shipping", "/shipping"],
  ["returns", "/returns"],
  ["privacy", "/privacy"],
  ["terms", "/terms"],
];

export default function PolicyPage({ policy }) {
  const page = POLICIES[policy];
  useDocumentTitle(page.title);

  return (
    <main className="policy-page">
      <div className="policy-inner">
        <nav className="policy-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span>{page.title}</span>
        </nav>
        <span className="eyebrow">POLICIES</span>
        <h1>{page.title}</h1>
        <p className="policy-intro">{page.intro}</p>

        <div className="policy-layout">
          <aside className="policy-nav" aria-label="Policy pages">
            {LINKS.map(([key, to]) => (
              <Link
                key={key}
                to={to}
                className={key === policy ? "active" : ""}
                aria-current={key === policy ? "page" : undefined}
              >
                {POLICIES[key].title}
              </Link>
            ))}
          </aside>

          <article className="policy-body">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </section>
            ))}

            <section className="policy-contact">
              <h2>Contact us</h2>
              <p>
                <strong>{COMPANY.name}</strong> ({COMPANY.brand})
                <br />
                {COMPANY.address}
                <br />
                Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> ·
                Phone: <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>{COMPANY.phone}</a>
              </p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
