// Routes. Page templates live in src/pages; their copy lives in src/data.
import { BrowserRouter, Route, Routes } from "react-router-dom";
import TopBar from "./components/layout/TopBar";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ScrollManager from "./components/layout/ScrollManager";
import FloatingCall from "./components/layout/FloatingCall";
import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import SlugPage from "./pages/SlugPage";
import { AboutPage, ContactPage, FaqPage, ReviewsPage, ServiceAreaPage } from "./pages/CompanyPages";
import { NotFound } from "./pages/UtilityPages";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <TopBar />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/service-area" element={<ServiceAreaPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Service pages: /refrigerator-repair, /washer-repair, … */}
          <Route path="/:slug" element={<SlugPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingCall />
    </BrowserRouter>
  );
}
