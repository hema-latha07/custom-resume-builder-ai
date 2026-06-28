// src/pages/DownloadExport.jsx

import React, { useRef } from "react";
import { Link } from "react-router-dom";
import html2pdf from "html2pdf.js";

// Import all template components
import Template1 from "./Template1";
import Template2 from "./Template2";
import Template3 from "./Template3";
import Template4 from "./Template4";
import Template5 from "./Template5";
import Template6 from "./Template6";
import Template7 from "./Template7";
import Template8 from "./Template8";
import Template9 from "./Template9";
import Template10 from "./Template10";
import Template11 from "./Template11";
import Template12 from "./Template12";

// Import template data from LivePreview.jsx
import TEMPLATES_DATA from "./LivePreview";

// Import CSS for styling
import "./download.css";

// Map template names to their components
const templateMap = {
  "Template 1": Template1,
  "Template 2": Template2,
  "Template 3": Template3,
  "Template 4": Template4,
  "Template 5": Template5,
  "Template 6": Template6,
  "Template 7": Template7,
  "Template 8": Template8,
  "Template 9": Template9,
  "Template 10": Template10,
  "Template 11": Template11,
  "Template 12": Template12,
};

// Map template names to their default data
const DEFAULT_DATA_MAP = {
  "Template 1": TEMPLATES_DATA.TEMPLATE_1_DATA,
  "Template 2": TEMPLATES_DATA.TEMPLATE_2_DATA,
  "Template 3": TEMPLATES_DATA.TEMPLATE_3_DATA,
  "Template 4": TEMPLATES_DATA.TEMPLATE_4_DATA,
  "Template 5": TEMPLATES_DATA.TEMPLATE_5_DATA,
  "Template 6": TEMPLATES_DATA.TEMPLATE_6_DATA,
  "Template 7": TEMPLATES_DATA.TEMPLATE_7_DATA,
  "Template 8": TEMPLATES_DATA.TEMPLATE_8_DATA,
  "Template 9": TEMPLATES_DATA.TEMPLATE_9_DATA,
  "Template 10": TEMPLATES_DATA.TEMPLATE_10_DATA,
  "Template 11": TEMPLATES_DATA.TEMPLATE_11_DATA,
  "Template 12": TEMPLATES_DATA.TEMPLATE_12_DATA,
};

const DownloadExportPage = () => {
  // Ref to store all template preview elements
  const previewRefs = useRef({});

  // Function to download a template as PDF
  const handleDownload = (templateName) => {
    const element = previewRefs.current[templateName];
    if (!element) return;

    const opt = {
      margin: 0,
      filename: `${DEFAULT_DATA_MAP[templateName].name.replace(/\s/g, "_")}_resume.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  };

  const templateList = Object.keys(templateMap);

  return (
    <div className="download-export-page">
      <h1>Download / Export Hub</h1>

      {/* Section: Resume Templates */}
      <h2>Resume Templates</h2>
      <div className="download-grid">
        {templateList.map((name, idx) => {
          const TemplateComponent = templateMap[name];
          return (
            <div className="download-card" key={idx}>
              <h3>{name}</h3>
              <div
                className="template-preview-small"
                ref={(el) => (previewRefs.current[name] = el)}
              >
                {/* Render template preview with default data */}
                <TemplateComponent data={DEFAULT_DATA_MAP[name]} />
              </div>
              <button onClick={() => handleDownload(name)}>Download PDF</button>
            </div>
          );
        })}
      </div>

      {/* Section: Cover Letter */}
      <h2>Cover Letter</h2>
      <div className="download-card cover-letter-card">
        <p>Generate and download your cover letter.</p>
        <Link to="/cover-letter" className="download-all-btn">
          Go to Cover Letter Generator
        </Link>
      </div>

      {/* CTA to start customizing resumes */}
      <div className="download-all-section">
        <Link to="/templates" className="download-all-btn">
          Create / Customize More Resumes
        </Link>
      </div>
    </div>
  );
};

export default DownloadExportPage;
