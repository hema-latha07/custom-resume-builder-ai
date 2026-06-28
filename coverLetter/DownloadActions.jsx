import React from 'react';
import html2pdf from 'html2pdf.js';

const DownloadActions = ({ letterRef, formData }) => {
    
    // Helper function to sanitize a string for use in a filename
    const sanitizeFilename = (str, fallback = 'unknown') => {
        // Ensure str is treated as a string before trimming
        const cleanStr = String(str || '').trim();
        
        // If the cleaned string is empty, use the provided fallback
        if (!cleanStr) return fallback;
        
        return cleanStr.toLowerCase()
                  .replace(/[^a-z0-9\s]/g, '') // Remove special characters
                  .replace(/\s+/g, '_'); // Replace spaces with underscores
    };

    const handleDownloadPdf = () => {
        if (!letterRef.current) {
            console.error('Letter content reference is missing.');
            return;
        }

        // --- Filename Generation Logic (The Fix) ---
        // 1. Safely extract values, defaulting to an empty string
        const user = formData.fullName || '';
        const company = formData.companyName || '';

        // 2. Sanitize and prepare filename parts
        // Use 'applicant' as a fallback if the full name is missing/empty
        const userPart = sanitizeFilename(user, 'applicant');
        // Use 'company' as a fallback if the company name is missing/empty
        const companyPart = sanitizeFilename(company, 'company');

        // 3. Construct the filename
        const filename = `${userPart}_coverletter_${companyPart}.pdf`;
        
        // -------------------------------------------

        const pdfOptions = {
            margin: 0.5,
            filename: filename,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, logging: true, useCORS: true },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        // Use the ref pointing to the document-styled div
        html2pdf().set(pdfOptions).from(letterRef.current).save();
    };

    const handleCopyText = () => {
        if (letterRef.current) {
            // Use the text content of the editable div
            const textToCopy = letterRef.current.textContent;
            
            // Check for clipboard access, falling back to execCommand
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    console.log('Text copied to clipboard successfully!');
                }).catch(err => {
                    console.error('Could not copy text using clipboard API: ', err);
                    fallbackCopyTextToClipboard(textToCopy);
                });
            } else {
                fallbackCopyTextToClipboard(textToCopy);
            }
        }
    };

    const fallbackCopyTextToClipboard = (text) => {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        // Avoid scrolling to bottom
        textArea.style.position = "fixed"; 
        textArea.style.opacity = "0"; 
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            console.log('Text copied to clipboard using fallback!');
        } catch (err) {
            console.error('Fallback: Oops, unable to copy', err);
        }
        document.body.removeChild(textArea);
    }

    return (
        <div className="clg-btn-actions">
            <button 
                className="clg-btn-pdf" 
                onClick={handleDownloadPdf}
                title="Download the formatted cover letter as a PDF file"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text-2 mr-2"><path d="M4 22h16a2 2 0 0 0 2-2V7.5L14.5 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2Z"/><path d="M14 2v6h6"/><path d="M10 13H8"/><path d="M16 13h-2"/><path d="M16 17h-6"/></svg>
                Download PDF
            </button>
            <button 
                className="clg-btn-copy" 
                onClick={handleCopyText}
                title="Copy the letter text to your clipboard"
            >
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy mr-2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                Copy Text
            </button>
        </div>
    );
};

export default DownloadActions;
