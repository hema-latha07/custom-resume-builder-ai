// src/components/FormBuilder.jsx
import React from 'react';

// Maps a field name to its label and input type/description
const FIELD_MAP = {
  // --- Common/Core Resume Fields ---
  name: { label: "Your Name", type: 'text' },
  email: { label: "Email Address", type: 'email' },
  phone: { label: "Phone", type: 'text' },
  profile: { label: "Profile Summary (Paragraph)", type: 'textarea' },
  education: { label: "Education (Use line breaks for structure)", type: 'textarea' },
  experience: { label: "Experience (Use line breaks for structure)", type: 'textarea' },
  skills: { label: "Skills (List skills on separate lines)", type: 'textarea' },
  
  // --- Template 1 Specific Fields ---
  languages: { label: "Languages (List on separate lines)", type: 'textarea' },
  hobbies: { label: "Hobbies (List on separate lines)", type: 'textarea' },

  // --- Future/Other Fields (add these now so they are available later) ---
  references: { label: "References", type: 'textarea' }, 
  portfolio_url: { label: "Portfolio URL", type: 'text' }, 
  social_links: { label: "Social Links", type: 'textarea' }, 
};

const FormBuilder = ({ resumeData, handleInputChange, requiredFields }) => {
  return (
    <div className="form-fields">
      {requiredFields.map((fieldName) => {
        const fieldConfig = FIELD_MAP[fieldName];
        if (!fieldConfig) return null; // Safety check

        // Determines if we render an <input> or a <textarea>
        const InputComponent = fieldConfig.type === 'textarea' ? 'textarea' : 'input';
        
        return (
          <React.Fragment key={fieldName}>
            <label className="input-label" htmlFor={fieldName}>
              {fieldConfig.label}:
            </label>
            <InputComponent
              id={fieldName}
              name={fieldName}
              type={fieldConfig.type}
              value={resumeData[fieldName] || ''} 
              onChange={handleInputChange}
              className={fieldConfig.type === 'textarea' ? 'form-textarea' : 'form-input'}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default FormBuilder;