/**
 * FILE: BulkOrdersPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/BulkOrders/BulkOrdersPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: BulkOrders page or management screen.
 * EXPORTS/DECLARATIONS: BulkOrdersPage
 * IMPORTS: ../../components/BulkOrders/BulkOrderForm/BulkOrderForm, ../../components/BulkOrders/BulkOrdersHero/BulkOrdersHero
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */
import BulkOrderForm from "../../components/BulkOrders/BulkOrderForm/BulkOrderForm";
import BulkOrdersHero from "../../components/BulkOrders/BulkOrdersHero/BulkOrdersHero";

export default function BulkOrdersPage() {
  return (
    <main>
      <BulkOrdersHero />
      <BulkOrderForm />
    </main>
  );
}