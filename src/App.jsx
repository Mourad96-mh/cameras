import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}
import { LangProvider } from "./context/LangContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductsSection from "./components/ProductsSection";
import AboutSection from "./components/AboutSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import LeadsPanel from "./components/LeadsPanel";
import LangSwitcher from "./components/LangSwitcher";
import ProductPage from "./pages/ProductPage";
import CityPage from "./pages/CityPage";
import NotFoundPage from "./pages/NotFoundPage";

function HomePage() {
  return (
    <main>
      <Hero />
      <ProductsSection />
      <AboutSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}

export default function App() {
  const [showLeads, setShowLeads] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === "L") {
        e.preventDefault();
        setShowLeads((v) => !v);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <LangProvider>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/produits/:slug" element={<ProductPage />} />
        <Route path="/:city" element={<CityPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <LangSwitcher variant="mobile" />
      {showLeads && <LeadsPanel onClose={() => setShowLeads(false)} />}
    </LangProvider>
  );
}
