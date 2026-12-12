/**
 * FILE: BulkOrdersPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/BulkOrders/BulkOrdersPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Bulk & event orders page — sends the bulk quote form to the enquiries API.
 * IMPORTS: BulkOrderForm, BulkOrdersHero, ../../utils/submission.js
 */
import BulkOrderForm from "../../components/BulkOrders/BulkOrderForm/BulkOrderForm";
import BulkOrdersHero from "../../components/BulkOrders/BulkOrdersHero/BulkOrdersHero";
import useDocumentTitle from "../../hooks/useDocumentTitle.js";
import { submitInquiry } from "../../utils/submission.js";

async function sendBulkRequest({ files = [], productLabel, ...form }) {
  const details = [
    `Product: ${productLabel}`,
    `Purpose: ${form.purpose}`,
    `Quantity: ${form.quantity}`,
    `Event date: ${form.eventDate || "Not given"}`,
    `Budget: ${form.budget}`,
    `Organisation: ${form.organisation || "—"}`,
    "",
    form.requirements || "No extra requirements given.",
  ].join("\n");

  const result = await submitInquiry({
    ...form,
    kind: "bulk",
    subject: `Bulk order: ${form.quantity} × ${productLabel}`,
    details,
    attachments: files,
  });
  if (!result.ok) throw new Error(result.message);
  return result.data;
}

export default function BulkOrdersPage() {
  useDocumentTitle("Bulk & Event Orders");
  return (
    <main>
      <BulkOrdersHero />
      <BulkOrderForm onSubmit={sendBulkRequest} />
    </main>
  );
}
