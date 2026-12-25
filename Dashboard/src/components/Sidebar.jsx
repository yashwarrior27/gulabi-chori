import { authRequest } from '../auth';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import mobileLogo from '../assets/images/mobile-logo.jpg';
import dashboardIcon from '../assets/images/menu-icon1.png';
import productIcon from '../assets/images/menu-icon4.png';
import collectionIcon from '../assets/images/menu-icon2.png';
import galleryIcon from '../assets/images/menu-icon5.png';
import testimonialIcon from '../assets/images/menu-icon6.png';
import profileIcon from '../assets/images/menu-icon7.png';
import logoutIcon from '../assets/images/menu-icon8.png';

const items = [
  { to: '/', label: 'Dashboard', icon: dashboardIcon },
  { to: '/products', label: 'Products', icon: productIcon, pages: ['/add-product', '/edit-product'] },
  { to: '/collection', label: 'Collection', icon: collectionIcon, pages: ['/add-collection', '/edit-collection'] },
  { to: '/gallery', label: 'Gallery', icon: galleryIcon },
  { to: '/testimonials', label: 'Testimonials', icon: testimonialIcon, pages: ['/add-testimonials', '/edit-testimonials'] },
  { to: '/profile', label: 'Admin Profile', icon: profileIcon },
];

export default function Sidebar({ open, onClose }) {
  const { pathname } = useLocation();
  async function logout() {
    try {
      await authRequest('logout');
      window.location.replace('/login');
    } catch {
      window.alert('Could not sign out. Please try again.');
    }
  }

  const isHome = pathname === '/';

  return (
    <nav className={`navbar navbar-expand-lg${open ? ' show' : ''}`} id="navbarSupportedContent" aria-label="Dashboard navigation">
      <div className="logo-outer text-center">
        <img src={logo} alt="Gulabi Chori" className={`img-fluid${isHome ? ' desktop-logo' : ''}`} />
        {isHome && <img src={mobileLogo} alt="Gulabi Chori" className="img-fluid mobile-logo" />}
      </div>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          {items.map((item) => {
            const active = pathname === item.to || item.pages?.includes(pathname);
            return (
              <li className="nav-item" key={item.to}>
                <Link to={item.to} className={`nav-link${active ? ' active' : ''}`} aria-current={active ? 'page' : undefined} onClick={onClose}>
                  <img src={item.icon} alt="" className="img-fluid" />{' '}{item.label}
                </Link>
              </li>
            );
          })}
          <li className="nav-item">
            <button type="button" className="nav-link" onClick={logout}>
              <img src={logoutIcon} alt="" className="img-fluid" /> Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
