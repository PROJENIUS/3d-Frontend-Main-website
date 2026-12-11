/**
 * FILE: DesignServicesPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/DesignServices/DesignServicesPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: DesignServices page or management screen.
 * EXPORTS/DECLARATIONS: DesignServicesPage
 * IMPORTS: react-router-dom
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { Link } from "react-router-dom";

export default function DesignServicesPage() {
  return (
    <section className="design-services-page">
      <div className="design-services-page__content">
        <p>3D DESIGN SERVICES</p>

        <h1>Turn your idea into a 3D model.</h1>

        <p>
          Share your concept, sketch, or requirements with our team.
          We'll help you transform your idea into a 3D design.
        </p>

        <Link to="/custom-printing">
          Explore Custom Printing
        </Link>
      </div>
    </section>
  );
}
