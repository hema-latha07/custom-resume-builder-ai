// src/components/Footer.js
import React from "react";
import { Link } from "react-router-dom";
import "./footer.css"; // optional

function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 CustomResume. All Rights Reserved.</p>
      <div className="footer-links">
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/privacy">Privacy Policy</Link>
      </div>
    </footer>
  );
}

export default Footer;
