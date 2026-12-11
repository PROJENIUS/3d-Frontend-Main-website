/**
 * FILE: main.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/main.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Application bootstrap and root rendering.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: react, react-dom/client, react-router-dom, ./context/CartContext.jsx, ./App.jsx, ./styles/index.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import App from './App.jsx';
import './styles/index.css';
import './styles/polish.css';
createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><CartProvider><App /></CartProvider></BrowserRouter></React.StrictMode>);
