import React, { useState, useEffect } from 'react';
import './works.css';

const Works = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Web Application',
      description: 'A full-featured online shopping platform with product management, advanced filters, cart system, secure checkout, payment gateway integration, and an intuitive admin dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'Payment Gateway'],
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&q=80'
    },
    {
      id: 2,
      title: 'Job Portal Web Platform',
      description: 'A complete recruitment system where jobseekers can register, upload resumes, search jobs, and apply instantly, while employers can post jobs, manage applicants, and track hiring analytics.',
      tech: ['React', 'Express', 'PostgreSQL', 'AWS S3'],
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80'
    },
    {
      id: 3,
      title: 'ClaudeBase – Web Hosting Platform',
      description: 'A modern web hosting platform offering domain management, hosting plans, automated account setup, client dashboard, and integrated billing system — built for high performance and scalability.',
      tech: ['React', 'Node.js', 'Docker', 'Stripe API'],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80'
    },
    {
      id: 4,
      title: 'School ERP System',
      description: 'A comprehensive school management system with student records, attendance, exams, fee management, staff modules, and dynamic reporting — designed for seamless administration.',
      tech: ['React', 'Node.js', 'MySQL', 'Chart.js'],
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80'
    },
    {
      id: 5,
      title: 'Real Estate Management System',
      description: 'A comprehensive property management platform with listing management, tenant portals, maintenance tracking, payment processing, and analytics dashboard for property owners.',
      tech: ['React', 'Firebase', 'Google Maps API', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80'
    },
    {
      id: 6,
      title: 'Healthcare Appointment System',
      description: 'A digital health platform enabling patients to book appointments, access medical records, receive telehealth consultations, and manage prescriptions with integrated payment solutions.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projects.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, projects.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <section id="works">
      <div className="works-background"></div>
      
      <div className="works-header">
        <span className="works-subtitle">My Recent Work</span>
        <h2 className="works-title">Featured Projects</h2>
        <p className="works-desc">
          Explore my portfolio of full-stack applications, from e-commerce platforms to enterprise solutions. 
          Each project demonstrates expertise in modern web technologies and user-centric design.
        </p>
      </div>

      <div className="slider-container">
        <button className="slider-nav prev" onClick={prevSlide} aria-label="Previous slide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="slider-wrapper">
          <div 
            className="slider-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {projects.map((project) => (
              <div key={project.id} className="project-slide">
                <div 
                  className="slide-background" 
                  style={{ 
                    backgroundImage: `url(${project.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                ></div>
                <div className="slide-overlay"></div>
                
                <div className="slide-content">
                  <div className="slide-number">{String(project.id).padStart(2, '0')}</div>
                  
                  <div className="slide-info">
                    <h3 className="slide-title">{project.title}</h3>
                    <p className="slide-description">{project.description}</p>

                    <div className="slide-tech">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="tech-badge">{tech}</span>
                      ))}
                    </div>

                    <div className="slide-actions">
                      <button className="action-btn primary-btn">
                        <span>View Project</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      <button className="action-btn secondary-btn">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M5 3L1 8L5 13M11 3L15 8L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Code
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="slider-nav next" onClick={nextSlide} aria-label="Next slide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="slider-dots">
          {projects.map((_, index) => (
            <button
              key={index}
              className={`dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;