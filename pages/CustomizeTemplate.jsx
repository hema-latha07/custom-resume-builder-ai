// src/pages/CustomizeTemplate.jsx

import React, { useState } from "react";
import html2pdf from "html2pdf.js";
import "../styles/customize.css";

const CustomizeTemplate = ({ formData = {}, resumeRef }) => {
  const [localFormData, setLocalFormData] = useState({
    ...formData,
    skills: formData.skills || [],
    experience: formData.experience || [],
    education: formData.education || [],
    hobbies: formData.hobbies || [],
    summary: formData.summary || "",
    bgColor: "#ffffff",
    textColor: "#333333",
    accentColor: "#4CAF50",
  });
  const [isDownloading, setIsDownloading] = useState(false);

  const handleChange = (field, value) => {
    setLocalFormData({ ...localFormData, [field]: value });
  };

  const handleArrayChange = (section, index, value) => {
    const updated = [...(localFormData[section] || [])];
    updated[index] = value;
    setLocalFormData({ ...localFormData, [section]: updated });
  };

  const addItem = (section) => {
    const updated = [...(localFormData[section] || []), ""];
    setLocalFormData({ ...localFormData, [section]: updated });
  };

  const removeItem = (section, index) => {
    const updated = [...(localFormData[section] || [])];
    updated.splice(index, 1);
    setLocalFormData({ ...localFormData, [section]: updated });
  };

  const sanitizeFilename = (name) =>
    name ? name.replace(/[<>:"/\\|?*]+/g, "_") : "My_Resume";

  const handleDownload = () => {
    if (!resumeRef?.current) return;
    setIsDownloading(true);

    const element = resumeRef.current;

    const options = {
      margin: 0,
      filename: `${sanitizeFilename(localFormData.name)}_Resume.pdf`,
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(options).from(element).save().finally(() => {
      setIsDownloading(false);
    });
  };

  return (
    <div className="customize-container">
      <div className="customize-header">
        <h1>🎨 Customize Your Resume</h1>
        <p>Update your details, colors, and download a professional resume PDF.</p>
      </div>

      <div className="customize-body">
        {/* Sidebar - Editable Fields */}
        <div className="customize-sidebar">
          <h2>Personal Info</h2>
          <input
            type="text"
            value={localFormData.name}
            placeholder="Your Name"
            onChange={(e) => handleChange("name", e.target.value)}
          />
          <input
            type="email"
            value={localFormData.email}
            placeholder="Email"
            onChange={(e) => handleChange("email", e.target.value)}
          />
          <input
            type="text"
            value={localFormData.phone}
            placeholder="Phone"
            onChange={(e) => handleChange("phone", e.target.value)}
          />

          <h2>Summary / Objective</h2>
          <textarea
            rows={3}
            value={localFormData.summary}
            placeholder="Write a short summary or career objective"
            onChange={(e) => handleChange("summary", e.target.value)}
          />

          {/* Dynamic Sections */}
          {["skills", "experience", "education", "hobbies"].map((section) => (
            <div key={section}>
              <h2>{section.charAt(0).toUpperCase() + section.slice(1)}</h2>
              {localFormData[section]?.map((item, i) => (
                <div key={i} className="skill-row">
                  <input
                    type="text"
                    value={item}
                    placeholder={`${section.slice(0, -1)} ${i + 1}`}
                    onChange={(e) => handleArrayChange(section, i, e.target.value)}
                  />
                  <button type="button" onClick={() => removeItem(section, i)}>❌</button>
                </div>
              ))}
              <button type="button" onClick={() => addItem(section)} className="add-skill-btn">
                ➕ Add {section.slice(0, -1)}
              </button>
            </div>
          ))}

          {/* Color Pickers */}
          <h2>Customize Colors</h2>
          <div>
            <label>Background Color:</label>
            <input
              type="color"
              value={localFormData.bgColor}
              onChange={(e) => handleChange("bgColor", e.target.value)}
            />
          </div>
          <div>
            <label>Text Color:</label>
            <input
              type="color"
              value={localFormData.textColor}
              onChange={(e) => handleChange("textColor", e.target.value)}
            />
          </div>
          <div>
            <label>Accent Color (Headings):</label>
            <input
              type="color"
              value={localFormData.accentColor}
              onChange={(e) => handleChange("accentColor", e.target.value)}
            />
          </div>

          <button
            className="download-btn"
            onClick={handleDownload}
            disabled={isDownloading}
          >
            {isDownloading ? "Generating PDF..." : "Download PDF"}
          </button>
        </div>

        {/* Live Preview */}
        <div
          className="customize-preview"
          ref={resumeRef}
          style={{
            backgroundColor: localFormData.bgColor,
            color: localFormData.textColor,
          }}
        >
          <div className="resume-content">
            <h1 className="resume-name">{localFormData.name}</h1>
            <p className="resume-contact">{localFormData.email} | {localFormData.phone}</p>

            {localFormData.summary && (
              <>
                <h2 style={{ color: localFormData.accentColor }}>Summary</h2>
                <p>{localFormData.summary}</p>
              </>
            )}

            {["skills", "experience", "education", "hobbies"].map((section) => (
              localFormData[section]?.length > 0 && (
                <div key={section}>
                  <h2 style={{ color: localFormData.accentColor }}>
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </h2>
                  <ul>
                    {localFormData[section].map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizeTemplate;

