// src/pages/Template12.jsx
import React from 'react';
import './template12.css'; 

const Template12 = ({ data }) => {
  // Helper to safely split multi-line text into sections
  const parseSections = (text, separator = '\n\n') => text.split(separator).map(item => item.trim()).filter(item => item !== '');

  // Parser for EDUCATION: Level- School Name\nDate Range
  const parsedEducation = parseSections(data.education).map(section => {
    const lines = section.split('\n').map(line => line.trim());
    const schoolLine = lines[0].split('-');
    
    return {
      level: schoolLine[0].trim() || '', // e.g., 'Elementary'
      school: schoolLine.slice(1).join('-').trim() || '', // e.g., 'Pasig Central Elementary school'
      years: lines[1] || '' // e.g., 'June 2009 - March 2015'
    };
  });
  
  // Parser for EXPERIENCE: •Date Range Company\n•Position: Role (Note the use of bullets in the data structure)
  const parsedExperience = parseSections(data.experience).map(section => {
    // The section is composed of two lines, both starting with a bullet
    const lines = section.split('\n').map(line => line.trim().replace(/^•\s*/, ''));
    
    const dateCompany = lines[0] || ''; // 'october 2020 - March 2021 Brown sugar milktea Shop'
    const position = lines[1] ? lines[1].replace('Position:', '').trim() : ''; // 'Service Crew/ Cashier'
    
    // Attempt to split date/company from the first line
    const dateRangeMatch = dateCompany.match(/(\w+\s\d{4}\s-\s\w+\s\d{4})/);
    const dateRange = dateRangeMatch ? dateRangeMatch[0] : '';
    const company = dateCompany.replace(dateRange, '').trim();

    return { dateCompany: dateCompany, company, dateRange, position };
  });

  // Simple list parser for skills and languages
  const parsedSkills = parseSections(data.skills, '\n');
  const parsedLanguages = parseSections(data.languages, '\n');
    
  return (
    <div className="template-12-layout">
      
      {/* HEADER AREA: Name, Title, and Photo */}
      <div className="t12-header-photo-area">
        <div className="t12-photo-container">
          <div className="t12-profile-image"></div>
        </div>
        
        <div className="t12-name-about-me">
          <h1 className="t12-name">{data.name}</h1>
          
          {/* About Me Section (Integrated into the right column header) */}
          <div className="t12-about-me">
            <h2 className="t12-about-title">ABOUT ME</h2>
            <p className="t12-about-content">{data.profile}</p>
          </div>
        </div>
      </div>
      
      {/* MAIN CONTENT GRID */}
      <div className="t12-content-grid">

        {/* LEFT COLUMN: Contact, Skills, Language */}
        <div className="t12-left-column">
          
          {/* Contact Section */}
          <div className="t12-section t12-contact">
            <h3 className="t12-section-title">CONTACT</h3>
            <p className="t12-contact-item"><span className="t12-icon-phone">📞</span> {data.phone}</p>
            <p className="t12-contact-item"><span className="t12-icon-mail">📧</span> {data.email}</p>
            <p className="t12-contact-item"><span className="t12-icon-location">📍</span> {data.address}</p>
          </div>
          
          {/* Skills Section */}
          <div className="t12-section t12-skills">
            <h3 className="t12-section-title">SKILLS</h3>
            <ul className="t12-skills-list">
              {parsedSkills.map((skill, index) => (
                <li key={index}>• {skill}</li>
              ))}
            </ul>
          </div>
          
          {/* Language Section */}
          <div className="t12-section t12-language">
            <h3 className="t12-section-title">LANGUAGE</h3>
            <ul className="t12-language-list">
              {parsedLanguages.map((lang, index) => (
                <li key={index}>{lang}</li>
              ))}
            </ul>
          </div>

        </div> {/* End Left Column */}
        
        {/* RIGHT COLUMN: Education, Experience */}
        <div className="t12-right-column">
          
          {/* Education Section */}
          <div className="t12-section t12-education">
            <div className="t12-section-title-accent">
                <h3 className2="t12-section-title">EDUCATION</h3>
            </div>
            
            <div className="t12-edu-items-container">
              {parsedEducation.map((edu, index) => (
                <div key={index} className="t12-edu-item">
                  <span className="t12-bullet-point"></span>
                  <p className="t12-edu-level">{edu.level}- <span className="t12-edu-school">{edu.school}</span></p>
                  <p className="t12-edu-years"><span>•</span> {edu.years}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Work Experience Section */}
          <div className="t12-section t12-work-experience">
            <div className="t12-section-title-accent">
                <h3 className2="t12-section-title">EXPERIENCE</h3>
            </div>
            
            <div className="t12-exp-items-container">
              {parsedExperience.map((job, index) => (
                <div key={index} className="t12-experience-item">
                  <span className="t12-bullet-point"></span>
                  <p className="t12-exp-company-date">
                    <span>•</span> {job.dateCompany.replace(/^•\s*/, '')}
                  </p>
                  <p className="t12-exp-position">
                    <span>•Position:</span> {job.position}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
        </div> {/* End Right Column */}
        
      </div> {/* End Content Grid */}
    </div>
  );
};

export default Template12;