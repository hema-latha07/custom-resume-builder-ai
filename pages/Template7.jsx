// src/pages/Template7.jsx
import React from 'react';
import './template7.css'; 

const Template7 = ({ data }) => {
  // Helper to safely split multi-line text into list items for rendering
  const parseLines = (text) => text.split('\n').map(item => item.trim()).filter(item => item !== '');
  
  // Parser for EDUCATION: Title\nInstitution | Date\nDepartment (Note: Date has already been split in the data setup)
  const parseEducation = (text) => {
    const lines = parseLines(text);
    if (lines.length < 3) return { title: '', institutionDate: '', department: '' };

    const institutionDateParts = lines[1].split(' | ').map(item => item.trim());
    return {
      title: lines[0],
      institution: institutionDateParts[0],
      date: institutionDateParts[1],
      department: lines[2]
    };
  };

  // Parser for EXPERIENCE: Title\nCompany Name | Location | Date\nBullet points
  const parseExperience = (text) => {
    const sections = text.split('\n\n').filter(s => s.trim() !== '');
    return sections.map(section => {
      const lines = section.split('\n');
      const title = lines[0]; 
      
      const companyLocationDate = lines[1] ? lines[1].split(' | ').map(item => item.trim()) : ['', '', ''];
      const companyLocation = companyLocationDate[0] + ' | ' + companyLocationDate[1];
      const date = companyLocationDate[2];

      const bulletPoints = lines.slice(2).map(line => line.replace(/^•\s*/, ''));
      return { title, companyLocation, date, bulletPoints };
    });
  };
  
  // Data ready for rendering
  const parsedSkills = parseLines(data.skills);
  const parsedEducation = parseEducation(data.education);
  const parsedExperience = parseExperience(data.experience);
    
  return (
    <div className="template-7-layout">
      
      {/* LEFT COLUMN CONTAINER */}
      <div className="t7-left-column">

        {/* Profile Image Circle */}
        <div className="t7-image-container">
          <div className="t7-image-circle"></div>
        </div>
        
        {/* About Me Section */}
        <div className="t7-section t7-about-me">
          <div className="t7-header-box">About Me</div>
          <p className="t7-content-box">{data.profile}</p>
        </div>

        {/* Skills Section */}
        <div className="t7-section t7-skills">
          <div className="t7-header-box">Skills</div>
          <ul className="t7-content-box t7-skills-list">
            {parsedSkills.map((skill, index) => (
              <li key={index}>• {skill}</li>
            ))}
          </ul>
        </div>

        {/* Contact Me Section */}
        <div className="t7-section t7-contact-me">
          <div className="t7-header-box">Contact Me</div>
          <div className="t7-content-box t7-contact-list">
            <p><span>📧</span> {data.email}</p>
            <p><span>📞</span> {data.phone}</p>
            <p><span>🌐</span> {data.portfolio_url}</p>
            <p><span>📍</span> 123 Anywhere St, City</p>
          </div>
        </div>

      </div> {/* End Left Column */}
      
      {/* RIGHT COLUMN CONTAINER */}
      <div className="t7-right-column">
        
        {/* Name and Title Header */}
        <div className="t7-header">
          <h1 className="t7-name">{data.name}</h1>
          <p className="t7-job-title">Accountant</p>
        </div>

        {/* Education Section */}
        <div className="t7-education-section">
          <div className="t7-right-header-box">Education</div>
          <div className="t7-education-item">
            <p className="t7-edu-title">
              <span>●</span> {parsedEducation.title}
            </p>
            <p className="t7-edu-details">{parsedEducation.institution} | {parsedEducation.date}</p>
            <p className="t7-edu-department">{parsedEducation.department}</p>
          </div>
        </div>

        {/* Work Experience Section */}
        <div className="t7-experience-section">
          <div className="t7-right-header-box">Work Experience</div>
          
          {parsedExperience.map((job, index) => (
            <div key={index} className="t7-experience-item">
              <p className="t7-exp-title">
                <span>●</span> {job.title}
              </p>
              <p className="t7-exp-company-date">{job.companyLocation} | {job.date}</p>
              <ul className="t7-exp-bullets">
                {job.bulletPoints.map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div> {/* End Right Column */}
    </div>
  );
};

export default Template7;