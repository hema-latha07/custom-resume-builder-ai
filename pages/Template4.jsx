// src/pages/Template4.jsx
import React from 'react';
import './template4.css'; 

const Template4 = ({ data }) => {
  // Helper to safely split multi-line text into list items for rendering
  const parseLines = (text) => text.split('\n').map(item => item.trim()).filter(item => item !== '');

  // Specific parser for experience, assuming "JOB TITLE | Company | Location | Date\nBullet points"
  const parseExperience = (text) => {
    const sections = text.split('\n\n').filter(s => s.trim() !== '');
    return sections.map(section => {
      const lines = section.split('\n');
      const headerParts = lines[0].split(' | ').map(item => item.trim());
      const jobTitle = headerParts[0];
      const company = headerParts[1];
      const location = headerParts[2];
      const date = headerParts[3];
      const bulletPoints = lines.slice(1).map(line => line.replace(/^•\s*/, '')); // Remove bullet prefix
      return { jobTitle, company, location, date, bulletPoints };
    });
  };
    
  return (
    <div className="template-4-layout">
      
      {/* LEFT COLUMN: Sidebar */}
      <div className="t4-sidebar">
        
        {/* Profile Picture */}
        <div className="t4-profile-pic"></div> 

        {/* Contact Section */}
        <div className="t4-section t4-contact">
          <p className="t4-contact-item">📞 {data.phone}</p>
          <p className="t4-contact-item">✉️ {data.email}</p>
          {data.portfolio_url && (
            <p className="t4-contact-item t4-linkedin">
              🔗 <a href={`https://${data.portfolio_url}`} target="_blank" rel="noopener noreferrer">{data.portfolio_url}</a>
            </p>
          )}
          <p className="t4-contact-item">📍 1220 Your address, City</p> {/* Static for now */}
        </div>

        {/* Education Section */}
        <div className="t4-section t4-education">
          <h3 className="t4-sidebar-title">EDUCATION</h3>
          {parseLines(data.education).map((line, index) => (
            <p key={index} className="t4-education-item">{line}</p>
          ))}
        </div>

        {/* Skills Section */}
        <div className="t4-section t4-skills">
          <h3 className="t4-sidebar-title">SKILLS</h3>
          <ul className="t4-list">
            {parseLines(data.skills).map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div> {/* End Left Column */}
      
      {/* RIGHT COLUMN: Main Content */}
      <div className="t4-main-content">
        
        {/* Header with Name and Title */}
        <div className="t4-header">
          <h1 className="t4-name">{data.name.toUpperCase()}</h1>
          <p className="t4-job-title">PROFESSIONAL POSITION</p> {/* Static title for now */}
        </div>

        {/* Profile Section */}
        <div className="t4-section t4-profile">
          <h3 className="t4-main-title">PROFILE</h3>
          <p className="t4-text-content">{data.profile}</p>
        </div>

        {/* Work Experience Section */}
        <div className="t4-section t4-experience">
          <h3 className="t4-main-title">WORK EXPERIENCE</h3>
          {parseExperience(data.experience).map((job, index) => (
            <div key={index} className="t4-experience-item">
              <p className="t4-exp-header">
                <strong>{job.jobTitle}</strong> | {job.company} | {job.location} | <span className="t4-exp-date">{job.date}</span>
              </p>
              <ul className="t4-exp-bullets">
                {job.bulletPoints.map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>• {bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div> {/* End Right Column */}

    </div>
  );
};

export default Template4;