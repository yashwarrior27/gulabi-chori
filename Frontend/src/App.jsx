import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AOS from 'aos';

import MainLayout from './layouts/MainLayout';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';

import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Product from './pages/Product';
import ProductDetail from './pages/ProductDetail';
import ProductSingleDetail from './pages/ProductSingleDetail';
import Collection from './pages/Collection';
import CollectionSingleDetail from './pages/CollectionSingleDetail';
import Gallery from './pages/Gallery';
import ContactUs from './pages/ContactUs';
import OrderHistory from './pages/OrderHistory';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about-us" element={<AboutUs />} />
          <Route path="product" element={<Product />} />
          <Route path="product-detail" element={<ProductDetail />} />
          <Route path="product-single-detail" element={<ProductSingleDetail />} />
          <Route path="collection" element={<Collection />} />
          <Route path="collection-single-detail" element={<CollectionSingleDetail />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact-us" element={<ContactUs />} />
          <Route path="order-history" element={<OrderHistory />} />
          <Route path="terms" element={<Terms />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
