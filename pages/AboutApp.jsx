import React from "react";
import "./about.css";

const AboutApp = () => {
  return (
    <div className="about-page">
      <div className="about-content">
        <h1 className="about-title">About Our Resume Builder</h1>
        <p className="about-text">
          Our Resume Builder helps you create a professional, polished, and impactful resume
          in minutes. Whether you’re a student or a professional, we provide AI-powered
          suggestions and modern templates to make your profile stand out.
        </p>

        <div className="about-features">
          <div className="about-card">
            <h2>⚡ Easy Customization</h2>
            <p>
              Choose from multiple templates and personalize your resume effortlessly.
            </p>
          </div>

          <div className="about-card">
            <h2>🧠 AI-Powered Suggestions</h2>
            <p>
              Get intelligent recommendations for skills, summaries, and achievements.
            </p>
          </div>

          <div className="about-card">
            <h2>💾 Instant Download</h2>
            <p>
              Download your resume instantly in high-quality PDF format.
            </p>
          </div>
        </div>

        <p className="about-footer">
          Build your future with our AI-powered Resume Builder today!
        </p>
      </div>
    </div>
  );
};

export default AboutApp;
