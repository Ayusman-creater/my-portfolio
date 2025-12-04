import React, { useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import contactImg from '../../assets/contact.png';
import menuIcon from '../../assets/menu.png';
import { Link } from 'react-scroll';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <img src={logo} alt="Logo" className="logo" />

      {/* Desktop Menu */}
      <div className="desktopMenu">
      <Link
        to="intro"
        smooth={true}
        duration={500}
        spy={true}
        offset={-50}
        activeClass="activeMenu"
        className="desktopMenuListItem"
        onClick={closeMenu}
      >
        Home
      </Link>

      <Link
        to="client"
        smooth={true}
        duration={500}
        spy={true}
        offset={-50}
        activeClass="activeMenu"
        className="desktopMenuListItem"
        onClick={closeMenu}
      >
        Client
      </Link>

      <Link
        to="skills"
        smooth={true}
        duration={500}
        spy={true}
        offset={-50}
        activeClass="activeMenu"
        className="desktopMenuListItem"
        onClick={closeMenu}
      >
        About
      </Link>

      <Link
        to="works"
        smooth={true}
        duration={500}
        spy={true}
        offset={-50}
        activeClass="activeMenu"
        className="desktopMenuListItem"
        onClick={closeMenu}
      >
        Portfolio
      </Link>
    </div>

   <a href="#contact" className="desktopMenuBtn">
  <img src={contactImg} alt="" className="desktopMenuImg" />
  Contact Me
</a>

      {/* Mobile Hamburger Icon */}
      <button className="mobileMenuBtn" onClick={toggleMenu}>
        <img src={menuIcon} alt="Menu" className="menuIcon" />
      </button>

      {/* Mobile Menu */}
      <div className={`mobileMenu ${isMenuOpen ? 'mobileMenuOpen' : ''}`}>
        <Link to="home" smooth={true} duration={500} className="mobileMenuListItem" onClick={closeMenu}>
          Home
        </Link>
        <Link to="client" smooth={true} duration={500} className="mobileMenuListItem" onClick={closeMenu}>
          Client
        </Link>
        <Link to="about" smooth={true} duration={500} className="mobileMenuListItem" onClick={closeMenu}>
          About
        </Link>
        <Link to="portfolio" smooth={true} duration={500} className="mobileMenuListItem" onClick={closeMenu}>
          Portfolio
        </Link>
        <button className="mobileContactBtn" onClick={closeMenu}>
          <img src={contactImg} alt="" className="mobileMenuImg" />
          Contact Me
        </button>
      </div>

      {/* Overlay for mobile menu */}
      {isMenuOpen && <div className="menuOverlay" onClick={closeMenu}></div>}
    </nav>
  );
};

export default Navbar;