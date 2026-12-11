/**
 * FILE: FAQPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/FAQ/FAQPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: FAQ page — published questions and answers from the API.
 * IMPORTS: react, react-router-dom, ../../hooks/useDocumentTitle.js, ../../utils/api.js
 * API PATH LITERALS: /faqs/public
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useDocumentTitle from "../../hooks/useDocumentTitle.js";
import { apiRequest } from "../../utils/api.js";

export default function FAQPage() {
  useDocumentTitle("FAQs");
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    apiRequest("/faqs/public")
      .then((payload) => {
        if (cancelled) return;
        setFaqs((payload.data || payload.items || []).filter((row) => row.question && row.answer));
      })
      .catch((requestError) => { if (!cancelled) setError(requestError.message); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="section container">
      <span className="eyebrow">FAQ</span>
      <h1>Good to know before you order</h1>
      <p className="lede">Quick answers on orders, delivery and custom prints. Still curious? <Link to="/contact">Message the studio</Link> — we usually reply the same day.</p>
      <div className="faq-list">
        {loading && <p role="status">Loading published FAQs…</p>}
        {!loading && error && <p className="form-error" role="alert">{error}</p>}
        {!loading && !error && faqs.length === 0 && <p>No FAQs have been published yet.</p>}
        {!loading && !error && faqs.map((faq, index) => (
          <details key={faq._id || faq.id || faq.question} open={index === 0}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
