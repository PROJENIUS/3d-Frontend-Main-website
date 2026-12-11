/**
 * FILE: WebsiteLayout.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/layouts/WebsiteLayout.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Shared storefront layout.
 * EXPORTS/DECLARATIONS: WebsiteLayout
 * IMPORTS: react-router-dom, ../components/Common/Navbar/Navbar.jsx, ../components/Common/Footer/Footer.jsx
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */
import { Outlet } from "react-router-dom";
import Navbar from "../components/Common/Navbar/Navbar.jsx";
import Footer from "../components/Common/Footer/Footer.jsx";

export default function WebsiteLayout() {
  return (
    <div className="website-layout">
      <Navbar />

      <main className="website-layout__content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}