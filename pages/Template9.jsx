// src/pages/Template9.jsx
import React from 'react';
import './template9.css'; 

const Template9 = ({ data }) => {
  // Helper to safely split multi-line text into list items for rendering
  const parseSections = (text, separator = '\n\n') => text.split(separator).map(item => item.trim()).filter(item => item !== '');

  // Parser for EDUCATION: Title\nInstitution\nLocation | Years
  const parsedEducation = parseSections(data.education).map(section => {
    const lines = section.split('\n').map(line => line.trim());
    const degree = lines[0] || '';
    const university = lines[1] || '';
    
    let location = '';
    let years = '';

    if (lines[2]) {
        const parts = lines[2].split(' | ');
        location = parts[0];
        years = parts[1] || '';
    }

    return { degree, university, location, years };
  });

  // Parser for EXPERIENCE: Title\nCompany | Location\nDate Range\nBullet points
  const parsedExperience = parseSections(data.experience).map(section => {
    const lines = section.split('\n').map(line => line.trim());
    const title = lines[0] || '';
    const companyLocation = lines[1] || '';
    const dateRange = lines[2] || '';
    const bulletPoints = lines.slice(3).map(line => line.replace(/^•\s*/, ''));

    return { title, companyLocation, dateRange, bulletPoints };
  });

  // Parser for Skills (single line per skill, grouped into rows)
  const allSkills = parseSections(data.skills, '\n');
  const skillsInRows = [];
  for (let i = 0; i < allSkills.length; i += 3) {
    skillsInRows.push(allSkills.slice(i, i + 3));
  }
    
  return (
    <div className="template-9-layout">
      
      {/* Name and Title Header */}
      <div className="t9-header">
        <h1 className="t9-name">{data.name}</h1>
        <p className="t9-job-title">PROFESSIONAL TITLE</p>
        
        {/* Contact and Links */}
        <div className="t9-contact">
          <span className="t9-contact-item">{data.phone}</span>
          <span className="t9-contact-separator">|</span>
          <span className="t9-contact-item">{data.email}</span>
          <span className="t9-contact-separator">|</span>
          <span className="t9-contact-item">{data.portfolio_url}</span>
          <span className="t9-contact-separator">|</span>
          <span className="t9-contact-item">linkedin.com/{data.social_links}</span>
        </div>
      </div>
      
      {/* Section Separator */}
      <div className="t9-rule-large"></div>

      {/* Professional Summary */}
      <div className="t9-section t9-summary">
        <h3 className="t9-section-title">PROFESSIONAL SUMMARY</h3>
        <p className="t9-summary-content">{data.profile}</p>
      </div>

      {/* Work Experience Section */}
      <div className="t9-section t9-experience">
        <h3 className="t9-section-title">WORK EXPERIENCE</h3>
        
        {parsedExperience.map((job, index) => (
          <div key={index} className="t9-experience-item">
            {/* Title, Company, Location */}
            <div className="t9-exp-header">
              <span className="t9-exp-company">{job.companyLocation}</span>
              <span className="t9-exp-date">{job.dateRange}</span>
            </div>
            <p className="t9-exp-title">{job.title}</p>
            
            {/* Bullet Points */}
            <ul className="t9-exp-bullets">
              {job.bulletPoints.map((bullet, bulletIndex) => (
                <li key={bulletIndex}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      {/* Education Section */}
      <div className="t9-section t9-education">
        <h3 className="t9-section-title">EDUCATION</h3>
        {parsedEducation.map((edu, index) => (
          <div key={index} className="t9-education-item">
            <div className="t9-edu-header">
              <span className="t9-edu-degree-location">{edu.degree} | {edu.location}</span>
              <span className="t9-edu-years">{edu.years}</span>
            </div>
            <p className="t9-edu-university">{edu.university}</p>
          </div>
        ))}
      </div>
      
      {/* Skills & Expertise Section */}
      <div className="t9-section t9-skills">
        <h3 className="t9-section-title">SKILLS & EXPERTISE</h3>
        
        {skillsInRows.map((row, rowIndex) => (
          <div key={rowIndex} className="t9-skills-row">
            {row.map((skill, skillIndex) => (
              <span key={skillIndex} className="t9-skill-item">
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default Template9;