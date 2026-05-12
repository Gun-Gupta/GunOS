import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Resume.css';

export default function CyberpunkResume() {
  const [glitchActive, setGlitchActive] = useState(false);
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Random glitch effect
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setGlitchActive(true);
        setTimeout(() => setGlitchActive(false), 100);
      }
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, []);

  // Scanline animation
  useEffect(() => {
    const scanInterval = setInterval(() => {
      setScanlinePosition((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 20);

    return () => clearInterval(scanInterval);
  }, []);

  const handleDownload = () => {
    setDownloadStarted(true);
    setDownloadProgress(0);
    
    const progressInterval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          
          // Create download link - Replace 'resume.pdf' with your actual filename
          const link = document.createElement('a');
          link.href = '/My_Resume.docx';
          link.download = 'My_Resume.docx';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          
          setTimeout(() => {
            setDownloadStarted(false);
            setDownloadProgress(0);
          }, 1000);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
  };

  const glitchVariants = {
    normal: { x: 0, filter: 'hue-rotate(0deg)' },
    glitch: {
      x: [-2, 2, -2, 2, 0],
      filter: ['hue-rotate(0deg)', 'hue-rotate(90deg)', 'hue-rotate(0deg)'],
      transition: { duration: 0.1 }
    }
  };

  return (
    <div className="cyberpunk-container">
      {/* Animated grid background */}
      <div className="grid-background">
        <div className="grid-overlay" />
      </div>

      {/* Scanline effect */}
      <div 
        className="scanline-effect"
        style={{
          background: `linear-gradient(transparent ${scanlinePosition}%, rgba(0, 255, 255, 0.1) ${scanlinePosition}%, transparent ${scanlinePosition + 1}%)`
        }}
      />

      {/* Vignette */}
      <div className="vignette-effect" />

      {/* Main content */}
      <motion.div
        variants={glitchVariants}
        animate={glitchActive ? 'glitch' : 'normal'}
        className="main-content"
      >
        {/* Glitch text overlay */}
        <div className="title-section">
          <motion.h1 
            className="glitch-title"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="title-top">RESUME</span>
            <span className="title-bottom">RESUME</span>
            <span className="title-gradient">RESUME</span>
          </motion.h1>
          
          {/* Glitch bars */}
          {glitchActive && (
            <>
              <div className="glitch-bar-top" />
              <div className="glitch-bar-bottom" />
            </>
          )}
        </div>

        {/* Info card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="info-card"
        >
          {/* Corner decorations */}
          <div className="corner top-left" />
          <div className="corner top-right" />
          <div className="corner bottom-left" />
          <div className="corner bottom-right" />

          <div className="card-content">
            {/* Status header */}
            <motion.div 
              className="status-header"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="status-dot" />
              <span className="status-text">RESUME READY FOR DOWNLOAD</span>
            </motion.div>

            {/* Description */}
            <motion.p 
              className="description-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <span className="prompt-cyan">{'>'}</span> AI ENGINEER & FULL STACK DEV
              <br />
              <span className="prompt-cyan">{'>'}</span> B.TECH CSE (EXPECTED 2027)
              <br />
              <span className="prompt-fuchsia">{'>'}</span> SPECIALIZED IN GENAI & REACT.JS
              <br />
              <span className="prompt-fuchsia">{'>'}</span> AVAILABLE FOR OPPORTUNITIES
            </motion.p>

            {/* Download button */}
            <motion.button
              onClick={handleDownload}
              disabled={downloadStarted}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="download-button"
            >
              <div className="button-gradient-bg" />
              <div className="button-black-bg" />
              
              <div className="button-content">
                <AnimatePresence mode="wait">
                  {!downloadStarted ? (
                    <motion.div
                      key="download"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="download-state"
                    >
                      <svg className="download-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                      </svg>
                      <span className="button-text">DOWNLOAD RESUME</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="downloading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="progress-state"
                    >
                      <div className="progress-header">
                        <span className="progress-label">DOWNLOADING...</span>
                        <span className="progress-percent">{downloadProgress}%</span>
                      </div>
                      <div className="progress-bar-container">
                        <motion.div
                          className="progress-bar-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${downloadProgress}%` }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Animated border */}
              <motion.div
                className="animated-border"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              />
            </motion.button>

            {/* File info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="file-info"
            >
              <div className="info-item">
                <span className="info-label-cyan">FORMAT:</span> DOCX
              </div>
              <div className="info-item">
                <span className="info-label-fuchsia">SIZE:</span> 24 KB
              </div>
              <div className="info-item">
                <span className="info-label-cyan">UPDATED:</span> 2026
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Terminal-style footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="footer"
        >
          <p className="footer-text">
            <span className="footer-icon">█</span> CLICK DOWNLOAD TO GET MY RESUME
            <span className="cursor-blink"> _</span>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
