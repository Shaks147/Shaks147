import React from 'react';

const About = () => {
  const stats = [
    { number: '2+', label: 'Years Experience' },
    { number: '10+', label: 'Projects Completed' },
    { number: '5+', label: 'Client Partnerships' }
  ];

  const competencies = [
    'Frontend Development',
    'Data Visualization', 
    'Problem Solving'
  ];

  const descriptions = [
    'Building dynamic, responsive, and accessible web applications with modern frameworks.',
    'Creating clear and impactful dashboards and charts to communicate data insights effectively.',
    'Crafting innovative and efficient solutions for complex UI/UX challenges.'
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="label" style={{ marginBottom: '24px' }}>
          About Me
        </div>
        
        <h2 className="title-big" style={{ marginBottom: '48px' }}>
          Frontend Developer &<br />Data Visualization Enthusiast
        </h2>
        
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '48px',
          marginBottom: '80px'
        }}>
          <div>
            <p className="text-body" style={{ 
              marginBottom: '32px',
              color: 'var(--text-secondary)'
            }}>
              A passionate developer with expertise in building user-friendly web experiences and transforming data into visual stories using modern web technologies and frameworks.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {competencies.map((competency, index) => (
                <div key={index}>
                  <div className="label-small" style={{ 
                    marginBottom: '8px',
                    color: 'var(--accent-primary)'
                  }}>
                    {competency}
                  </div>
                  <p className="text-body" style={{ 
                    fontSize: '14px',
                    color: 'var(--text-secondary)'
                  }}>
                    {descriptions[index]}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '32px'
          }}>
            {stats.map((stat, index) => (
              <div key={index} className="card" style={{ textAlign: 'center' }}>
                <div className="text-big" style={{ 
                  color: 'var(--accent-primary)',
                  marginBottom: '8px'
                }}>
                  {stat.number}
                </div>
                <div className="label-small">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;