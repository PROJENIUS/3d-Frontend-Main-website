/**
 * FILE: HowItWorksPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/HowItWorks/HowItWorksPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: How It Works page — order journeys, reasons to choose ProJenius and the shared call to action.
 */
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HowItWorks from "../../components/HowItWorks/HowItWorks/HowItWorks.jsx";
import WhyProJenius from "../../components/HowItWorks/WhyProJenius/WhyProJenius.jsx";
import HaveAProjectInMind from "../../components/Common/HaveAProjectInMind/HaveAProjectInMind.jsx";
import useDocumentTitle from "../../hooks/useDocumentTitle.js";

export default function HowItWorksPage() {
  useDocumentTitle("How It Works");
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);
  return (
    <main>
      <HowItWorks />
      <WhyProJenius />
      <HaveAProjectInMind />
    </main>
  );
}
