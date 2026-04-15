import React from 'react';
import { Terminal } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="logo">
          <Terminal size={24} className="accent-icon"/>
          <span>CS.Dev</span>
        </div>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#projects" className="nav-link">Projects</a>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
