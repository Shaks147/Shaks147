import React from 'react';

const Education = () => {
  const education = {
    degree: 'B.Tech, Computer Science',
    institution: 'University College',
    period: '2021 - 2025',
    gpa: '7.9/10',
    status: 'Expected Graduation: 2025',
    coursework: [
      'Web Development',
      'Data Structures', 
      'Object-Oriented Programming',
      'Database Management Systems',
      'Software Engineering',
      'Computer Networks'
    ],
    highlights: [
      'Maintained consistent academic performance',
      'Active participation in technical projects',
      'Focus on practical application of concepts'
    ]
  };

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="label" style={{ marginBottom: '24px' }}>
          Education
        </div>
        
        <h2 className="title-big" style={{ marginBottom: '32px' }}>
          Academic<br />Foundation
        </h2>
        
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '48px'
        }}>
          <div className="card" style={{ padding: '48px' }}>
            <div style={{ marginBottom: '24px' }}>
              <div className="label-small" style={{ 
                color: 'var(--accent-primary)',
                marginBottom: '8px'
              }}>
                Current Education
              </div>
              
              <h3 className="text-regular" style={{ marginBottom: '8px' }}>
                {education.degree}
              </h3>
              
              <div style={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px',
                flexWrap: 'wrap',
                gap: '8px'
              }}>
                <span className="label-small">
                  {education.institution}
                </span>
                <span className="label-small" style={{ 
                  background: 'var(--color-background)',
                  padding: '4px 8px',
                  border: '1px solid var(--border-light)'
                }}>
                  {education.period}
                </span>
              </div>
            </div>
            
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '16px',
              marginBottom: '32px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div className="text-big" style={{ 
                  color: 'var(--accent-primary)',
                  fontSize: 'clamp(24px, 4vw, 48px)',
                  marginBottom: '4px'
                }}>
                  {education.gpa}
                </div>
                <div className="label-small">GPA</div>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <div className="text-big" style={{ 
                  color: 'var(--accent-primary)',
                  fontSize: 'clamp(24px, 4vw, 48px)',
                  marginBottom: '4px'
                }}>
                  2025
                </div>
                <div className="label-small">Graduation</div>
              </div>
            </div>
            
            <div style={{ marginBottom: '32px' }}>
              <div className="label-small" style={{ 
                color: 'var(--accent-primary)',
                marginBottom: '16px'
              }}>
                Key Coursework
              </div>
              
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '8px'
              }}>
                {education.coursework.map((course, index) => (
                  <div key={index} style={{
                    background: 'var(--color-background)',
                    border: '1px solid var(--border-light)',
                    padding: '8px 12px',
                    fontSize: '12px',
                    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    textAlign: 'center'
                  }}>
                    {course}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <div className="label-small" style={{ 
                color: 'var(--accent-primary)',
                marginBottom: '16px'
              }}>
                Academic Highlights
              </div>
              
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '8px'
              }}>
                {education.highlights.map((highlight, index) => (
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
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;