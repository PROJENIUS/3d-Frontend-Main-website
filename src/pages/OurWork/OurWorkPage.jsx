/**
 * FILE: OurWorkPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/OurWork/OurWorkPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Our Work page — gallery of genuine finished work plus the shared call to action.
 */
import OurWorkGallery from "../../components/OurWork/OurWorkGallery/OurWorkGallery.jsx";
import HaveAProjectInMind from "../../components/Common/HaveAProjectInMind/HaveAProjectInMind.jsx";
import useDocumentTitle from "../../hooks/useDocumentTitle.js";

export default function OurWorkPage() {
  useDocumentTitle("Our Work");
  return (
    <main>
      <OurWorkGallery />
      <HaveAProjectInMind />
    </main>
  );
}
