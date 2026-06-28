// src/pages/Template2.jsx
import React from 'react';
import './template2.css'; 

const Template2 = ({ data }) => {
  // Helper to safely split multi-line text into list items for rendering
  const parseLines = (text) => text.split('\n').map(item => item.trim()).filter(item => item !== '');

  return (
    <div className="template-2-layout">
      
      {/* Top section: Name, Title, Contact */}
      <div className="t2-top-bar">
        <div className="t2-name-title">
          <h1 className="t2-name">{data.name}</h1>
          <p className="t2-job-title">Actor/Model</p> {/* Static for now, can be made dynamic */}
        </div>
        <div className="t2-contact-info">
          <p>{data.email}</p>
          <p>{data.phone}</p>
        </div>
      </div>

      {/* Header with background leaves and central profile image */}
      <div className="t2-header">
        {/* Background leaves (static images, placeholder URLs) */}
        {/* You need to replace these with actual image paths or use SVG/CSS for leaves */}
        <div className="t2-leaves-left"></div> 
        <div className="t2-leaves-right"></div>
        
        {/* Central Profile Image Placeholder */}
        <div className="t2-profile-circle">
          <div className="t2-profile-image-placeholder"></div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="t2-content-grid">
        {/* Left Column */}
        <div className="t2-content-col-left">
          <div className="t2-section">
            <h3 className="t2-section-heading">Profile</h3>
            <p className="t2-section-text">{data.profile}</p> 
            
            {/* Social Media Links */}
            <div className="t2-social-links">
              {parseLines(data.social_links).map((link, index) => (
                  <p key={index}>
                      {link.startsWith("Facebook") && '🅵 '}
                      {link.startsWith("Instagram") && '📷 '}
                      {link.startsWith("Website") && '🌐 '}
                      {link}
                  </p>
              ))}
            </div>
            {data.portfolio_url && <p className="t2-portfolio-link">Portfolio: <a href={data.portfolio_url}>{data.portfolio_url}</a></p>}
          </div>

          <div className="t2-section">
            <h3 className="t2-section-heading">Education</h3>
            <div className="t2-timeline">
              {/* Parse data.education into timeline items */}
              {parseLines(data.education).map((item, index) => {
                  const parts = item.split(':'); // Assuming "Date: Title\nDescription"
                  const date = parts[0].trim();
                  const titleAndDesc = parts.slice(1).join(':').trim().split('\n');
                  const title = titleAndDesc[0] || '';
                  const description = titleAndDesc.slice(1).join('\n') || '';
                  return (
                      <div key={index} className="t2-timeline-item">
                          <span className="t2-timeline-date">{date}</span>
                          <p className="t2-timeline-title">{title}</p>
                          <p className="t2-timeline-description">{description}</p>
                      </div>
                  );
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="t2-content-col-right">
          <div className="t2-section">
            <h3 className="t2-section-heading">Skills</h3>
            <div className="t2-skills-grid">
              {/* Parse data.skills into skill items */}
              {data.skills.split(',').map((skill, index) => {
                  const abbreviation = skill.trim().substring(0,2); // Basic abbreviation
                  return (
                      <div key={index} className="t2-skill-item">
                          <div className="t2-skill-icon">{abbreviation}</div>
                          <p>{skill.trim()}</p>
                      </div>
                  );
              })}
            </div>
          </div>

          <div className="t2-section">
            <h3 className="t2-section-heading">Experience</h3>
            <div className="t2-timeline">
              {/* Parse data.experience into timeline items */}
              {parseLines(data.experience).map((item, index) => {
                  const parts = item.split(':');
                  const date = parts[0].trim();
                  const titleAndDesc = parts.slice(1).join(':').trim().split('\n');
                  const title = titleAndDesc[0] || '';
                  const description = titleAndDesc.slice(1).join('\n') || '';
                  return (
                      <div key={index} className="t2-timeline-item">
                          <span className="t2-timeline-date">{date}</span>
                          <p className="t2-timeline-title">{title}</p>
                          <p className="t2-timeline-description">{description}</p>
                      </div>
                  );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Template2;