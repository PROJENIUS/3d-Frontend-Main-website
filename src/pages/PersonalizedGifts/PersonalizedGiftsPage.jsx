/**
 * FILE: PersonalizedGiftsPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/PersonalizedGifts/PersonalizedGiftsPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Personalized Gifts page — hero, "Make it personal" preview and the gift enquiry form.
 * IMPORTS: ../../components/PersonalizedGifts/PersonalizedGiftsHero/PersonalizedGiftsHero.jsx, ../../components/PersonalizedGifts/MakeItPersonal/MakeItPersonal.jsx, ../../components/Common/InquiryForm/InquiryForm.jsx, ../../hooks/useDocumentTitle.js
 */
import PersonalizedGiftsHero from "../../components/PersonalizedGifts/PersonalizedGiftsHero/PersonalizedGiftsHero.jsx";
import MakeItPersonal from "../../components/PersonalizedGifts/MakeItPersonal/MakeItPersonal.jsx";
import InquiryForm from "../../components/Common/InquiryForm/InquiryForm.jsx";
import useDocumentTitle from "../../hooks/useDocumentTitle.js";

export default function PersonalizedGiftsPage() {
  useDocumentTitle("Personalized Gifts");
  return (
    <>
      <PersonalizedGiftsHero />
      <MakeItPersonal />
      <section className="section container">
        <InquiryForm
          kind="personalized-gift"
          title="Ask about a personalised gift"
        />
      </section>
    </>
  );
}
