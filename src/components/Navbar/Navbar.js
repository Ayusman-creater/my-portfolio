import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import contactImg from '../../assets/contact.png';
import menuIcon from '../../assets/menu.png';
import closeIcon from '../../assets/close.png';
import { Link } from 'react-scroll';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Handle contact button click in mobile menu
  const handleMobileContact = () => {
    closeMenu();
    // Small delay to allow menu to close before scrolling
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Close menu on window resize to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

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
        >
          Portfolio
        </Link>
      </div>

      <a href="#contact" className="desktopMenuBtn">
        <img src={contactImg} alt="" className="desktopMenuImg" />
        Contact Me
      </a>

      {/* Mobile Hamburger/Close Icon Button */}
      <button 
        className="mobileMenuBtn" 
        onClick={toggleMenu} 
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
      >
        <img 
          src={isMenuOpen ? closeIcon : menuIcon} 
          alt={isMenuOpen ? "Close" : "Menu"} 
          className="menuIcon" 
        />
      </button>

      {/* Mobile Menu */}
      <div className={`mobileMenu ${isMenuOpen ? 'mobileMenuOpen' : ''}`}>
        <Link 
          to="intro" 
          smooth={true} 
          duration={500} 
          offset={-50} 
          className="mobileMenuListItem" 
          onClick={closeMenu}
        >
          Home
        </Link>
        <Link 
          to="client" 
          smooth={true} 
          duration={500} 
          offset={-50} 
          className="mobileMenuListItem" 
          onClick={closeMenu}
        >
          Client
        </Link>
        <Link 
          to="skills" 
          smooth={true} 
          duration={500} 
          offset={-50} 
          className="mobileMenuListItem" 
          onClick={closeMenu}
        >
          About
        </Link>
        <Link 
          to="works" 
          smooth={true} 
          duration={500} 
          offset={-50} 
          className="mobileMenuListItem" 
          onClick={closeMenu}
        >
          Portfolio
        </Link>
        <button className="mobileContactBtn" onClick={handleMobileContact}>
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