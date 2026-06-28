// src/components/coverLetter/CoverLetterForm.jsx

import React from 'react';

const CoverLetterForm = ({ formData, onFormChange, onGenerate, isGenerating }) => {
  return (
    <div className="clg-card"> 
      <h2>1. Input Details</h2>
      
      <div className="clg-input-group">
        <input type="text" name="userName" placeholder="Your Full Name *" value={formData.userName} onChange={onFormChange} className="clg-form-control" required/>
        <input type="text" name="jobTitle" placeholder="Job Title Applying For *" value={formData.jobTitle} onChange={onFormChange} className="clg-form-control" required/>
      </div>

      <div className="clg-input-group">
        <input type="text" name="companyName" placeholder="Company Name *" value={formData.companyName} onChange={onFormChange} className="clg-form-control" required/>
        <input type="text" name="recipientName" placeholder="Hiring Manager/Recipient Name (Optional)" value={formData.recipientName} onChange={onFormChange} className="clg-form-control"/>
      </div>

      <div className="mb-4">
        <textarea name="keyPoints" placeholder="List your 3-5 key achievements/skills (e.g., 'Led team of 4', 'Reduced load time by 30%'). Separate with commas or new lines. *" value={formData.keyPoints} onChange={onFormChange} rows="4" className="clg-form-control-textarea" required></textarea>
      </div>

      <div className="mb-6">
        <label className="clg-label">Desired Tone:</label> 
        <select name="tone" value={formData.tone} onChange={onFormChange} className="clg-form-control-select">
          <option value="Professional">Professional</option>
          <option value="Enthusiastic">Enthusiastic</option>
          <option value="Formal">Formal</option>
          <option value="Creative">Creative</option>
        </select>
      </div>
      
      <button onClick={onGenerate} disabled={isGenerating} className="clg-btn-primary">
        {isGenerating ? 'Generating...' : '✍️ Generate Cover Letter'}
      </button>
    </div>
  );
};

export default CoverLetterForm;