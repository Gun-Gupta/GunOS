import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

// 🔑 APNI KEYS YAHAN DAALO
const EMAILJS_SERVICE_ID  = 'service_fl508dw';   
const EMAILJS_TEMPLATE_ID = 'template_f1e78fc';  
const EMAILJS_PUBLIC_KEY  = 'yVPbk808Ghs5kCyMQ';   

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name:    formData.name,
          email:   formData.email,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });

    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 4000);
    }
  };

  const contactMethods = [
    {
      platform: 'GitHub',
      username: 'Gun-Gupta',
      url: 'https://github.com/Gun-Gupta',
      icon: '🐙',
      color: '#ffffff'
    },
    {
      platform: 'LinkedIn',
      username: 'gun-gupta',
      url: 'https://linkedin.com/in/gun-gupta958',
      icon: '🔗',
      color: '#0077b5'
    },
    {
      platform: 'Email',
      username: 'gungupta95@gmail.com',
      url: 'mailto:gungupta95@gmail.com',
      icon: '📧',
      color: '#ff00ff'
    }
  ];

  return (
    <div className="contact-page">

      {/* Cyberpunk Background */}
      <div className="contact-background">
        <div className="grid-overlay"></div>
        <div className="scan-lines"></div>
        <div className="floating-circles">
          <div className="circle c1"></div>
          <div className="circle c2"></div>
          <div className="circle c3"></div>
        </div>
      </div>

      <div className="contact-wrapper">
        <div className="contact-container">

          {/* Header */}
          <div className="contact-header">
            <div className="glitch-title">
              <h1 className="glitch" data-text="> CONTACT_TERMINAL.EXE">&gt; CONTACT_TERMINAL.EXE</h1>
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
            <span className="path-current">contact</span>
          </div>

          {/* Main Contact Grid */}
          <div className="contact-grid">

            {/* Left Column - Contact Methods */}
            <div className="contact-left">
              <h2 className="section-title">
                <span className="title-icon">📡</span>
                CONNECTION_CHANNELS
              </h2>

              <div className="methods-grid">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="method-card"
                    style={{ '--method-color': method.color }}
                  >
                    <div className="method-icon">{method.icon}</div>
                    <div className="method-info">
                      <span className="method-platform">{method.platform}</span>
                      <span className="method-username">{method.username}</span>
                    </div>
                    <span className="method-arrow">↗</span>
                    <div className="method-glow"></div>
                  </a>
                ))}
              </div>

              {/* Status Card */}
              <div className="status-card">
                <div className="status-header">
                  <span className="status-dot"></span>
                  <span className="status-title">SYSTEM_STATUS</span>
                </div>
                <div className="status-body">
                  <div className="status-item">
                    <span className="status-label">Availability:</span>
                    <span className="status-value available">OPEN FOR WORK</span>
                  </div>
                  <div className="status-item">
                    <span className="status-label">Response Time:</span>
                    <span className="status-value">&lt; 24 hours</span>
                  </div>
                  <div className="status-item">
                    <span className="status-label">Timezone:</span>
                    <span className="status-value">IST (GMT+5:30)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="contact-right">
              <h2 className="section-title">
                <span className="title-icon">📨</span>
                SEND_MESSAGE.EXE
              </h2>

              <form className="contact-form" onSubmit={handleSubmit}>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-prompt">$</span>
                    <span className="label-text">ENTER_NAME</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="> gun_codes"
                  />
                  <div className="input-glow"></div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-prompt">$</span>
                    <span className="label-text">ENTER_EMAIL</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="> gungupta95@gmail.com"
                  />
                  <div className="input-glow"></div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-prompt">$</span>
                    <span className="label-text">ENTER_MESSAGE</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="form-textarea"
                    placeholder="> Type your message here..."
                  />
                  <div className="input-glow"></div>
                </div>

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="btn-spinner"></span>
                      <span>TRANSMITTING...</span>
                    </>
                  ) : (
                    <>
                      <span className="btn-icon">▶</span>
                      <span>SEND_MESSAGE</span>
                    </>
                  )}
                  <div className="btn-glow"></div>
                </button>

                {/* Success Message */}
                {submitStatus === 'success' && (
                  <div className="success-message">
                    <span className="success-icon">✓</span>
                    <span>Message transmitted successfully!</span>
                  </div>
                )}

                {/* Error Message */}
                {submitStatus === 'error' && (
                  <div className="success-message" style={{ borderColor: '#ff0044', color: '#ff0044' }}>
                    <span className="success-icon">✗</span>
                    <span>Transmission failed. Try emailing directly!</span>
                  </div>
                )}

              </form>

              {/* Terminal Preview */}
              <div className="terminal-preview">
                <div className="terminal-header">
                  <span className="terminal-dot red"></span>
                  <span className="terminal-dot yellow"></span>
                  <span className="terminal-dot green"></span>
                  <span className="terminal-title">contact@gun:~$</span>
                </div>
                <div className="terminal-body">
                  <div className="terminal-line">
                    <span className="terminal-prompt">$</span>
                    <span className="terminal-command">./send-message --to gun</span>
                  </div>
                  <div className="terminal-line">
                    <span className="terminal-prompt"></span>
                    <span className="terminal-output">
                      {submitStatus === 'success'
                        ? 'Message transmitted successfully! ✓'
                        : submitStatus === 'error'
                        ? 'Transmission failed. ✗'
                        : isSubmitting
                        ? 'Transmitting...'
                        : 'Waiting for input...'}
                    </span>
                  </div>
                  <div className="terminal-cursor-line">
                    <span className="terminal-prompt">$</span>
                    <span className="terminal-cursor">_</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="contact-footer">
            <div className="footer-left">
              <span className="footer-prompt">$</span>
              <span className="footer-command">./contact --connect --now</span>
            </div>
            <div className="footer-right">
              <span className="cypher-text">
                {isSubmitting ? 'TRANSMITTING...' : 'AWAITING_CONNECTION...'}
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;