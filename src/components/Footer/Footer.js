import React, { useState, useEffect } from 'react';
import './footer.css';
import logo from '../../assets/logo.png';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Handle scroll for back to top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Get current year
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="footer">
        <div className="footerContent">
          {/* Top Section */}
          <div className="footerTop">
            {/* Brand Section */}
            <div className="footerBrand">
              <img 
                src={logo}
                alt="logo" 
                className="footerLogo"
              />
              <p className="footerTagline">
                Full Stack Developer & UI/UX Designer passionate about creating 
                beautiful, functional, and user-centered digital experiences.
              </p>
              <div className="footerSocial">
                <a 
                  href="https://github.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="socialIcon"
                  aria-label="GitHub"
                >
                  <i className="fa-brands fa-github"></i>
                </a>
                <a 
                  href="https://linkedin.com/in/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="socialIcon"
                  aria-label="LinkedIn"
                >
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
                <a 
                  href="https://twitter.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="socialIcon"
                  aria-label="Twitter"
                >
                  <i className="fa-brands fa-twitter"></i>
                </a>
                <a 
                  href="https://instagram.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="socialIcon"
                  aria-label="Instagram"
                >
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a 
                  href="mailto:ayushmansahuayus@gmail.com" 
                  className="socialIcon"
                  aria-label="Email"
                >
                  <i className="fa-solid fa-envelope"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footerSection">
              <h3>Quick Links</h3>
              <div className="footerLinks">
                <a href="#home" className="footerLink">Home</a>
                <a href="#clients" className="footerLink">Clients</a>
                <a href="#about" className="footerLink">About</a>
                <a href="#portfolio" className="footerLink">Portfolio</a>
                <a href="#contact" className="footerLink">Contact</a>
              </div>
            </div>

            {/* Services */}
            <div className="footerSection">
              <h3>Services</h3>
              <div className="footerLinks">
                <a href="#full-website" className="footerLink">Full Website Development</a>
                <a href="#frontend" className="footerLink">Frontend Development</a>
                <a href="#backend" className="footerLink">Backend & API Development</a>
                <a href="#custom-apps" className="footerLink">Custom Web Applications</a>
                <a href="#ecommerce" className="footerLink">E-Commerce Solutions</a>
                <a href="#database" className="footerLink">Database Design & Management</a>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="footerBottom">
            <p className="footerCopyright">
              © {currentYear} <span>Ayushman Sahu</span>. All rights reserved.
            </p>
            <div className="footerBottomLinks">
              <a href="#privacy" className="footerBottomLink">Privacy Policy</a>
              <a href="#terms" className="footerBottomLink">Terms of Service</a>
              <a href="#sitemap" className="footerBottomLink">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button 
        className={`backToTop ${!showBackToTop ? 'hidden' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <i className="fa-solid fa-arrow-up"></i>
      </button>
    </>
  );
};

export default Footer;