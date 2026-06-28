// src/pages/Template5.jsx
import React from 'react';
import './template5.css'; 

const Template5 = ({ data }) => {
  // Helper to split text by line breaks
  const parseLines = (text) => text.split('\n').map(item => item.trim()).filter(item => item !== '');
  // Helper to split hobbies by comma
  const parseCommaList = (text) => text.split(',').map(item => item.trim()).filter(item => item !== '');

  // Specific parser for timeline sections (Education/Experience)
  // Assumes each entry is separated by \n\n, and the content is Date\nTitle\nDescription
  const parseTimeline = (text) => {
    const entries = text.split('\n\n').filter(s => s.trim() !== '');
    return entries.map(entry => {
      const lines = entry.split('\n').map(line => line.trim()).filter(line => line !== '');
      const date = lines[0] || '';
      const title = lines[1] || '';
      const description = lines.slice(2).join(' ') || '';
      
      const dateParts = date.split(' - ');
      return {
          start: dateParts[0] || '',
          end: dateParts[1] || '',
          title: title,
          description: description
      };
    });
  };
    
  // --- Static data for skills proficiency dots (Since input is just a list) ---
  // In a real app, the user would input skill and a level (1-5).
  // Here we hardcode a fixed level (e.g., 4 dots) for visual representation.
  const SKILL_LEVEL = 4; // Max 5 dots

  return (
    <div className="template-5-layout">
        {/* Background Wave Effect */}
        <div className="t5-wave-top"></div>
        <div className="t5-wave-side"></div>
      
        {/* HEADER: Name and Title */}
        <div className="t5-header-name">
            <h1 className="t5-name">{data.name.toUpperCase()}</h1>
            <p className="t5-job-title">GRAPHIC DESINER</p> {/* Static title for now */}
        </div>

        {/* LEFT COLUMN: Sidebar */}
        <div className="t5-sidebar">
            
            {/* Profile Picture */}
            <div className="t5-profile-circle">
                <div className="t5-profile-pic"></div>
            </div> 

            {/* Contact Section */}
            <div className="t5-section t5-contact">
                <h3 className="t5-sidebar-title-invisible">CONTACT</h3>
                <p className="t5-contact-item"><span>✉️</span> {data.email}</p>
                <p className="t5-contact-item"><span>📞</span> {data.phone}</p>
                <p className="t5-contact-item"><span>📍</span> Longstret 123 Privince, Country 01234</p>
                <p className="t5-contact-item"><span>🌐</span> {data.portfolio_url}</p>
            </div>

            {/* Skills Section */}
            <div className="t5-section t5-skills">
                <h3 className="t5-sidebar-title">SKILLS</h3>
                <ul className="t5-skills-list">
                    {parseLines(data.skills).map((skill, index) => (
                        <li key={index}>
                            <span>{skill}</span>
                            <div className="t5-skill-dots">
                                {[...Array(5)].map((_, dotIndex) => (
                                    <span key={dotIndex} className={dotIndex < SKILL_LEVEL ? 'filled' : 'empty'}></span>
                                ))}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Hobbies Section */}
            <div className="t5-section t5-hobbies">
                <h3 className="t5-sidebar-title">HOBBIES</h3>
                <p className="t5-hobbies-text">{parseCommaList(data.hobbies).join(' | ')}</p>
            </div>
        </div> {/* End Left Column */}
      
        {/* RIGHT COLUMN: Main Content */}
        <div className="t5-main-content">
            
            {/* About Me (Profile) Section */}
            <div className="t5-section t5-profile">
                <div className="t5-main-title-box">ABOUT ME</div>
                <p className="t5-text-content">{data.profile}</p>
            </div>

            {/* Education Section */}
            <div className="t5-section t5-education">
                <div className="t5-main-title-box">EDUCATION</div>
                <div className="t5-timeline">
                    {parseTimeline(data.education).map((item, index) => (
                        <div key={index} className="t5-timeline-item">
                            <div className="t5-timeline-date">
                                <span>{item.start}</span>
                                <span>{item.end}</span>
                            </div>
                            <div className="t5-timeline-content">
                                <p className="t5-timeline-title">{item.title}</p>
                                <p className="t5-timeline-description">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Experience Section */}
            <div className="t5-section t5-experience">
                <div className="t5-main-title-box">EXPERIENCE</div>
                <div className="t5-timeline">
                    {parseTimeline(data.experience).map((item, index) => (
                        <div key={index} className="t5-timeline-item">
                            <div className="t5-timeline-date">
                                <span>{item.start}</span>
                                <span>{item.end}</span>
                            </div>
                            <div className="t5-timeline-content">
                                <p className="t5-timeline-title">{item.title}</p>
                                <p className="t5-timeline-description">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div> {/* End Right Column */}

        {/* Footer */}
        <div className="t5-footer">
            WWW.HELPSHARED.COM
        </div>

    </div>
  );
};

export default Template5;