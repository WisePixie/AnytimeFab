import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { App } from "./App";

import { Services } from "./pages/Services";
import { Portfolio } from "./pages/Portfolio";
import { Contact } from "./pages/Contact";
import { Shop } from "./pages/Shop";
import { Quote } from "./pages/Quote";
import { Navbar } from "./components/Navbar";
export function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<App />} />

        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/rfq" element={<Navigate to="/quote" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
