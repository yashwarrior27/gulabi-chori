import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import mobileLogo from '../../assets/images/mobile-logo.jpg';

export default function Navbar({ onOpenLogin }) {
  const [scrolled, setScrolled] = useState(false);
  const [navExpanded, setNavExpanded] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeNav = () => {
    setNavExpanded(false);
    setDropdownOpen(false);
  };

  return (
    <nav className={`navbar navbar-expand-lg ${scrolled ? 'active' : ''}`} data-aos="fade-down" data-aos-duration="1500">
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={closeNav}>
          <img src={logo} alt="Gulabi Chori" className="img-fluid desktop-logo" />
          <img src={mobileLogo} alt="Gulabi Chori" className="img-fluid mobile-logo" />
        </Link>
        <button
          className={`navbar-toggler ${navExpanded ? '' : 'collapsed'}`}
          type="button"
          onClick={() => setNavExpanded(!navExpanded)}
          aria-controls="navbarSupportedContent"
          aria-expanded={navExpanded}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${navExpanded ? 'show' : ''}`} id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                to="/"
                onClick={closeNav}
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                to="/about-us"
                onClick={closeNav}
              >
                About Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                to="/product"
                onClick={closeNav}
              >
                Product
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                to="/collection"
                onClick={closeNav}
              >
                Collection
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                to="/gallery"
                onClick={closeNav}
              >
                Gallery
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                to="/contact-us"
                onClick={closeNav}
              >
                Contact
              </NavLink>
            </li>
            <li className="nav-item dropdown position-relative">
              <button
                className="nav-link dropdown-toggle btn border-0 bg-transparent"
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
              >
                Profile
              </button>
              <ul className={`dropdown-menu position-absolute ${dropdownOpen ? 'show' : ''}`} style={{ right: 0, left: 'auto' }}>
                <li>
                  <button
                    className="nav-link dropdown-item btn border-0 text-start w-100"
                    type="button"
                    onClick={() => {
                      closeNav();
                      if (onOpenLogin) onOpenLogin();
                    }}
                  >
                    Login
                  </button>
                </li>
                <li>
                  <NavLink
                    className="nav-link dropdown-item"
                    to="/order-history"
                    onClick={closeNav}
                  >
                    Order History
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
