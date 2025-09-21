import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = {
    email: 'sayeed.akhtar.dev@gmail.com',
    linkedin: 'https://linkedin.com/in/md-sayeed-akhtar',
    location: 'Available Worldwide',
    availability: 'Open to Opportunities'
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock form submission - in production this would use a service like Formspree
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="section">
        <div className="container">
          <div style={{ 
            textAlign: 'center',
            padding: '80px 0'
          }}>
            <div className="text-big" style={{ 
              color: 'var(--accent-primary)',
              marginBottom: '24px'
            }}>
              Message Sent!
            </div>
            <p className="text-body" style={{ 
              color: 'var(--text-secondary)',
              maxWidth: '400px',
              margin: '0 auto'
            }}>
              Thank you for reaching out. I'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="label" style={{ marginBottom: '24px' }}>
          Get In Touch
        </div>
        
        <h2 className="title-big" style={{ marginBottom: '32px' }}>
          Let's Work<br />Together
        </h2>
        
        <p className="text-body" style={{ 
          marginBottom: '64px',
          color: 'var(--text-secondary)',
          maxWidth: '600px'
        }}>
          Ready to bring your ideas to life with modern web technologies. Let's discuss your next project.
        </p>
        
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '64px'
        }}>
          {/* Contact Information */}
          <div>
            <h3 className="text-regular" style={{ 
              marginBottom: '32px',
              color: 'var(--accent-primary)'
            }}>
              Contact Information
            </h3>
            
            <div style={{ 
              display: 'flex',
              flexDirection: 'column',
              gap: '24px'
            }}>
              <div className="card" style={{ padding: '24px' }}>
                <div className="label-small" style={{ 
                  color: 'var(--accent-primary)',
                  marginBottom: '8px'
                }}>
                  Email
                </div>
                <a 
                  href={`mailto:${contactInfo.email}`}
                  className="text-body"
                  style={{ 
                    color: 'var(--text-primary)',
                    textDecoration: 'none'
                  }}
                >
                  {contactInfo.email}
                </a>
              </div>
              
              <div className="card" style={{ padding: '24px' }}>
                <div className="label-small" style={{ 
                  color: 'var(--accent-primary)',
                  marginBottom: '8px'
                }}>
                  LinkedIn
                </div>
                <a 
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body"
                  style={{ 
                    color: 'var(--text-primary)',
                    textDecoration: 'none'
                  }}
                >
                  MD Sayeed Akhtar
                </a>
              </div>
              
              <div className="card" style={{ padding: '24px' }}>
                <div className="label-small" style={{ 
                  color: 'var(--accent-primary)',
                  marginBottom: '8px'
                }}>
                  Location
                </div>
                <span className="text-body">{contactInfo.location}</span>
              </div>
              
              <div className="card" style={{ padding: '24px' }}>
                <div className="label-small" style={{ 
                  color: 'var(--accent-primary)',
                  marginBottom: '8px'
                }}>
                  Availability
                </div>
                <span className="text-body">{contactInfo.availability}</span>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div>
            <h3 className="text-regular" style={{ 
              marginBottom: '32px',
              color: 'var(--accent-primary)'
            }}>
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="card" style={{ padding: '32px' }}>
              <div style={{ 
                display: 'flex',
                flexDirection: 'column',
                gap: '24px'
              }}>
                <div>
                  <label className="label-small" style={{ 
                    display: 'block',
                    marginBottom: '8px',
                    color: 'var(--text-primary)'
                  }}>
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '0',
                      background: 'transparent',
                      fontSize: '14px',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      transition: 'border-color 0.2s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  />
                </div>
                
                <div>
                  <label className="label-small" style={{ 
                    display: 'block',
                    marginBottom: '8px',
                    color: 'var(--text-primary)'
                  }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '0',
                      background: 'transparent',
                      fontSize: '14px',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      transition: 'border-color 0.2s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  />
                </div>
                
                <div>
                  <label className="label-small" style={{ 
                    display: 'block',
                    marginBottom: '8px',
                    color: 'var(--text-primary)'
                  }}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '0',
                      background: 'transparent',
                      fontSize: '14px',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      transition: 'border-color 0.2s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  />
                </div>
                
                <div>
                  <label className="label-small" style={{ 
                    display: 'block',
                    marginBottom: '8px',
                    color: 'var(--text-primary)'
                  }}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '0',
                      background: 'transparent',
                      fontSize: '14px',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      resize: 'vertical',
                      transition: 'border-color 0.2s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  />
                </div>
                
                <button type="submit" className="btn-accent" style={{ width: '100%' }}>
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;