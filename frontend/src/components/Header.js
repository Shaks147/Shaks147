import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled ? 'rgba(242, 242, 242, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border-light)' : 'none',
        transition: 'all 0.3s ease',
        padding: '16px 0'
      }}
    >
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="header-logo">
            MD SAYEED
          </div>
          
          <nav style={{ display: 'flex', gap: '24px' }}>
            <button className="nav-link" onClick={() => scrollToSection('about')}>
              About
            </button>
            <button className="nav-link" onClick={() => scrollToSection('skills')}>
              Skills
            </button>
            <button className="nav-link" onClick={() => scrollToSection('projects')}>
              Projects
            </button>
            <button className="nav-link" onClick={() => scrollToSection('experience')}>
              Experience
            </button>
            <button className="nav-link" onClick={() => scrollToSection('contact')}>
              Contact
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;