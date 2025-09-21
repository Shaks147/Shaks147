import React from 'react';

const Certifications = () => {
  const certifications = [
    {
      id: 1,
      title: 'React.js Development Fundamentals',
      provider: 'FreeCodeCamp',
      year: '2023',
      type: 'Frontend Development',
      description: 'Comprehensive certification covering React fundamentals, component architecture, state management, and modern frontend development practices.',
      skills: ['React.js', 'Component Design', 'State Management', 'Modern JavaScript'],
      featured: true
    },
    {
      id: 2,
      title: 'Google Data Analytics',
      provider: 'Coursera',
      year: '2022',
      type: 'Data Analysis',
      description: 'Professional certificate focusing on data analysis fundamentals, visualization techniques, and business intelligence insights.',
      skills: ['Data Analysis', 'Data Visualization', 'Power BI', 'Business Intelligence'],
      featured: false
    },
    {
      id: 3,
      title: 'SQL for Data Analysis',
      provider: 'Coursera',
      year: '2022',
      type: 'Database Management',
      description: 'Advanced SQL certification for data analysis, database design, and query optimization for data-driven applications.',
      skills: ['SQL', 'Database Design', 'Data Querying', 'Performance Optimization'],
      featured: false
    }
  ];

  const handleViewCertification = (cert) => {
    alert(`Viewing certification: ${cert.title} from ${cert.provider}`);
  };

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="label" style={{ marginBottom: '24px' }}>
          Certifications & Credentials
        </div>
        
        <h2 className="title-big" style={{ marginBottom: '32px' }}>
          Professional<br />Development
        </h2>
        
        <p className="text-body" style={{ 
          marginBottom: '64px',
          color: 'var(--text-secondary)',
          maxWidth: '600px'
        }}>
          Continuous learning through industry-recognized certifications that enhance my frontend development and data visualization capabilities.
        </p>
        
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '32px'
        }}>
          {certifications.map((cert) => (
            <div 
              key={cert.id} 
              className="card" 
              style={{ 
                padding: '32px',
                position: 'relative',
                cursor: 'pointer'
              }}
              onClick={() => handleViewCertification(cert)}
            >
              {cert.featured && (
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'var(--accent-primary)',
                  color: 'var(--accent-foreground)',
                  padding: '4px 8px',
                  fontSize: '10px',
                  fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  Featured
                </div>
              )}
              
              <div style={{ marginBottom: '16px' }}>
                <div className="label-small" style={{ 
                  color: 'var(--accent-primary)',
                  marginBottom: '8px'
                }}>
                  {cert.type}
                </div>
                
                <h3 className="text-regular" style={{ marginBottom: '8px' }}>
                  {cert.title}
                </h3>
                
                <div style={{ 
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px'
                }}>
                  <span className="label-small">
                    {cert.provider}
                  </span>
                  <span className="label-small" style={{ 
                    background: 'var(--color-background)',
                    padding: '2px 6px',
                    border: '1px solid var(--border-light)'
                  }}>
                    {cert.year}
                  </span>
                </div>
              </div>
              
              <p className="text-body" style={{ 
                marginBottom: '24px',
                color: 'var(--text-secondary)',
                fontSize: '14px',
                lineHeight: '1.4'
              }}>
                {cert.description}
              </p>
              
              <div>
                <div className="label-small" style={{ 
                  marginBottom: '12px',
                  color: 'var(--accent-primary)'
                }}>
                  Skills Covered
                </div>
                
                <div style={{ 
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {cert.skills.map((skill, index) => (
                    <span key={index} style={{
                      background: 'var(--color-background)',
                      border: '1px solid var(--border-light)',
                      padding: '4px 8px',
                      fontSize: '12px',
                      fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div style={{ 
                marginTop: '24px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-light)'
              }}>
                <button 
                  className="btn-ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewCertification(cert);
                  }}
                >
                  View Certificate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;