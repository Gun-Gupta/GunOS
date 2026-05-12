import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedFolders, setExpandedFolders] = useState(['src']);

  const fileStructure = [
    {
      type: 'folder',
      name: 'src',
      children: [
        { type: 'file', name: 'home.tsx', path: '/world' },
        { type: 'file', name: 'skills.tsx', path: '/skills' },
        { type: 'file', name: 'experience.tsx', path: '/experience' },
        { type: 'file', name: 'projects.tsx', path: '/projects' },
        { type: 'file', name: 'contact.tsx', path: '/contact' },
        { type: 'file', name: 'resume.tsx', path: '/resume' }
      ]
    },
  ];

  const toggleFolder = (folderName) => {
    setExpandedFolders(prev =>
      prev.includes(folderName)
        ? prev.filter(f => f !== folderName)
        : [...prev, folderName]
    );
  };

  const handleFileClick = (path) => {
    if (path) {
      navigate(path);
    }
  };

  const getFileIcon = (filename) => {
    const ext = filename.split('.').pop();
    switch(ext) {
      case 'tsx':
        return '⚛️';
      case 'md':
        return '📘';
      default:
        return '📄';
    }
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <span className="explorer-title">EXPLORER</span>
        <div className="sidebar-actions">
          <span className="action-dots">⋯</span>
        </div>
      </div>
      
      <div className="sidebar-section">
        <div className="section-title">
          <span className="chevron">▼</span>
          <span>PORTFOLIO</span>
        </div>
        
        <div className="file-tree">
          {fileStructure.map((item, index) => (
            <div key={index} className="tree-item">
              {item.type === 'folder' ? (
                <>
                  <div 
                    className="folder-label"
                    onClick={() => toggleFolder(item.name)}
                  >
                    <span className={`chevron ${expandedFolders.includes(item.name) ? 'expanded' : ''}`}>▶</span>
                    <span className="folder-icon">📁</span>
                    <span className="folder-name">{item.name}</span>
                  </div>
                  
                  {expandedFolders.includes(item.name) && item.children && (
                    <div className="folder-children">
                      {item.children.map((child, idx) => (
                        <div 
                          key={idx} 
                          className={`file-label ${isActiveRoute(child.path) ? 'active' : ''}`}
                          onClick={() => handleFileClick(child.path)}
                        >
                          <span className="line-connector">└</span>
                          <span className="file-icon">{getFileIcon(child.name)}</span>
                          <span className="file-name">{child.name}</span>
                          {isActiveRoute(child.path) && <span className="file-status active-status">●</span>}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div 
                  className={`file-label ${isActiveRoute(item.path) ? 'active' : ''}`}
                  onClick={() => handleFileClick(item.path)}
                >
                  <span className="file-icon">{getFileIcon(item.name)}</span>
                  <span className="file-name">{item.name}</span>
                  {isActiveRoute(item.path) && <span className="file-status active-status">●</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div className="sidebar-footer">
        <div className="footer-item">
          <span className="tech-icon" style={{ color: '#61dafb' }}></span>
          <span>System Online</span>
        </div>
        
      </div>
    </div>
  );
};

export default Sidebar;