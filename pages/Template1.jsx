// src/pages/Template1.jsx
import React from 'react';
import './template1.css'; 

// This component receives the resume data and displays it in the Template 1 layout.
const Template1 = ({ data }) => {
  // Helper to safely split multi-line/comma-separated text into list items
  const parseList = (text) => text.split(',').map(item => item.trim()).filter(item => item !== '');

  return (
    <div className="template-1-layout">
      
      {/* Top Header Section */}
      <div className="t1-header-container">
          {/* Profile Picture Placeholder */}
          <div className="t1-profile-pic-placeholder"></div> 
          
          <div className="header-text">
              <h1 className="t1-name">{data.name.toUpperCase()}</h1>
              <p className="t1-title">GRAPHIC DESIGNER</p> {/* Static title, can be made dynamic later */}
          </div>
      </div>
      
      {/* Main Content Area (Two Columns) */}
      <div className="t1-main-content">
        
        {/* LEFT COLUMN: Sidebar (Darker Section) */}
        <div className="t1-sidebar">
          
          {/* CONTACT Section - Using emojis as icons */}
          <div className="t1-section t1-contact">
            <h3 className="t1-section-title">CONTACT</h3>
            <p className="t1-contact-item">📞 {data.phone}</p>
            <p className="t1-contact-item">✉️ {data.email}</p>
            <p className="t1-contact-item">📍 Your street, City, Country</p>
          </div>

          {/* LANGUAGE Section */}
          <div className="t1-section t1-languages">
            <h3 className="t1-section-title">LANGUAGE</h3>
            <ul className="t1-list">
              {parseList(data.languages).map((lang, index) => (
                <li key={index}>{lang}</li>
              ))}
            </ul>
          </div>
          
          {/* SKILLS Section */}
          <div className="t1-section t1-skills">
            <h3 className="t1-section-title">SKILLS</h3>
            <ul className="t1-list">
              {parseList(data.skills).map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          </div>

          {/* HOBBIES Section */}
          <div className="t1-section t1-hobbies">
            <h3 className="t1-section-title">HOBBIES</h3>
            <div className="t1-hobbies-icons">
               {/* Display first four hobbies as emojis/icons */}
               {parseList(data.hobbies).slice(0, 4).map((hobby, index) => (
                   <span key={index} className="t1-hobby-icon">
                       {index === 0 && '✈️'}
                       {index === 1 && '📸'}
                       {index === 2 && '🎵'}
                       {index === 3 && '🏋️'}
                       {/* You'd use image/icon components here in a real app */}
                   </span>
               ))}
            </div>
          </div>

        </div>
        
        {/* RIGHT COLUMN: Main Body (Lighter Section) */}
        <div className="t1-body">
          
          {/* PROFILE Section */}
          <div className="t1-section t1-profile">
            <h3 className="t1-section-title t1-right-title">PROFILE</h3>
            <p className="t1-content t1-pre-formatted">{data.profile}</p>
          </div>

          {/* EDUCATION Section */}
          <div className="t1-section t1-education">
            <h3 className="t1-section-title t1-right-title">EDUCATION</h3>
            <div className="t1-content t1-pre-formatted">{data.education}</div>
          </div>

          {/* EXPERIENCE Section */}
          <div className="t1-section t1-experience">
            <h3 className="t1-section-title t1-right-title">EXPERIENCE</h3>
            <div className="t1-content t1-pre-formatted">{data.experience}</div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="t1-footer">
        <p>WWW.HELPSHARED.COM</p>
      </div>
    </div>
  );
};

export default Template1;