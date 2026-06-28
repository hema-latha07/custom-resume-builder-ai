// src/pages/Template3.jsx
import React from 'react';
import './template3.css'; 

const Template3 = ({ data }) => {
  // Helper to safely split multi-line text into list items for rendering
  const parseLines = (text) => text.split('\n').map(item => item.trim()).filter(item => item !== '');
  const parseCommaList = (text) => text.split(',').map(item => item.trim()).filter(item => item !== '');

  // Specific parser for experience, assuming "Title / Company / Date\nBullet Points"
  const parseExperience = (text) => {
    const sections = text.split('\n\n').filter(s => s.trim() !== '');
    return sections.map(section => {
      const lines = section.split('\n');
      const headerLine = lines[0].split(' / ').map(item => item.trim());
      const title = headerLine[0];
      const company = headerLine[1];
      const date = headerLine[2];
      const bulletPoints = lines.slice(1).map(line => line.replace(/^•\s*/, '')); // Remove bullet prefix
      return { title, company, date, bulletPoints };
    });
  };

  // Specific parser for references
  const parseReferences = (text) => {
    const referencesArray = text.split('\n').filter(s => s.trim() !== '');
    const result = [];
    for (let i = 0; i < referencesArray.length; i += 2) { // Assuming 2 lines per reference block
        const ref1Parts = referencesArray[i]?.split(' / ').map(item => item.trim());
        const ref2Parts = referencesArray[i+1]?.split(' / ').map(item => item.trim());

        const ref1 = ref1Parts ? {
            name: ref1Parts[0],
            org: ref1Parts[1],
            role: ref1Parts[2],
            phone: ref1Parts[3],
            email: ref1Parts[4]
        } : null;

        const ref2 = ref2Parts ? {
            name: ref2Parts[0],
            org: ref2Parts[1],
            role: ref2Parts[2],
            phone: ref2Parts[3],
            email: ref2Parts[4]
        } : null;
        result.push({ ref1, ref2 });
    }
    return result;
  };
    
  return (
    <div className="template-3-layout">
      
      {/* LEFT COLUMN: Sidebar */}
      <div className="t3-sidebar">
        {/* Profile Picture */}
        <div className="t3-profile-pic"></div> 

        {/* Contact Section */}
        <div className="t3-section t3-contact">
          <h3 className="t3-sidebar-title">CONTACT</h3>
          <p className="t3-contact-item">📞 {data.phone}</p>
          <p className="t3-contact-item">✉️ {data.email}</p>
          <p className="t3-contact-item">📍 123 Anywhere St., Any City</p> {/* Static for now */}
        </div>

        {/* Education Section */}
        <div className="t3-section t3-education">
          <h3 className="t3-sidebar-title">EDUCATION</h3>
          {parseLines(data.education).map((line, index) => (
            <p key={index} className="t3-education-item">{line}</p>
          ))}
        </div>

        {/* Skills Section */}
        <div className="t3-section t3-skills">
          <h3 className="t3-sidebar-title">SKILLS</h3>
          <ul className="t3-list">
            {parseCommaList(data.skills).map((skill, index) => (
              <li key={index}>• {skill}</li>
            ))}
          </ul>
        </div>

        {/* Languages Section */}
        <div className="t3-section t3-languages">
          <h3 className="t3-sidebar-title">LANGUAGES</h3>
          <ul className="t3-list">
            {parseLines(data.languages).map((lang, index) => (
              <li key={index}>• {lang}</li>
            ))}
          </ul>
        </div>

      </div> {/* End Left Column */}
      
      {/* RIGHT COLUMN: Main Content */}
      <div className="t3-main-content">
        
        {/* Header with Name and Title */}
        <div className="t3-header">
          <h1 className="t3-name">{data.name.toUpperCase()}</h1>
          <p className="t3-job-title">MARKETING MANAGER</p> {/* Static title for now */}
        </div>

        {/* Profile Section */}
        <div className="t3-section t3-profile">
          <h3 className="t3-main-title">PROFILE</h3>
          <p className="t3-text-content">{data.profile}</p>
        </div>

        {/* Work Experience Section */}
        <div className="t3-section t3-experience">
          <h3 className="t3-main-title">WORK EXPERIENCE</h3>
          {parseExperience(data.experience).map((job, index) => (
            <div key={index} className="t3-experience-item">
              <p className="t3-exp-header">
                <strong>{job.company} / {job.title}</strong>
                <span>{job.date}</span>
              </p>
              <ul className="t3-exp-bullets">
                {job.bulletPoints.map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>• {bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* References Section */}
        <div className="t3-section t3-references">
          <h3 className="t3-main-title">REFERENCE</h3> {/* Singular "REFERENCE" as per image */}
          <div className="t3-references-grid">
            {parseReferences(data.references).map((pair, index) => (
                <React.Fragment key={index}>
                    {pair.ref1 && (
                        <div className="t3-reference-item">
                            <p><strong>{pair.ref1.name}</strong></p>
                            <p>{pair.ref1.org} / {pair.ref1.role}</p>
                            <p>Phone: {pair.ref1.phone}</p>
                            <p>Email: {pair.ref1.email}</p>
                        </div>
                    )}
                    {pair.ref2 && (
                        <div className="t3-reference-item">
                            <p><strong>{pair.ref2.name}</strong></p>
                            <p>{pair.ref2.org} / {pair.ref2.role}</p>
                            <p>Phone: {pair.ref2.phone}</p>
                            <p>Email: {pair.ref2.email}</p>
                        </div>
                    )}
                </React.Fragment>
            ))}
          </div>
        </div>

      </div> {/* End Right Column */}

    </div>
  );
};

export default Template3;