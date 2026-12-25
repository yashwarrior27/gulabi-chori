import RequireAdmin from './components/RequireAdmin';
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Gallery from './pages/Gallery';
import Testimonials from './pages/Testimonials';
import AddTestimonials from './pages/AddTestimonials';
import Profile from './pages/Profile';
import AddProduct from './pages/AddProduct';
import Home from './pages/Home';
import EditProduct from './pages/EditProduct';
import EditTestimonials from './pages/EditTestimonials';
import Login from './pages/Login';
import Products from './pages/Products';
import AddCollection from './pages/AddCollection';
import Collection from './pages/Collection';
import EditCollection from './pages/EditCollection';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route path="login.html" element={<Navigate to="/login" replace />} />
        <Route path="/" element={<RequireAdmin><MainLayout /></RequireAdmin>}>
          <Route path="gallery" element={<Gallery />} />
          <Route path="gallery.html" element={<Navigate to="/gallery" replace />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="testimonials.html" element={<Navigate to="/testimonials" replace />} />
          <Route path="add-testimonials" element={<AddTestimonials />} />
          <Route path="add-testimonials.html" element={<Navigate to="/add-testimonials" replace />} />
          <Route path="profile" element={<Profile />} />
          <Route path="profile.html" element={<Navigate to="/profile" replace />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="add-product.html" element={<Navigate to="/add-product" replace />} />
          <Route index element={<Home />} />
          <Route path="index.html" element={<Navigate to="/" replace />} />
          <Route path="edit-product" element={<EditProduct />} />
          <Route path="edit-product.html" element={<Navigate to="/edit-product" replace />} />
          <Route path="edit-testimonials" element={<EditTestimonials />} />
          <Route path="edit-testimonials.html" element={<Navigate to="/edit-testimonials" replace />} />
          <Route path="products" element={<Products />} />
          <Route path="products.html" element={<Navigate to="/products" replace />} />
          <Route path="add-collection" element={<AddCollection />} />
          <Route path="add-collection.html" element={<Navigate to="/add-collection" replace />} />
          <Route path="collection" element={<Collection />} />
          <Route path="collection.html" element={<Navigate to="/collection" replace />} />
          <Route path="edit-collection" element={<EditCollection />} />
          <Route path="edit-collection.html" element={<Navigate to="/edit-collection" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
