// src/pages/Template10.jsx
import React from 'react';
import './template10.css'; 

const Template10 = ({ data }) => {
  // Helper to safely split multi-line text into list items for rendering
  const parseSections = (text, separator = '\n\n') => text.split(separator).map(item => item.trim()).filter(item => item !== '');

  // Parser for EDUCATION: University\nDegree\nYears
  const parsedEducation = parseSections(data.education).map(section => {
    const lines = section.split('\n').map(line => line.trim());
    return {
      university: lines[0] || '',
      degree: lines[1] || '',
      years: lines[2] || ''
    };
  });
  
  // Parser for CERTIFICATIONS: Title\nInstitution\nYears
  const parsedCertifications = parseSections(data.certifications).map(section => {
    const lines = section.split('\n').map(line => line.trim());
    return {
      title: lines[0] || '',
      institution: lines[1] || '',
      years: lines[2] || ''
    };
  });

  // Parser for EXPERIENCE: Title\nCompany (Years)\nDetails (Paragraph)
  const parsedExperience = parseSections(data.experience).map(section => {
    const lines = section.split('\n').map(line => line.trim());
    const title = lines[0] || '';
    const companyYears = lines[1] || '';
    const details = lines.slice(2).join('\n\n'); // Join remaining lines as the description/details

    return { title, companyYears, details };
  });

  // Simple list parser for skills
  const parsedSkills = parseSections(data.skills, '\n');
    
  return (
    <div className="template-10-layout">
      
      {/* Name Header (Spans both columns) */}
      <div className="t10-name-header">
        <h1>{data.name}</h1>
      </div>
      
      {/* Main Content Grid */}
      <div className="t10-content-grid">

        {/* LEFT COLUMN: Contact, Education, Skills, Certification */}
        <div className="t10-left-column">
          
          {/* Contact Section */}
          <div className="t10-section t10-contact">
            <h3 className="t10-section-title">CONTACT</h3>
            <p className="t10-contact-item"><span className="t10-icon">📍</span> {data.address}</p>
            <p className="t10-contact-item"><span className="t10-icon">📞</span> {data.phone}</p>
            <p className="t10-contact-item"><span className="t10-icon">📧</span> {data.email}</p>
            <p className="t10-contact-item"><span className="t10-icon">🌐</span> {data.portfolio_url}</p>
          </div>
          
          {/* Education Section */}
          <div className="t10-section t10-education">
            <h3 className="t10-section-title">EDUCATION</h3>
            {parsedEducation.map((edu, index) => (
              <div key={index} className="t10-edu-item">
                <p className="t10-edu-university">{edu.university}</p>
                <p className="t10-edu-degree">{edu.degree}</p>
                <p className="t10-edu-years">{edu.years}</p>
              </div>
            ))}
          </div>
          
          {/* Skills Section */}
          <div className="t10-section t10-skills">
            <h3 className="t10-section-title">SKILLS</h3>
            <ul className="t10-skills-list">
              {parsedSkills.map((skill, index) => (
                <li key={index}>
                  {/* Using a simple arrow icon or text bullet */}
                  <span className="t10-bullet">→</span> {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Certification Section */}
          {parsedCertifications.length > 0 && (
            <div className="t10-section t10-certification">
              <h3 className="t10-section-title">CERTIFICATION</h3>
              {parsedCertifications.map((cert, index) => (
                <div key={index} className="t10-cert-item">
                  <p className="t10-cert-years">{cert.years}</p>
                  <p className="t10-cert-title">{cert.title}</p>
                  <p className="t10-cert-institution">{cert.institution}</p>
                </div>
              ))}
            </div>
          )}
          
        </div> {/* End Left Column */}
        
        {/* RIGHT COLUMN: About Me, Work Experience */}
        <div className="t10-right-column">
          
          {/* About Me / Profile Summary */}
          <div className="t10-section t10-about">
            <h3 className="t10-section-title">ABOUT ME</h3>
            <p className="t10-about-content">{data.profile}</p>
          </div>
          
          {/* Work Experience Section */}
          <div className="t10-section t10-work-experience">
            <h3 className="t10-section-title">WORK EXPERIENCE</h3>
            
            {parsedExperience.map((job, index) => (
              <div key={index} className="t10-experience-item">
                {/* Title and Company (Years) */}
                <p className="t10-exp-title">{job.title}</p>
                <p className="t10-exp-company">{job.companyYears}</p>
                
                {/* Details / Description */}
                <p className="t10-exp-details">{job.details}</p>
              </div>
            ))}
          </div>
          
        </div> {/* End Right Column */}
        
      </div> {/* End Content Grid */}
    </div>
  );
};

export default Template10;