/**
 * FILE: App.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/App.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Application route composition and access gates.
 * EXPORTS/DECLARATIONS: App
 * IMPORTS: react-router-dom, ./layouts/WebsiteLayout.jsx, ./pages/Home/HomePage.jsx, ./pages/Shop/ShopPage.jsx, ./pages/Contact/ContactPage.jsx, ./pages/CustomPrinting/CustomPrintingPage.jsx, ./pages/DesignServices/DesignServicesPage.jsx, ./pages/BulkOrders/BulkOrdersPage.jsx, ./pages/PhotoTo3D/PhotoTo3DPage.jsx, ./pages/About/AboutPage.jsx, ./pages/Cart/CartPage.jsx, ./pages/Checkout/CheckoutPage.jsx, ./pages/ProductDetails/ProductDetailsPage.jsx, ./pages/PersonalizedGifts/PersonalizedGiftsPage.jsx, ./pages/KidsCreativeKits/KidsCreativeKitsPage.jsx, ./pages/FAQ/FAQPage.jsx
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { Routes, Route, Navigate } from "react-router-dom";
import PolicyPage from "./pages/Policies/PolicyPage.jsx";
import OurWorkPage from "./pages/OurWork/OurWorkPage.jsx";
import HowItWorksPage from "./pages/HowItWorks/HowItWorksPage.jsx";

import WebsiteLayout from "./layouts/WebsiteLayout.jsx";

import HomePage from "./pages/Home/HomePage.jsx";
import ShopPage from "./pages/Shop/ShopPage.jsx";
import ContactPage from "./pages/Contact/ContactPage.jsx";
import CustomPrintingPage from "./pages/CustomPrinting/CustomPrintingPage.jsx";
import DesignServicesPage from "./pages/DesignServices/DesignServicesPage.jsx";
import BulkOrdersPage from "./pages/BulkOrders/BulkOrdersPage.jsx";
import PhotoTo3DPage from "./pages/PhotoTo3D/PhotoTo3DPage.jsx";
import AboutPage from "./pages/About/AboutPage.jsx";
import CartPage from "./pages/Cart/CartPage.jsx";
import CheckoutPage from "./pages/Checkout/CheckoutPage.jsx";
import ProductDetailsPage from "./pages/ProductDetails/ProductDetailsPage.jsx";
import PersonalizedGiftsPage from "./pages/PersonalizedGifts/PersonalizedGiftsPage.jsx";
import KidsCreativeKitsPage from "./pages/KidsCreativeKits/KidsCreativeKitsPage.jsx";
import FAQPage from "./pages/FAQ/FAQPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<WebsiteLayout />}>
        {/* Main pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/personalized-gifts" element={<PersonalizedGiftsPage />} />
        <Route path="/kids-creative-kits" element={<KidsCreativeKitsPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/about" element={<AboutPage />} />

        {/* Services */}
        <Route
          path="/custom-printing"
          element={<CustomPrintingPage />}
        />
        <Route
          path="/design-services"
          element={<DesignServicesPage />}
        />
        <Route
          path="/bulk-orders"
          element={<BulkOrdersPage />}
        />
        <Route
          path="/photo-to-3d"
          element={<PhotoTo3DPage />}
        />

        {/* Cart and Checkout */}
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        {/* Contact */}
        <Route path="/contact" element={<ContactPage />} />

        {/* Redirect unknown routes to Home */}
        <Route path="/our-work" element={<OurWorkPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/shipping" element={<PolicyPage policy="shipping" />} />
        <Route path="/returns" element={<PolicyPage policy="returns" />} />
        <Route path="/privacy" element={<PolicyPage policy="privacy" />} />
        <Route path="/terms" element={<PolicyPage policy="terms" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
