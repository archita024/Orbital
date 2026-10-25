import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StarfieldCanvas from "./components/StarfieldCanvas";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import MissionPage from "./pages/MissionPage";
import ContactPage from "./pages/ContactPage";

// Scroll to top automatically on route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Background Interactive Starfield and Ambient Atmosphere */}
      <StarfieldCanvas />

      {/* Floating Glassmorphic Navigation Bar */}
      <Navbar />

      {/* Main Page Routing */}
      <main style={{ position: "relative", zIndex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/mission" element={<MissionPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      {/* Global Brand Footer */}
      <Footer />
    </BrowserRouter>
  );
}
