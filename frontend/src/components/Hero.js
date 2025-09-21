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
          gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
          gap: '64px',
          alignItems: 'center'
        }}>
          <div>
            <div className="label" style={{ 
              marginBottom: '24px', 
              color: 'var(--accent-primary)'
            }}>
              Hello, I'm
            </div>
            
            <h1 className="hero-title" style={{ marginBottom: '24px' }}>
              MD SAYEED<br />
              <span className="text-gradient">AKHTAR</span>
            </h1>
            
            <div className="text-big" style={{ 
              marginBottom: '32px',
              color: 'var(--text-secondary)',
              maxWidth: '700px'
            }}>
              Frontend Web Developer | Data Visualization Enthusiast
            </div>
            
            <p className="text-body" style={{ 
              marginBottom: '48px',
              maxWidth: '600px',
              color: 'var(--text-secondary)',
              lineHeight: '1.7'
            }}>
              I create innovative and responsive user interfaces that bridge the gap between design and data-driven insights using modern web technologies and frameworks.
            </p>
            
            <div style={{ 
              display: 'flex', 
              gap: '20px',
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
          
          {/* Profile Image Section */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div className="profile-image-container">
              <div className="profile-gradient-border"></div>
              <div className="profile-image">
                SA
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 968px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;