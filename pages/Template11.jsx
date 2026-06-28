// src/pages/Template11.jsx
import React from 'react';
import './template11.css'; 

const Template11 = ({ data }) => {
  // Helper to safely split multi-line text into list items for rendering
  const parseSections = (text, separator = '\n\n') => text.split(separator).map(item => item.trim()).filter(item => item !== '');

  // Parser for EDUCATION: Degree\nUniversity\nYears
  const parsedEducation = parseSections(data.education).map(section => {
    const lines = section.split('\n').map(line => line.trim());
    return {
      degree: lines[0] || '',
      university: lines[1] || '',
      years: lines[2] || ''
    };
  });
  
  // Parser for EXPERIENCE: Title\nDate Range\nCompany\nBullet points
  const parsedExperience = parseSections(data.experience).map(section => {
    const lines = section.split('\n').map(line => line.trim());
    const title = lines[0] || '';
    const dateRange = lines[1] || '';
    const company = lines[2] || '';
    const bulletPoints = lines.slice(3).map(line => line.replace(/^•\s*/, ''));

    return { title, dateRange, company, bulletPoints };
  });

  // Parser for REFERENCES: Name | Title | Phone | Email (\n\n separates the two reference blocks)
  const parsedReferences = parseSections(data.references).map(refBlock => {
    // Each refBlock is split by the pipe (|)
    const parts = refBlock.split(' | ').map(part => part.trim());
    
    // Structure: Name | Title | Phone | Email
    return {
      name: parts[0] || '',
      title: parts[1] || '',
      phone: parts[2] || '',
      email: parts[3] || ''
    };
  });

  // Simple list parser for skills and languages
  const parsedSkills = parseSections(data.skills, '\n');
  const parsedLanguages = parseSections(data.languages, '\n');
    
  return (
    <div className="template-11-layout">
      
      {/* HEADER AREA: Name, Title, and Profile Image (Spans both columns) */}
      <div className="t11-header-area">
        <div className="t11-profile-container">
          {/* Placeholder image from the template */}
          <div className="t11-profile-image"></div>
        </div>
        
        <div className="t11-name-title">
          <h1 className="t11-name">{data.name}</h1>
          <p className="t11-position-title">Sales Representative</p>
        </div>
      </div>
      
      {/* MAIN CONTENT GRID */}
      <div className="t11-content-grid">

        {/* LEFT COLUMN: Contact, Education, Skills, Language */}
        <div className="t11-left-column">
          
          {/* Contact Details (Styled as part of the header area) */}
          <div className="t11-contact-box">
            <p className="t11-contact-item"><span className="t11-icon-mail">📧</span> {data.email}</p>
            <p className="t11-contact-item"><span className="t11-icon-phone">📞</span> {data.phone}</p>
            <p className="t11-contact-item"><span className="t11-icon-location">📍</span> {data.address}</p>
            <p className="t11-contact-item"><span className="t11-icon-web">🌐</span> {data.portfolio_url}</p>
          </div>
          
          {/* Education Section */}
          <div className="t11-section t11-education">
            <h3 className="t11-section-title">EDUCATION</h3>
            {parsedEducation.map((edu, index) => (
              <div key={index} className="t11-edu-item">
                <p className="t11-edu-degree">{edu.degree}</p>
                <p className="t11-edu-university">{edu.university}</p>
                <p className="t11-edu-years">{edu.years}</p>
                <div className="t11-hr-short"></div>
              </div>
            ))}
          </div>
          
          {/* Skills Section */}
          <div className="t11-section t11-skills">
            <h3 className="t11-section-title">SKILLS</h3>
            <ul className="t11-skills-list">
              {parsedSkills.map((skill, index) => (
                <li key={index}>• {skill}</li>
              ))}
            </ul>
          </div>
          
          {/* Language Section */}
          <div className="t11-section t11-language">
            <h3 className="t11-section-title">LANGUAGE</h3>
            <ul className="t11-language-list">
              {parsedLanguages.map((lang, index) => (
                <li key={index}>{lang}</li>
              ))}
            </ul>
          </div>

        </div> {/* End Left Column */}
        
        {/* RIGHT COLUMN: About Me, Work Experience, References */}
        <div className="t11-right-column">
          
          {/* About Me / Profile Summary */}
          <div className="t11-section t11-about">
            <h3 className="t11-section-title">ABOUT ME</h3>
            <p className="t11-about-content">{data.profile}</p>
          </div>
          
          {/* Work Experience Section */}
          <div className="t11-section t11-work-experience">
            <h3 className="t11-section-title">WORK EXPERIENCE</h3>
            
            {parsedExperience.map((job, index) => (
              <div key={index} className="t11-experience-item">
                <p className="t11-exp-date-range">{job.dateRange}</p>
                <p className="t11-exp-title">{job.title}</p>
                <p className="t11-exp-company">{job.company}</p>
                
                <ul className="t11-exp-bullets">
                  {job.bulletPoints.map((bullet, bulletIndex) => (
                    <li key={bulletIndex}>• {bullet}</li>
                  ))}
                </ul>
                <div className="t11-hr-light"></div>
              </div>
            ))}
          </div>
          
          {/* References Section */}
          {parsedReferences.length > 0 && (
            <div className="t11-section t11-references">
              <h3 className="t11-section-title">REFERENCES</h3>
              <div className="t11-references-grid">
                {parsedReferences.map((ref, index) => (
                  <div key={index} className="t11-ref-item">
                    <p className="t11-ref-name">{ref.name}</p>
                    <p className="t11-ref-title">{ref.title}</p>
                    <p className="t11-ref-phone"><span>Phone:</span> {ref.phone.replace('Phone:', '').trim()}</p>
                    <p className="t11-ref-email"><span>Email:</span> {ref.email.replace('Email:', '').trim()}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div> {/* End Right Column */}
        
      </div> {/* End Content Grid */}
    </div>
  );
};

export default Template11;