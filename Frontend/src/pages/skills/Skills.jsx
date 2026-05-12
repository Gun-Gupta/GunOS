import React from 'react';
import './Skills.css';

const Skills = () => {
  const aiMlSkills = [
    { name: 'Machine Learning', level: 85, icon: '🤖', color: '#ff5722', description: 'Scikit-Learn, Pandas, Numpy' },
    { name: 'Deep Learning', level: 80, icon: '🧠', color: '#673ab7', description: 'Neural Networks, NLP' },
    { name: 'Generative AI', level: 90, icon: '✨', color: '#e91e63', description: 'LLMs, OpenAI APIs' },
    { name: 'LangChain', level: 85, icon: '🦜', color: '#4caf50', description: 'Agentic AI workflows' }
  ];

  const fullStackSkills = [
    { name: 'React.js & Next.js', level: 88, icon: '⚛️', color: '#61dafb', description: 'Frontend Development' },
    { name: 'Express.js & Node.js', level: 85, icon: '🚂', color: '#cccccc', description: 'Backend APIs, JWT' },
    { name: 'Tailwind CSS', level: 90, icon: '🌊', color: '#38bdf8', description: 'Responsive Design' },
    { name: 'Socket.io', level: 80, icon: '🔌', color: '#010101', description: 'Real-time communication' }
  ];

  const languagesDbSkills = [
    { name: 'Python', level: 90, icon: '🐍', color: '#ffd43b', description: 'AI & Backend Scripting' },
    { name: 'JavaScript', level: 88, icon: '⚡', color: '#f7df1e', description: 'Web Development' },
    { name: 'Java', level: 75, icon: '☕', color: '#f89820', description: 'Object Oriented Programming' },
    { name: 'MySQL & SQL', level: 85, icon: '🗃️', color: '#4479a1', description: 'Relational Databases' }
  ];

  const digitalTools = [
    { name: 'Git & GitHub', icon: '🐙', color: '#ffffff', description: 'Version Control' },
    { name: 'VS Code', icon: '📝', color: '#007acc', description: 'Primary IDE' },
    { name: 'Jupyter Notebook', icon: '📓', color: '#f37626', description: 'Data Analysis' }
  ];

  const skillCategories = [
    { name: 'AI / MACHINE LEARNING', skills: aiMlSkills, icon: '🤖', desc: 'Intelligent Systems & GenAI' },
    { name: 'FULL STACK DEV', skills: fullStackSkills, icon: '🌐', desc: 'End-to-End Web Apps' },
    { name: 'LANGUAGES & DB', skills: languagesDbSkills, icon: '🔤', desc: 'Core Technologies' }
  ];

  return (
    <div className="skills-page">
      {/* Cyberpunk Background */}
      <div className="skills-background">
        <div className="grid-overlay"></div>
        <div className="scan-lines"></div>
        <div className="floating-circles">
          <div className="circle c1"></div>
          <div className="circle c2"></div>
          <div className="circle c3"></div>
        </div>
      </div>

      <div className="skills-wrapper">
        <div className="skills-container">
          
          {/* Header */}
          <div className="skills-header">
            <div className="glitch-title">
              <h1 className="glitch" data-text="> SKILL_MATRIX.EXE">&gt; SKILL_MATRIX.EXE</h1>
            </div>
            <div className="header-decoration">
              <span className="line"></span>
              <span className="arrow">▶</span>
              <span className="line"></span>
            </div>
          </div>

          {/* Navigation Path */}
          <div className="nav-path">
            <span className="path-arrow">➤</span>
            <span className="path-text">~/gun-portfolio/</span>
            <span className="path-current">skills</span>
          </div>

          {/* Skills Intro */}
          <div className="skills-intro">
            <p className="intro-text">
              <span className="intro-prompt">$</span>
              <span className="intro-command"> gun --skills --verbose</span>
            </p>
            <p className="intro-description">
              Here's my technical arsenal and human superpowers. 
              I believe in continuous learning and leveling up every day.
            </p>
          </div>

          {/* Skills Content */}
          <div className="skills-content">
            
            {/* Skill Categories */}
            {skillCategories.map((category, catIndex) => (
              <div key={catIndex} className="skill-category">
                <div className="category-header">
                  <span className="category-icon">{category.icon}</span>
                  <div className="category-title-wrapper">
                    <h2 className="category-title">{category.name}</h2>
                    <span className="category-desc">{category.desc}</span>
                  </div>
                  <div className="category-glow"></div>
                </div>

                <div className="skills-grid">
                  {category.skills.map((skill, index) => (
                    <div key={index} className="skill-card" style={{ '--glow-color': skill.color }}>
                      <div className="skill-card-inner">
                        <div className="skill-icon-wrapper" style={{ backgroundColor: `${skill.color}20` }}>
                          <span className="skill-icon">{skill.icon}</span>
                        </div>
                        <div className="skill-info">
                          <div className="skill-name-wrapper">
                            <span className="skill-name">{skill.name}</span>
                            <span className="skill-percent">{skill.level}%</span>
                          </div>
                          <div className="skill-bar-container">
                            <div className="skill-bar">
                              <div 
                                className="skill-progress" 
                                style={{ 
                                  width: `${skill.level}%`,
                                  background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd, #00ffff)`
                                }}
                              >
                                <div className="progress-glow"></div>
                              </div>
                            </div>
                          </div>
                          <p className="skill-description">{skill.description}</p>
                        </div>
                      </div>
                      <div className="card-glow"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Digital Tools Section */}
            <div className="tools-section">
              <div className="category-header">
                <span className="category-icon">🔧</span>
                <div className="category-title-wrapper">
                  <h2 className="category-title">DIGITAL TOOLS</h2>
                  <span className="category-desc">My daily drivers & essentials</span>
                </div>
                <div className="category-glow"></div>
              </div>

              <div className="tools-grid">
                {digitalTools.map((tool, index) => (
                  <div key={index} className="tool-card" style={{ '--tool-color': tool.color }}>
                    <span className="tool-icon">{tool.icon}</span>
                    <span className="tool-name">{tool.name}</span>
                    <span className="tool-desc">{tool.description}</span>
                    <div className="tool-glow"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Section */}
            <div className="stats-section">
              <div className="stat-card">
                <span className="stat-value">5+</span>
                <span className="stat-label">Projects Shipped</span>
                <span className="stat-desc">From idea to production</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">10+</span>
                <span className="stat-label">Technologies</span>
                <span className="stat-desc">And always learning more</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">∞</span>
                <span className="stat-label">Lines of Code</span>
                <span className="stat-desc">Lost count long ago</span>
              </div>
            </div>

            {/* Learning Path */}
            <div className="learning-section">
              <div className="learning-header">
                <span className="learning-icon">📚</span>
                <h3>CURRENTLY_LEARNING.EXE</h3>
              </div>
              <div className="learning-items">
                <span className="learning-item">Docker</span>
                <span className="learning-item">AI/ML</span>
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="skills-footer">
            <div className="footer-left">
              <span className="footer-prompt">$</span>
              <span className="footer-command">./skills --matrix --verbose</span>
            </div>
            <div className="footer-right">
              <span className="cypher-text">SKILL_LEVEL_OVER_9000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;