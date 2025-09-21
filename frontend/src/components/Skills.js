import React, { useState, useEffect, useRef } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef();

  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'TypeScript', level: 80 }
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git/GitHub', level: 85 },
        { name: 'VS Code', level: 90 },
        { name: 'Figma', level: 70 },
        { name: 'RESTful APIs', level: 85 }
      ]
    },
    {
      title: 'Data Visualization',
      skills: [
        { name: 'Power BI', level: 80 },
        { name: 'Data Analysis', level: 85 }
      ]
    }
  ];

  const additionalCompetencies = [
    'Responsive Design',
    'Performance Optimization', 
    'Testing & Debugging',
    'Problem Solving',
    'Team Collaboration',
    'Project Management'
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section" ref={sectionRef}>
      <div className="container">
        <div className="label" style={{ marginBottom: '24px' }}>
          Technical Skills
        </div>
        
        <h2 className="title-big" style={{ marginBottom: '32px' }}>
          Expertise &<br />Proficiency
        </h2>
        
        <p className="text-body" style={{ 
          marginBottom: '64px',
          color: 'var(--text-secondary)',
          maxWidth: '600px'
        }}>
          A comprehensive overview of my frontend expertise and proficiency levels across various technologies and tools.
        </p>
        
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '48px',
          marginBottom: '80px'
        }}>
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="card">
              <h3 className="text-regular" style={{ 
                marginBottom: '24px',
                color: 'var(--accent-primary)'
              }}>
                {category.title}
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      marginBottom: '8px'
                    }}>
                      <span className="label-small">{skill.name}</span>
                      <span className="label-small">{skill.level}%</span>
                    </div>
                    
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${categoryIndex * 0.1 + skillIndex * 0.1}s`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div>
          <h3 className="text-regular" style={{ 
            marginBottom: '32px',
            color: 'var(--accent-primary)'
          }}>
            Additional Competencies
          </h3>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '16px'
          }}>
            {additionalCompetencies.map((competency, index) => (
              <div key={index} className="card" style={{ 
                padding: '16px 24px',
                textAlign: 'center',
                cursor: 'pointer'
              }}>
                <span className="label-small">{competency}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;