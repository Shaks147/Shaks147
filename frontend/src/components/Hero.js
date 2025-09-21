import React from 'react';

const Hero = () => {
  const handleDownloadResume = () => {
    // Mock resume download - in production this would link to actual resume
    alert('Resume download feature - would open/download actual resume file');
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section style={{ 
      padding: '120px 0 80px 0',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr',
          gap: '48px',
          textAlign: 'left'
        }}>
          <div>
            <div className="label" style={{ marginBottom: '24px', opacity: 0.7 }}>
              Hello, I'm
            </div>
            
            <h1 className="hero-title" style={{ marginBottom: '24px' }}>
              MD SAYEED<br />AKHTAR
            </h1>
            
            <div className="text-big" style={{ 
              marginBottom: '32px',
              opacity: 0.8,
              maxWidth: '800px'
            }}>
              Frontend Web Developer | Data Visualization Enthusiast
            </div>
            
            <p className="text-body" style={{ 
              marginBottom: '48px',
              maxWidth: '600px',
              color: 'var(--text-secondary)'
            }}>
              I create innovative and responsive user interfaces that bridge the gap between design and data-driven insights using modern web technologies.
            </p>
            
            <div style={{ 
              display: 'flex', 
              gap: '16px',
              flexWrap: 'wrap'
            }}>
              <button className="btn-accent" onClick={handleDownloadResume}>
                Download Resume
              </button>
              <button className="btn-primary" onClick={scrollToContact}>
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;