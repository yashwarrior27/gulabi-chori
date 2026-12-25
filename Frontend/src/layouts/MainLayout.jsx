import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import LoginModal from '../components/LoginModal/LoginModal';

export default function MainLayout() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="app-layout">
      <Navbar onOpenLogin={() => setIsLoginOpen(true)} />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}

