import React from "react";
import { useNavigate } from "react-router-dom";
import "./template.css";

const templates = Array.from({ length: 12 }, (_, i) => ({
  name: `Template ${ i + 1}`,
  image: `/templates/template${i + 1}.jpg`,
}));

const Templateselector = () => {
  const navigate = useNavigate();

  const handleSelect = (template) => {
    navigate("/builder", { state: { template } });
  };

  const goToCustomize = () => {
    navigate("/customize");
  };

  return (
    <div className="template-container">
      <div className="top-bar">
        <h1 className="template-heading">Choose Your Resume Template</h1>
        <button className="customize-btn" onClick={goToCustomize}>
          Customize Your Own Template
        </button>
      </div>

      <div className="template-grid">
        {templates.map((template, index) => (
          <div className="template-card" key={index}>
            <img
              src={template.image}
              alt={template.name}
              className="template-img"
            />
            <h3>{template.name}</h3>
            <button className="use-btn" onClick={() => handleSelect(template)}>
              Use Template
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Templateselector;

