// src/pages/HomePage.js
import React from "react";
import { Link } from "react-router-dom";
import "./home.css";
import { User, FileText, Layout, Sparkles, Settings, Info, Mail } from "lucide-react";
import Footer from "../components/Footer";

const features = [
  { icon: <User />, title: "Login", link: "/login" },
  { icon: <FileText />, title: "Templates", link: "/templates" },
  { icon: <Sparkles />, title: "Live Preview", link: "/builder" },
  { icon: <Layout />, title: "Cover Letter", link: "/coverletter" },
  { icon: <Settings />, title: "Dashboard", link: "/dashboard" },
  { icon: <Info />, title: "About", link: "/about" },
  { icon: <Mail />, title: "Contact", link: "/contact" },
];

const stats = [
  { number: "100+", label: "Templates Ready" },
  { number: "5000+", label: "Resumes Created" },
  { number: "AI Powered", label: "Smart Suggestions" },
];

function HomePage() {
  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>Build Your Professional Resume</h1>
          <p>Create, customize, and download your resume with ease. Stand out to recruiters instantly.</p>
          <Link to="/login" className="cta-btn">
            Get Started
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <h2>{stat.number}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-grid">
          {features.map((feature, index) => (
            <Link to={feature.link} className="feature-card" key={index}>
              <div className="icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default HomePage;
