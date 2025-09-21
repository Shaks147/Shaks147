import React from 'react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'Freelance Web Developer',
      period: '2021 - Present',
      company: 'Self-Directed',
      description: 'Providing web development services, specializing in creating responsive, user-friendly websites and web applications.',
      achievements: [
        'Delivered 10+ web projects',
        'Improved client website performance by 40%',
        'Established long-term partnerships with 5+ clients'
      ],
      technologies: ['React', 'Tailwind CSS', 'JavaScript', 'Responsive Design']
    },
    {
      id: 2,
      role: 'Frontend Focused Learning',
      period: '2021 - Present',
      company: 'Academic & Self-Directed',
      description: 'Focused on building practical user interfaces and single-page applications while pursuing my degree.',
      achievements: [
        'Created College Tech Fest Website (1000+ registrations)',
        'Maintained 7.9/10 GPA',
        'Completed multiple frontend certification programs'
      ],
      technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind']
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="label" style={{ marginBottom: '24px' }}>
          Experience & Journey
        </div>
        
        <h2 className="title-big" style={{ marginBottom: '32px' }}>
          Professional<br />Growth
        </h2>
        
        <p className="text-body" style={{ 
          marginBottom: '64px',
          color: 'var(--text-secondary)',
          maxWidth: '600px'
        }}>
          My journey showcasing growth and application of frontend skills across various projects and learning experiences.
        </p>
        
        <div style={{ 
          display: 'flex',
          flexDirection: 'column',
          gap: '32px'
        }}>
          {experiences.map((exp, index) => (
            <div key={exp.id} className="card" style={{ padding: '32px' }}>
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '32px'
              }}>
                <div>
                  <div style={{ 
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '16px',
                    flexWrap: 'wrap',
                    gap: '8px'
                  }}>
                    <div>
                      <h3 className="text-regular" style={{ marginBottom: '4px' }}>
                        {exp.role}
                      </h3>
                      <div className="label-small" style={{ color: 'var(--accent-primary)' }}>
                        {exp.company}
                      </div>
                    </div>
                    <div className="label-small" style={{ 
                      background: 'var(--color-background)',
                      padding: '4px 8px',
                      border: '1px solid var(--border-light)'
                    }}>
                      {exp.period}
                    </div>
                  </div>
                  
                  <p className="text-body" style={{ 
                    marginBottom: '24px',
                    color: 'var(--text-secondary)'
                  }}>
                    {exp.description}
                  </p>
                </div>
                
                <div>
                  <div className="label-small" style={{ 
                    marginBottom: '16px',
                    color: 'var(--accent-primary)'
                  }}>
                    Key Achievements
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '8px',
                    marginBottom: '24px'
                  }}>
                    {exp.achievements.map((achievement, achIndex) => (
                      <div key={achIndex} style={{ 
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
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="label-small" style={{ 
                    marginBottom: '12px',
                    color: 'var(--accent-primary)'
                  }}>
                    Technologies & Skills
                  </div>
                  
                  <div style={{ 
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px'
                  }}>
                    {exp.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="card" style={{ 
                        padding: '4px 8px',
                        fontSize: '12px',
                        background: 'var(--color-background)',
                        border: '1px solid var(--border-light)'
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;