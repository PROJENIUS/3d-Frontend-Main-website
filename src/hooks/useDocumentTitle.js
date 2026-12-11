/**
 * FILE: useDocumentTitle.js
 * PATH: ProJenius-3D-Website-Frontend/src/hooks/useDocumentTitle.js
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: useDocumentTitle module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: react
 * HOOKS: useDocumentTitle, useEffect
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect } from 'react';
export default function useDocumentTitle(title){useEffect(()=>{document.title=title+' | ProJenius 3D Printing'},[title])}
