// src/components/coverLetter/CoverLetterPreview.jsx

import React from 'react';
import DownloadActions from './DownloadActions';

const CoverLetterPreview = ({ coverLetterText, letterRef, formData, onLetterEdit }) => {
    
    // Function to split the raw text by newlines and wrap each segment in a <p> tag.
    // This is crucial for maintaining readability and correct structure in the PDF export.
    const renderContent = (text) => {
        if (!text) {
            return (
                <p className="clg-placeholder">
                    Your generated cover letter will appear here.
                </p>
            );
        }

        // Split the text by double newlines to treat them as distinct paragraphs
        // Use single newline as fallback if double newlines aren't found, but maintain structure
        const paragraphs = text.split('\n\n').map(p => p.trim()).filter(p => p.length > 0);
        if (paragraphs.length === 0) {
             paragraphs.push(text.trim()); // Fallback for single block of text
        }
        
        return paragraphs.map((paragraph, index) => (
            <p key={index} className="clg-preview-paragraph">
                {paragraph}
            </p>
        ));
    };

    return (
        <div className="clg-card">
            <h2 className="clg-preview-header">2. Review & Download</h2>
            
            {/* This is the visually scrollable area in the browser. 
              The height restriction is in coverletter.css (.clg-preview-area).
              We are removing the ref from this scrollable wrapper. 
            */}
            <div className="clg-preview-area">
                
                {/* CRITICAL FIX: The ref is now placed on this inner container. 
                  This container must NOT be the element with fixed height/overflow 
                  to ensure the PDF capture tool sees the full height of the content.
                  We also use a content-editable div to allow in-browser editing.
                */}
                <div 
                    ref={letterRef} 
                    className="clg-preview-textarea-display"
                    contentEditable={true}
                    onInput={(e) => onLetterEdit({ target: { value: e.currentTarget.textContent } })}
                >
                    {renderContent(coverLetterText)}
                </div>

            </div>

            <DownloadActions letterRef={letterRef} formData={formData} />
        </div>
    );
};

export default CoverLetterPreview;
