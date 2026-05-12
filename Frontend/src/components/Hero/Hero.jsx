import React from 'react';
import './Hero.css';

const Hero = () => {
  const statusBadges = [
    { text: 'SYSTEM_ONLINE', color: '#00ffff', dot: '●' },
    { text: 'BUILDING_MODE', color: '#ff00ff', dot: '⚡' },
    { text: 'VIBE_MAXIMUM', color: '#ffff00', dot: '🌈' }
  ];

  return (
    <div className="home">
      {/* Animated background */}
      <div className="home-background">
        <div className="gradient-orb orb1"></div>
        <div className="gradient-orb orb2"></div>
        <div className="gradient-orb orb3"></div>
        <div className="grid-overlay"></div>
      </div>

      {/* Main content - centered */}
      <div className="home-content-wrapper">
        <div className="home-content">
          {/* Name Section */}
          <div className="name-section">
            <div className="name-container">
              <h1 className="first-name">
                <span className="glitch-text" data-text="GUN">GUN</span>
              </h1>
              <h1 className="last-name">
                <span className="glitch-text" data-text="Gupta">GUPTA</span>
              </h1>
            </div>
            
            <div className="title-wrapper">
              <span className="title-bracket">&lt;</span>
              <h2 className="title">AI Engineer & Full Stack Developer</h2>
              <span className="title-bracket">/&gt;</span>
            </div>

            {/* Animated underline */}
            <div className="cyber-underline">
              <div className="underline-line"></div>
              <div className="underline-glow"></div>
            </div>
          </div>

          {/* Status Badges */}
          <div className="badges-container">
            {statusBadges.map((badge, index) => (
              <div key={index} className="badge-wrapper">
                <div className="badge" style={{ '--badge-color': badge.color }}>
                  <span className="badge-dot" style={{ backgroundColor: badge.color }}></span>
                  <span className="badge-text" style={{ color: badge.color }}>
                    {badge.text}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* About Section */}
          <div className="about-container">
            <div className="about-header">
              <span className="comment-slash">//</span>
              <span className="about-title">About me</span>
            </div>
            
            <div className="quote-box">
              <span className="quote-icon left">"</span>
              <p className="about-text">
                Welcome to the digital realm of Gun! I'm a problem-solving wizard 
                who transforms ideas into scalable products. When I'm not busy building 
                the next big thing, I'm probably architecting solutions that make 
                impossible things possible.
              </p>
              <span className="quote-icon right">"</span>
            </div>

            {/* Typing animation */}
            <div className="typing-container">
              <span className="typing-text">_</span>
            </div>
          </div>

          {/* Terminal Commands */}
          <div className="terminal-widget">
            <div className="terminal-header">
              <span className="terminal-dot red"></span>
              <span className="terminal-dot yellow"></span>
              <span className="terminal-dot green"></span>
              <span className="terminal-title">terminal@gun:~$</span>
            </div>
            <div className="terminal-body">
              <div className="command-line">
                <span className="prompt">$</span>
                <span className="command">whoami</span>
              </div>
              <div className="command-output">gun_dev (AI Engineer & Full Stack Developer)</div>
              <div className="command-line">
                <span className="prompt">$</span>
                <span className="command">pwd</span>
              </div>
              <div className="command-output">/home/cyber_portfolio</div>
              <div className="command-line">
                <span className="prompt">$</span>
                <span className="command cursor">_</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="corner-decoration top-left"></div>
      <div className="corner-decoration top-right"></div>
      <div className="corner-decoration bottom-left"></div>
      <div className="corner-decoration bottom-right"></div>
    </div>
  );
};

export default Hero;