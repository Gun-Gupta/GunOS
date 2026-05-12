import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      name: "SnapTube - AI YouTube Video Summarizer",
      description: "Generative AI application for summarizing YouTube videos using OpenAI APIs with transcript extraction and prompt engineering.",
      tech: ["Streamlit", "Grok API", "Python", "OpenAI APIs"],
      features: [
        "Transcript extraction from YouTube",
        "Prompt engineering for accurate summaries",
        "Scalable REST APIs",
        "Responsive frontend UI"
      ],
      year: "2026",
      status: "Completed",
      icon: "📺",
      color: "#ff0000",
      github: "https://github.com/Gun-Gupta/SnapTube-AI",
      live: "https://gun-gupta-snaptube-ai-ui-0vnppt.streamlit.app/"
    },
    {
      name: "AttendAI - AI Smart Attendance System",
      description: "AI-based smart attendance management system using facial and audio recognition for real-time tracking.",
      tech: ["Streamlit", "Face Recognition", "Audio Recognition", "Python"],
      features: [
        "Facial and audio recognition for verification",
        "Real-time attendance tracking",
        "Responsive admin dashboard and analytics",
        "Scalable backend architecture"
      ],
      year: "2026",
      status: "In Development",
      icon: "👤",
      color: "#00ff00",
      github: "https://github.com/Gun-Gupta/AttendAI",
      live:"https://attendai-4pmy5cckhdpmv8nuhwfd5u.streamlit.app/"
    },
    {
      name: "Full Stack Blog Application",
      description: "A complete blogging platform with user authentication, post creation, and comments system.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      features: [
        "User registration & login with JWT",
        "Create, edit, delete blog posts",
        "Comment system on posts",
        "Responsive design"
      ],
      year: "2025",
      status: "Completed",
      icon: "📝",
      color: "#00ffff",
      github: "https://github.com/Gun-Gupta/BlogApp",
      live:"https://blog-app-omega-seven-25.vercel.app/"
    },
    {
      name: "Credit Wise Loan System",
      description: "A credit evaluation and loan management system for small businesses",
      tech: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
      features: [
        "User credit score calculation",
        "Loan application & approval workflow",
        "EMI calculation & payment tracking",
        "Admin dashboard for loan management",
        "Interest rate calculator"
      ],
      year: "2026",
      status: "Completed",
      icon: "💰",
      color: "#ffff00",
      github: "https://github.com/Gun-Gupta/Credit-Wise"
    }
  ];

  const projectStats = {
    total: 9,
    completed: 7,
    ongoing: 2,
    linesOfCode: "75k+"
  };

  return (
    <div className="projects-page">
      {/* Cyberpunk Background */}
      <div className="projects-background">
        <div className="grid-overlay"></div>
        <div className="scan-lines"></div>
        <div className="floating-circles">
          <div className="circle c1"></div>
          <div className="circle c2"></div>
          <div className="circle c3"></div>
        </div>
      </div>

      <div className="projects-wrapper">
        <div className="projects-container">
          
          {/* Header */}
          <div className="projects-header">
            <div className="glitch-title">
              <h1 className="glitch" data-text="> PROJECT_SHOWCASE.EXE">&gt; PROJECT_SHOWCASE.EXE</h1>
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
            <span className="path-current">projects</span>
          </div>

          {/* Project Stats */}
          <div className="project-stats">
            <div className="stat-card">
              <span className="stat-value">{projectStats.total}</span>
              <span className="stat-label">Total Projects</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{projectStats.completed}</span>
              <span className="stat-label">Completed</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{projectStats.ongoing}</span>
              <span className="stat-label">In Progress</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{projectStats.linesOfCode}</span>
              <span className="stat-label">Lines of Code</span>
            </div>
          </div>

          {/* Featured Projects */}
          <div className="featured-section">
            <h2 className="section-title">
              <span className="title-icon">⚡</span>
              FEATURED_PROJECTS
            </h2>
            <p className="section-subtitle">// Click on any project to view details</p>
          </div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card" style={{ '--project-color': project.color }}>
                <div className="card-header">
                  <span className="project-icon">{project.icon}</span>
                  <span className="project-year">{project.year}</span>
                  
                  <div className="card-status-group" style={{ marginLeft: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className="project-status" style={{ 
                      backgroundColor: `${project.color}20`,
                      borderColor: project.color,
                      color: project.color,
                      margin: 0
                    }}>
                      {project.status}
                    </span>
                    
                    {(project.live || project.github) && (
                      <a 
                        href={project.live || project.github} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="project-link-circle" 
                        title="View Project"
                        style={{ 
                          backgroundColor: `${project.color}20`,
                          borderColor: project.color,
                          color: project.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '28px',
                          height: '28px',
                          border: '1px solid',
                          borderRadius: '50%',
                          textDecoration: 'none',
                          fontSize: '14px',
                          transition: 'all 0.3s'
                        }}
                      >
                        ↗
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="project-name">{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <h4 className="features-title">🔧 KEY_FEATURES</h4>
                  <ul className="features-list">
                    {project.features.map((feature, i) => (
                      <li key={i} className="feature-item">
                        <span className="feature-bullet">▶</span>
                        <span className="feature-text">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-badge" style={{ borderColor: project.color }}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links" style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="github-btn" style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem',
                      background: 'transparent', border: `1px solid ${project.color}`, color: project.color,
                      borderRadius: '4px', textDecoration: 'none', cursor: 'pointer', transition: 'all 0.3s ease', fontSize: '0.9rem'
                    }}>
                      <span className="github-icon">🐙</span> GitHub Repo
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="live-btn" style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem',
                      background: `${project.color}20`, border: `1px solid ${project.color}`, color: project.color,
                      borderRadius: '4px', textDecoration: 'none', cursor: 'pointer', transition: 'all 0.3s ease', fontSize: '0.9rem'
                    }}>
                      <span className="live-icon">🌐</span> Live Demo
                    </a>
                  )}
                </div>

                <div className="card-glow"></div>
              </div>
            ))}
          </div>

          {/* More Projects Section */}
          <div className="more-projects">
            <h2 className="section-title">
              <span className="title-icon">📁</span>
              MORE_PROJECTS
            </h2>
            
            <div className="more-grid">
              <div className="more-card">
                <span className="more-icon">❓</span>
                <h4>Quiz App</h4>
                <p>React • Tailwind CSS</p>
              </div>
              <div className="more-card">
                <span className="more-icon">📋</span>
                <h4>Todo List</h4>
                <p>React • LocalStorage</p>
              </div>
              <div className="more-card">
                <span className="more-icon">💬</span>
                <h4>Realtime Chat</h4>
                <p>Node.js • Socket.io • Express</p>
              </div>
              <div className="more-card">
                <span className="more-icon">📱</span>
                <h4>Weather App</h4>
                <p>JavaScript • API • CSS</p>
              </div>
            </div>
          </div>

          {/* Project Philosophy */}
          <div className="philosophy-section">
            <div className="philosophy-card">
              <p className="philosophy-text">
                <span className="quote-mark">"</span>
                Every project is a learning opportunity. I believe in building things 
                that solve real problems, even if they're simple. The journey from idea 
                to deployment teaches you more than any tutorial ever could.
                <span className="quote-mark">"</span>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="projects-footer">
            <div className="footer-left">
              <span className="footer-prompt">$</span>
              <span className="footer-command">./projects --showcase --all</span>
            </div>
            <div className="footer-right">
              <span className="cypher-text">MORE_PROJECTS_LOADING...</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;