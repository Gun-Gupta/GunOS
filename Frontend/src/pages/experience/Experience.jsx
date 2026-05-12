import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: "Web Developer Intern",
      company: "Quest Global Technologies Pvt. Ltd.",
      period: "Apr 2026 - Present",
      duration: "Present",
      location: "India",
      type: "Internship",
      description: [
        "Working on full stack web applications using React.js and backend technologies.",
        "Contributing to API integration, UI optimization, and deployment workflows."
      ],
      technologies: ["React.js", "Backend", "APIs", "UI Optimization", "Deployment"],
      color: "#61dafb"
    },
    {
      title: "Software Developer Intern",
      company: "Webcoir IT Solutions Pvt. Ltd.",
      period: "Apr 2025 - May 2025",
      duration: "2 months",
      location: "India",
      type: "Internship",
      description: [
        "Developed responsive UI using React.js and Tailwind CSS.",
        "Worked on frontend architecture and API integration."
      ],
      technologies: ["React.js", "Tailwind CSS", "Frontend Architecture", "API Integration"],
      color: "#ff00ff"
    },
    {
      title: "B.Tech Computer Science",
      company: "ITM Gwalior",
      period: "2023 - 2027",
      duration: "Expected 2027",
      location: "Gwalior, India",
      type: "Education",
      description: [
        "Bachelor of Technology (B.Tech) – Computer Science & Engineering",
      ],
      technologies: ["Data Structures", "Algorithms", "Web Development", "DBMS"],
      color: "#00ffff"
    }
  ];

  const journey = [
    {
      year: "2023",
      title: "Started BTech",
      description: "Began my computer science journey at ITM Gwalior"
    },
    {
      year: "2025",
      title: "Software Developer Intern",
      description: "Joined Webcoir IT Solutions Pvt. Ltd."
    },
    {
      year: "2026",
      title: "Web Developer Intern",
      description: "Joined Quest Global Technologies Pvt. Ltd."
    }
  ];

  const techStack = [
    { name: "React.js", level: 88, icon: "⚛️", color: "#61dafb" },
    { name: "Python", level: 90, icon: "🐍", color: "#ffd43b" },
    { name: "AI/ML", level: 85, icon: "🤖", color: "#ff5722" },
    { name: "Node.js", level: 85, icon: "🟢", color: "#8cc84b" },
    { name: "Tailwind CSS", level: 90, icon: "🌊", color: "#38bdf8" },
    { name: "SQL", level: 85, icon: "🗃️", color: "#4479a1" }
  ];

  return (
    <div className="experience-page">
      {/* Cyberpunk Background */}
      <div className="experience-background">
        <div className="grid-overlay"></div>
        <div className="scan-lines"></div>
        <div className="floating-circles">
          <div className="circle c1"></div>
          <div className="circle c2"></div>
          <div className="circle c3"></div>
        </div>
      </div>

      <div className="experience-wrapper">
        <div className="experience-container">
          
          {/* Header */}
          <div className="experience-header">
            <div className="glitch-title">
              <h1 className="glitch" data-text="> CAREER_JOURNEY.EXE">&gt; CAREER_JOURNEY.EXE</h1>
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
            <span className="path-current">experience</span>
          </div>

          {/* Journey Timeline */}
          <div className="journey-timeline">
            <h2 className="section-title">
              <span className="title-icon">📅</span>
              JOURNEY_TIMELINE
            </h2>
            <div className="timeline-grid">
              {journey.map((item, index) => (
                <div key={index} className="timeline-card">
                  <span className="timeline-year">{item.year}</span>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-desc">{item.description}</p>
                  <div className="timeline-glow"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Cards */}
          <div className="experience-cards">
            {experiences.map((exp, index) => (
              <div key={index} className="experience-card" style={{ '--card-color': exp.color }}>
                <div className="card-header">
                  <div className="header-left">
                    <h3 className="card-title">{exp.title}</h3>
                    <span className="card-company">{exp.company}</span>
                  </div>
                  <span className="card-type">{exp.type}</span>
                </div>

                <div className="card-details">
                  <div className="detail-item">
                    <span className="detail-icon">📅</span>
                    <span className="detail-text">{exp.period}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">⏱️</span>
                    <span className="detail-text">{exp.duration}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <span className="detail-text">{exp.location}</span>
                  </div>
                </div>

                <div className="card-description">
                  {exp.description.map((item, i) => (
                    <div key={i} className="desc-item">
                      <span className="desc-bullet">▶</span>
                      <span className="desc-text">{item}</span>
                    </div>
                  ))}
                </div>

                {exp.achievements && (
                  <>
                    <h4 className="sub-title">🏆 KEY_ACHIEVEMENTS</h4>
                    <div className="achievements-list">
                      {exp.achievements.map((item, i) => (
                        <div key={i} className="achievement-item">
                          <span className="achievement-bullet">⚡</span>
                          <span className="achievement-text">{item}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <div className="tech-stack">
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="card-glow"></div>
              </div>
            ))}
          </div>

          {/* Origin Story */}
          <div className="origin-story">
            <h2 className="section-title">
              <span className="title-icon">📖</span>
              WHERE_IT_ALL_BEGAN
            </h2>
            <div className="story-card">
              <p className="story-text">
                <span className="quote-mark">"</span>
                Where it all began! Learned the fundamentals of computer science, 
                discovered my passion for coding, and realized that theoretical knowledge + 
                practical application = magic. Built my first 'Hello World' and never looked back.
                <span className="quote-mark">"</span>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="experience-footer">
            <div className="footer-left">
              <span className="footer-prompt">$</span>
              <span className="footer-command">./experience --timeline --verbose</span>
            </div>
            <div className="footer-right">
              <span className="cypher-text">CAREER_LEVEL_UP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;