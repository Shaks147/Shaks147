import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { name: 'LinkedIn', href: 'https://linkedin.com/in/md-sayeed-akhtar' },
    { name: 'GitHub', href: 'https://github.com/sayeed-akhtar' },
    { name: 'Email', href: 'mailto:sayeed.akhtar.dev@gmail.com' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ 
      background: 'var(--bg-white)',
      borderTop: '1px solid var(--border-light)',
      padding: '64px 0 24px 0',
      marginTop: '80px'
    }}>
      <div className="container">
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '48px',
          marginBottom: '48px'
        }}>
          {/* Brand Section */}
          <div>
            <div className="header-logo" style={{ marginBottom: '16px' }}>
              MD SAYEED
            </div>
            <p className="text-body" style={{ 
              marginBottom: '24px',
              color: 'var(--text-secondary)',
              maxWidth: '300px'
            }}>
              Frontend Developer & Data Visualization Enthusiast creating innovative web solutions with modern technologies.
            </p>
            <div className="label-small">
              sayeed.akhtar.dev@gmail.com
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="label" style={{ 
              marginBottom: '24px',
              color: 'var(--accent-primary)'
            }}>
              Quick Links
            </h4>
            <div style={{ 
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className="nav-link"
                  style={{ 
                    justifyContent: 'flex-start',
                    padding: '4px 0'
                  }}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
          
          {/* Social Links */}
          <div>
            <h4 className="label" style={{ 
              marginBottom: '24px',
              color: 'var(--accent-primary)'
            }}>
              Connect
            </h4>
            <div style={{ 
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : '_self'}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="nav-link"
                  style={{ 
                    justifyContent: 'flex-start',
                    padding: '4px 0'
                  }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          
          {/* Availability Status */}
          <div>
            <h4 className="label" style={{ 
              marginBottom: '24px',
              color: 'var(--accent-primary)'
            }}>
              Status
            </h4>
            <div className="card" style={{ 
              padding: '16px',
              background: 'var(--color-background)',
              border: '1px solid var(--accent-primary)'
            }}>
              <div style={{ 
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--accent-primary)',
                  animation: 'pulse 2s infinite'
                }}></div>
                <span className="label-small" style={{ color: 'var(--accent-primary)' }}>
                  Available for Work
                </span>
              </div>
              <p className="text-body" style={{ 
                fontSize: '12px',
                color: 'var(--text-secondary)',
                margin: 0
              }}>
                Open to freelance projects and full-time opportunities
              </p>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div style={{ 
          borderTop: '1px solid var(--border-light)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div className="label-small" style={{ color: 'var(--text-secondary)' }}>
            © {currentYear} MD Sayeed Akhtar. Made with ❤️ by Sayeed
          </div>
          
          <button 
            onClick={scrollToTop}
            className="btn-ghost"
            style={{ 
              fontSize: '10px',
              padding: '8px 12px'
            }}
          >
            Back to Top ↑
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;