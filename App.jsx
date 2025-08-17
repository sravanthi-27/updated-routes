import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./index.css";

import HomePage from "./components/home/HomePage";
import DealsSlider from "./components/deals/DealsSlider"; 
import DealDetail from "./components/deals/DealDetail";
import ServiceListing from "./components/service/ServiceListing";
import ServiceDetail from "./components/service/ServiceDetail";
import Faq from "./components/home/Faq"; 
import Layout from "./components/utils/Layout";
import ScrollToTop from "./components/ScrollToTop"; 

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Wrap all pages with Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="deals" element={<DealsSlider />} />
          <Route path="deals/:id" element={<DealDetail />} />
          <Route path="services" element={<ServiceListing />} />
          <Route path="services/:id" element={<ServiceDetail />} />
          <Route path="faq" element={<Faq />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;