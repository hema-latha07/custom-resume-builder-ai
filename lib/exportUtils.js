// src/lib/exportUtils.js

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Helper function to handle PDF download
export const handleDownloadPDF = (letterRef, filename) => {
    if (!letterRef.current) {
        console.error("Ref is missing for PDF generation.");
        return;
    }

    const input = letterRef.current;
    
    // Use html2canvas to render the element to a canvas
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      
      // Add image to PDF. Note: This handles basic content, for very long letters 
      // you would need more advanced multi-page logic.
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeight);
      pdf.save(filename + '.pdf');
    });
};

// Helper function to copy text to the clipboard
export const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
        .then(() => alert('Cover letter copied to clipboard!'))
        .catch(err => console.error('Could not copy text: ', err));
};


// ----------------------------------------------------
// PLACEHOLDER API CLIENT: REPLACE THIS WITH YOUR REAL BACKEND CALL
// ----------------------------------------------------
export const generateCoverLetterAPI = async (data) => {
  const prompt = `Write a ${data.tone} cover letter for the job title: "${data.jobTitle}" at "${data.companyName}". 
  Address it to "${data.recipientName || 'Hiring Team'}". 
  The applicant is "${data.userName}". 
  The letter must highlight the following key points: "${data.keyPoints}". 
  Keep it concise and professional, and structure it with proper greetings, body paragraphs, and a closing.`;

  console.log("Simulating AI generation with Prompt:", prompt);
  
  // Simulate API delay (e.g., calling your server which calls the Gemini API)
  await new Promise(resolve => setTimeout(resolve, 3000)); 

  // Mocked response content
  return `
Dear ${data.recipientName || 'Hiring Team'},

I am writing to express my strong interest in the **${data.jobTitle}** position at **${data.companyName}**. With my background in [relevant field] and a track record of driving success, I am eager to contribute to your team.

My qualifications align well with this opportunity, particularly my ability to:
- **${data.keyPoints.split(/[,\n]/).filter(p => p.trim())[0] || 'A relevant skill or achievement.'}**
- **${data.keyPoints.split(/[,\n]/).filter(p => p.trim())[1] || 'A significant project result.'}**

I am excited by the prospect of working at ${data.companyName} and believe my dedication to [mention a relevant company value or industry goal] would make me an ideal fit.

Thank you for your time and consideration. I look forward to hearing from you.

Sincerely,
${data.userName}
`;
};