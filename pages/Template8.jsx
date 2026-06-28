// src/pages/Template8.jsx
import React from 'react';
import './template8.css'; 

const Template8 = ({ data }) => {
  // Helper to safely split multi-line text into list items for rendering
  const parseSections = (text, separator = '\n\n') => text.split(separator).map(item => item.trim()).filter(item => item !== '');

  // Parser for Education: Title\nInstitution Name\nYears
  const parseEducation = (text) => {
    return parseSections(text).map(section => {
      const lines = section.split('\n').map(line => line.trim());
      return {
        title: lines[0] || '',
        institution: lines[1] || '',
        years: lines[2] || ''
      };
    });
  };

  // Parser for Experience: Title\nCompany Name\nYears | Duration\nDescription (first line of bullets)
  const parseExperience = (text) => {
    const sections = parseSections(text);
    return sections.map(section => {
      const lines = section.split('\n').map(line => line.trim());
      const title = lines[0] || '';
      const company = lines[1] || '';
      const yearsDuration = lines[2] ? lines[2].split(' | ') : ['', ''];
      const years = yearsDuration[0];
      const duration = yearsDuration[1];
      const description = lines[3] || '';

      return { title, company, years, duration, description };
    });
  };

  // Simple list parsers
  const parsedSkills = parseSections(data.skills, '\n');
  const parsedHobbies = parseSections(data.hobbies, '\n');
    
  // Data ready for rendering
  // --- THIS IS THE CRITICAL EXECUTION LINE ---
  const parsedExperience = parseExperience(data.experience);
  const parsedEducation = parseEducation(data.education);
  // ------------------------------------------

  // Map hobby names to Unicode Emojis
  const hobbyEmojis = {
    Travel: '✈️',
    Writing: '✍️',
    Music: '🎵',
    Default: '🌟' 
  };

  return (
    <div className="template-8-layout">
      
      {/* LEFT COLUMN: Photo, Contact, Skills, Interests */}
      <div className="t8-left-column">
        {/* ... (rest of the component structure) ... */}
        
        {/* Photo Placeholder */}
        <div className="t8-photo-container">
          <div className="t8-photo-box">PHOTO HERE</div>
        </div>
        
        {/* Contact Details */}
        <div className="t8-section t8-contact">
          <p><span>📞</span> {data.phone}</p>
          <p><span>📧</span> {data.email}</p>
          <p><span>🌐</span> {data.portfolio_url}</p>
          <p><span>📍</span> 12/2 Street Address Here,City</p>
        </div>
        
        <div className="t8-horizontal-rule"></div>

        {/* Skills Section */}
        <div className="t8-section t8-skills">
          <h3 className="t8-section-title">SKILLS</h3>
          <ul className="t8-skills-list">
            {parsedSkills.map((skill, index) => (
              <li key={index}>
                <span className="t8-bullet">•</span> {skill}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="t8-horizontal-rule"></div>

        {/* Interests/Hobbies Section */}
        <div className="t8-section t8-interests">
          <h3 className="t8-section-title">INTEREST</h3>
          <div className="t8-hobby-grid">
            {parsedHobbies.map((hobby, index) => {
              const emoji = hobbyEmojis[hobby] || hobbyEmojis.Default; 
              return (
                <div key={index} className="t8-hobby-item">
                  <span className="t8-hobby-icon">{emoji}</span>
                  <p>{hobby}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div> {/* End Left Column */}
      
      {/* RIGHT COLUMN: Name, Profile, Education, Experience */}
      <div className="t8-right-column">
        
        {/* Name and Title Header */}
        <div className="t8-header">
          <h1 className="t8-name">{data.name}</h1>
          <p className="t8-position-title">Position Title</p>
          
          {/* Profile Summary */}
          <p className="t8-profile-summary">{data.profile}</p>
        </div>
        
        <div className="t8-spacer"></div>

        {/* Education Section */}
        <div className="t8-section t8-education">
          <h3 className="t8-main-section-title">EDUCATION</h3>
          {parsedEducation.map((edu, index) => (
            <div key={index} className="t8-education-item">
              <p className="t8-edu-title">{edu.title}</p>
              <p className="t8-edu-details">{edu.institution}</p>
              <p className="t8-edu-years">{edu.years}</p>
            </div>
          ))}
        </div>
        
        <div className="t8-spacer"></div>

        {/* Work Experience Section */}
        <div className="t8-section t8-work-experience">
          <h3 className="t8-main-section-title">WORK EXPERIENCE</h3>
          
          {parsedExperience.map((job, index) => (
            <div key={index} className="t8-experience-item">
              <div className="t8-exp-left">
                <p className="t8-exp-years">{job.years}</p>
                <p className="t8-exp-duration">{job.duration}</p>
              </div>
              <div className="t8-exp-right">
                <p className="t8-exp-title">{job.title}</p>
                <p className="t8-exp-company">{job.company}</p>
                <p className="t8-exp-description">{job.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div> {/* End Right Column */}
    </div>
  );
};

export default Template8;