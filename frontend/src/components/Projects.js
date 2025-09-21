import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'College Tech Fest Website',
      description: 'A comprehensive, responsive website for a college technical festival featuring event management, registration, and an interactive UI built to handle large-scale participation.',
      features: [
        'Event registration & management',
        'Interactive event calendar', 
        'Responsive design for all devices',
        'Payment integration system'
      ],
      technologies: ['React', 'Tailwind CSS', 'JavaScript', 'RESTful APIs'],
      demoUrl: '#',
      codeUrl: 'https://github.com/sayeed-akhtar',
      isPremier: true,
      imageUrl: 'https://images.unsplash.com/photo-1604872412583-53667c1a6fcf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxjb2xsZWdlJTIwd2Vic2l0ZXxlbnwwfHx8fDE3NTg0MzUwNzZ8MA&ixlib=rb-4.1.0&q=85'
    },
    {
      id: 2,
      title: 'Data Analytics Dashboard',
      description: 'An interactive data visualization dashboard providing comprehensive insights for business decision-making.',
      features: [
        'Interactive charts and graphs',
        'Real-time data visualization',
        'Automated reporting system',
        'Business Intelligence Insights'
      ],
      technologies: ['Power BI', 'Excel', 'Data Analysis'],
      demoUrl: '#',
      codeUrl: null,
      isPremier: false,
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxkYXRhJTIwZGFzaGJvYXJkfGVufDB8fHx8MTc1ODQzNTA4MXww&ixlib=rb-4.1.0&q=85'
    }
  ];

  const handleProjectAction = (action, project) => {
    if (action === 'demo') {
      alert(`Opening live demo for: ${project.title}`);
    } else if (action === 'code') {
      if (project.codeUrl) {
        window.open(project.codeUrl, '_blank');
      } else {
        alert('Source code not available for this project');
      }
    } else if (action === 'view') {
      alert(`Viewing project details for: ${project.title}`);
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="label" style={{ marginBottom: '24px' }}>
          Featured Projects
        </div>
        
        <h2 className="title-big" style={{ marginBottom: '32px' }}>
          Selected<br />Work
        </h2>
        
        <p className="text-body" style={{ 
          marginBottom: '64px',
          color: 'var(--text-secondary)',
          maxWidth: '600px'
        }}>
          A showcase of my work demonstrating frontend skills and problem-solving abilities across different domains.
        </p>
        
        <div style={{ 
          display: 'flex',
          flexDirection: 'column',
          gap: '48px',
          marginBottom: '64px'
        }}>
          {projects.map((project) => (
            <div key={project.id} className="card" style={{ 
              padding: '0',
              overflow: 'hidden'
            }}>
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                alignItems: 'stretch'
              }}>
                {/* Project Image Section */}
                <div style={{ 
                  position: 'relative',
                  minHeight: '300px',
                  overflow: 'hidden'
                }}>
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.8) 0%, rgba(59, 130, 246, 0.6) 100%)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.opacity = '1';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.opacity = '0';
                  }}>
                    <div style={{
                      color: 'white',
                      fontSize: '18px',
                      fontWeight: '600',
                      textAlign: 'center'
                    }}>
                      View Project Details
                    </div>
                  </div>
                  
                  {project.isPremier && (
                    <div style={{
                      position: 'absolute',
                      top: '16px',
                      left: '16px',
                      background: 'var(--accent-primary)',
                      color: 'white',
                      padding: '6px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Premier Project
                    </div>
                  )}
                </div>
                
                {/* Project Content Section */}
                <div style={{ padding: '48px' }}>
                  <h3 className="text-regular" style={{ marginBottom: '16px' }}>
                    {project.title}
                  </h3>
                  
                  <p className="text-body" style={{ 
                    marginBottom: '24px',
                    color: 'var(--text-secondary)'
                  }}>
                    {project.description}
                  </p>
                  
                  <div style={{ marginBottom: '24px' }}>
                    <div className="label-small" style={{ 
                      marginBottom: '12px',
                      color: 'var(--accent-primary)'
                    }}>
                      Key Features
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {project.features.map((feature, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '8px'
                        }}>
                          <span style={{ 
                            color: 'var(--accent-primary)',
                            fontSize: '12px'
                          }}>
                            ✓
                          </span>
                          <span className="text-body" style={{ fontSize: '14px' }}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="label-small" style={{ 
                    marginBottom: '12px',
                    color: 'var(--accent-primary)'
                  }}>
                    Technologies Used
                  </div>
                  
                  <div style={{ 
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '32px'
                  }}>
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="card" style={{ 
                        padding: '6px 12px',
                        fontSize: '12px',
                        background: 'var(--accent-light)',
                        border: '1px solid var(--accent-primary)',
                        color: 'var(--accent-primary)',
                        borderRadius: '20px'
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div style={{ 
                    display: 'flex',
                    gap: '16px',
                    flexWrap: 'wrap'
                  }}>
                    <button 
                      className="btn-accent"
                      onClick={() => handleProjectAction('demo', project)}
                    >
                      Live Demo
                    </button>
                    {project.codeUrl && (
                      <button 
                        className="btn-primary"
                        onClick={() => handleProjectAction('code', project)}
                      >
                        View Code
                      </button>
                    )}
                    {!project.codeUrl && (
                      <button 
                        className="btn-primary"
                        onClick={() => handleProjectAction('view', project)}
                      >
                        View Project
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <button 
            className="btn-primary"
            onClick={() => window.open('https://github.com/sayeed-akhtar', '_blank')}
          >
            View All Projects on GitHub
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;