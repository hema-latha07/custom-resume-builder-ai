// src/pages/Template6.jsx
import React from 'react';
import './template6.css'; 

const Template6 = ({ data }) => {
  // Helper to safely split multi-line text into list items for rendering
  const parseLines = (text) => text.split('\n').map(item => item.trim()).filter(item => item !== '');

  // Parser for SKILLS/LANGUAGE (Name:Percent)
  const parseSkillsLanguages = (text) => {
    return parseLines(text).map(line => {
      const parts = line.split(':');
      return {
        name: parts[0].trim(),
        percent: parseInt(parts[1].trim()) || 0
      };
    });
  };

  // Parser for EXPERIENCE: Title\nDate | Company\nBullet points
  const parseExperience = (text) => {
    const sections = text.split('\n\n').filter(s => s.trim() !== '');
    return sections.map(section => {
      const lines = section.split('\n');
      const title = lines[0];
      const dateCompany = lines[1] ? lines[1].split(' | ').map(item => item.trim()) : ['', ''];
      const date = dateCompany[0];
      const company = dateCompany[1];
      const bulletPoints = lines.slice(2).map(line => line.replace(/^•\s*/, ''));
      return { title, date, company, bulletPoints };
    });
  };
  
  // Data ready for rendering
  const parsedSkills = parseSkillsLanguages(data.skills);
  const parsedLanguages = parseSkillsLanguages(data.languages);
  const parsedExperience = parseExperience(data.experience);
  const parsedEducation = parseLines(data.education);
    
  return (
    <div className="template-6-layout">
      
      {/* Name and Title Header (header-left) */}
      <div className="t6-header">
        <h1 className="t6-name-large">{data.name.split(' ')[0].toUpperCase()}</h1>
        <h2 className="t6-name-small">{data.name.split(' ').slice(1).join(' ')}</h2>
        <p className="t6-job-title">Graphic Designer</p>
      </div>
      
      {/* Profile Image Circle (header-right) */}
      <div className="t6-image-circle-container">
        <div className="t6-image-circle"></div>
      </div>

      {/* Profile/About Me Section (Absolutely positioned) */}
      <div className="t6-about-me-box">
        <h3 className="t6-about-me-title">About Me</h3>
        <p className="t6-about-me-content">{data.profile}</p>
      </div>
      
      {/* LEFT COLUMN: Skills, Education, Language, Contact (left-content) */}
      <div className="t6-left-column">
        
        {/* Skills Section */}
        <div className="t6-section t6-skills">
          <h3 className="t6-section-title">Skills:</h3>
          <ul className="t6-skills-list">
            {parsedSkills.map((skill, index) => (
              <li key={index}>
                <span>{skill.name}</span>
                <span className="t6-skill-percent">{skill.percent}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Education Section */}
        <div className="t6-section t6-education">
          <h3 className="t6-section-title">Education:</h3>
          {parsedEducation.map((line, index) => (
            <p key={index} className="t6-education-item">{line}</p>
          ))}
        </div>

        {/* Language Section (with circles) */}
        <div className="t6-section t6-language">
          <h3 className="t6-section-title">Language:</h3>
          <div className="t6-language-grid">
            {parsedLanguages.map((lang, index) => (
              <div key={index} className="t6-language-item">
                <div className="t6-lang-circle">
                  <svg viewBox="0 0 36 36" className="t6-lang-circle-svg">
                    <path className="t6-circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="t6-circle-fill"
                          strokeDasharray={`${lang.percent}, 100`}
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <text x="18" y="21" className="t6-circle-text">{lang.percent}%</text>
                  </svg>
                </div>
                <p className="t6-lang-name">{lang.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact/Links Section (Bottom Left) */}
        <div className="t6-section t6-contact">
          <p><span>📞</span> {data.phone}</p>
          <p><span>🌐</span> {data.portfolio_url}</p>
          <p><span>📍</span> 123 Anywhere St., Any City</p>
        </div>

      </div> {/* End Left Column */}
      
      {/* RIGHT COLUMN: Experience (right-content) */}
      <div className="t6-right-column">
        <h3 className="t6-professional-title">Professional Experience:</h3>
        
        {parsedExperience.map((job, index) => (
          <div key={index} className="t6-experience-item">
            <h4 className="t6-exp-title">{job.title}</h4>
            <p className="t6-exp-company-date">{job.date} | {job.company}</p>
            <ul className="t6-exp-bullets">
              {job.bulletPoints.map((bullet, bulletIndex) => (
                <li key={bulletIndex}>• {bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div> {/* End Right Column */}
    </div>
  );
};

export default Template6;