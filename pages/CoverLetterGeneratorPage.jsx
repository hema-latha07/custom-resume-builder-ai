// src/pages/CoverLetterGeneratorPage.jsx

import React, { useState, useRef } from 'react';
import CoverLetterForm from '../components/coverLetter/CoverLetterForm';
import CoverLetterPreview from '../components/coverLetter/CoverLetterPreview';
// Assuming generateCoverLetterAPI is in exportUtils:
import { generateCoverLetterAPI } from '../lib/exportUtils'; 
import "./coverletter.css"; 

const CoverLetterGeneratorPage = () => {
  // 1. State Management
  const [formData, setFormData] = useState({
    userName: '',
    jobTitle: '',
    companyName: '',
    recipientName: '',
    keyPoints: '',
    tone: 'Professional',
  });
  const [coverLetterText, setCoverLetterText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const letterRef = useRef(null); 

  // Helper to fix capitalization errors from the AI
  const capitalizeSentence = (text) => {
    if (!text) return '';
    const firstChar = text.charAt(0).toUpperCase();
    return firstChar + text.slice(1);
  };
  
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleLetterEdit = (e) => {
      setCoverLetterText(e.target.value);
  };

  // 3. Core Logic (API Call with Formatting Fixes)
  const generateLetter = async () => {
    if (!formData.userName || !formData.jobTitle || !formData.companyName || !formData.keyPoints) {
      alert('Please fill in all fields marked with an asterisk (*).');
      return;
    }

    setIsGenerating(true);
    setCoverLetterText('');
    try {
      let generatedText = await generateCoverLetterAPI(formData);
      
      // FIX 1: Strip Markdown bolding characters (**)
      generatedText = generatedText.replace(/\*\*/g, ''); 
      
      // FIX 2: Apply capitalization fix and trim
      setCoverLetterText(capitalizeSentence(generatedText).trim());

    } catch (error) {
      console.error("Error generating cover letter:", error);
      alert("Failed to generate letter. Please check your network or API connection.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="clg-page-container">
      
      <header className="clg-header">
        
        <h1 className="clg-title">
          <span className="clg-title-text">
            AI Cover Letter Builder
          </span>
        </h1>
        
        <p className="clg-subtitle">Generate, customize, and download your perfect cover letter.</p>
      </header>

      <div className="clg-main-grid">
        
        <div>
          <CoverLetterForm 
            formData={formData} 
            onFormChange={handleFormChange}
            onGenerate={generateLetter}
            isGenerating={isGenerating}
          />
        </div>

        <div>
          <CoverLetterPreview
            coverLetterText={coverLetterText}
            letterRef={letterRef}
            formData={formData}
            onLetterEdit={handleLetterEdit}
          />
        </div>
      </div>
    </div>
  );
};

export default CoverLetterGeneratorPage;
