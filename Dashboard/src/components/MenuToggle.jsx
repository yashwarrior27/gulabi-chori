import React from 'react';
import { useOutletContext } from 'react-router-dom';

export default function MenuToggle() {
  const { menuOpen, setMenuOpen } = useOutletContext();
  return (
    <button className="navbar-toggler" type="button" aria-controls="navbarSupportedContent" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
      <span className="navbar-toggler-icon" />
    </button>
  );
}
