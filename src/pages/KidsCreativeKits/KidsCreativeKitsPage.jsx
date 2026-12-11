/**
 * FILE: KidsCreativeKitsPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/KidsCreativeKits/KidsCreativeKitsPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Kids' Toys & Creative Kits page.
 * IMPORTS: ../../components/KidsCreativeKits/KidsToysAndCreativeKits/KidsToysAndCreativeKits.jsx, ../../hooks/useDocumentTitle.js
 */
import KidsToysAndCreativeKits from "../../components/KidsCreativeKits/KidsToysAndCreativeKits/KidsToysAndCreativeKits.jsx";
import useDocumentTitle from "../../hooks/useDocumentTitle.js";

export default function KidsCreativeKitsPage() {
  useDocumentTitle("Kids' Toys & Creative Kits");
  return <KidsToysAndCreativeKits />;
}
