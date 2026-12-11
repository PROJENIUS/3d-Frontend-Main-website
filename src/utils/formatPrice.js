/**
 * FILE: formatPrice.js
 * PATH: ProJenius-3D-Website-Frontend/src/utils/formatPrice.js
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: formatPrice module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: No static imports detected.
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */
export const formatPrice = (value) => `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(Number(value || 0))}`;
