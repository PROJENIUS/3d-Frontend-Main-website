/**
 * FILE: AboutPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/About/AboutPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: About page or management screen.
 * EXPORTS/DECLARATIONS: AboutPage
 * IMPORTS: ../../components/About/AboutHero/AboutHero, ../../components/About/MissionVision/MissionVision, ../../components/About/OurJourney/OurJourney, ../../components/About/Values/Values, ../../components/Common/HaveAProjectInMind/HaveAProjectInMind
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import AboutHero from "../../components/About/AboutHero/AboutHero";
import MissionVision from "../../components/About/MissionVision/MissionVision";
import OurJourney from "../../components/About/OurJourney/OurJourney";
import Values from "../../components/About/Values/Values";
import HaveAProjectInMind from "../../components/Common/HaveAProjectInMind/HaveAProjectInMind";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurJourney />
      <MissionVision />
      <Values />
      <HaveAProjectInMind />
    </>
  );
}