// src/pages/ContactApp.jsx

import React, { useState } from "react";
import "./contact.css";

const ContactApp = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ loading: false, success: null, message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, message: "" });

    // Basic client-side validation
    if (!form.name || !form.email || !form.message) {
      setStatus({ loading: false, success: false, message: "Please fill all fields." });
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({ loading: false, success: true, message: "Message sent — thank you!" });
        setForm({ name: "", email: "", message: "" }); // clear form
      } else {
        setStatus({ loading: false, success: false, message: data.message || "Send failed." });
      }
    } catch (err) {
      console.error("Contact request failed:", err);
      setStatus({ loading: false, success: false, message: "Server error. Try later." });
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-content">
        <h1 className="contact-title">Get in Touch</h1>
        <p className="contact-text">
          Have questions, feedback, or need support? We’d love to hear from you!
          Fill out the form below or reach us through our social channels.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              name="name"
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="contact-btn" disabled={status.loading}>
            {status.loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        {status.message && (
          <p className={`contact-status ${status.success ? "success" : "error"}`}>
            {status.message}
          </p>
        )}

        <div className="contact-info">
          <div className="info-card">
            <h2>📧 Email</h2>
            <p>support@resumebuilder.com</p>
          </div>
          <div className="info-card">
            <h2>📍 Location</h2>
            <p>Chennai, India</p>
          </div>
          <div className="info-card">
            <h2>🌐 Website</h2>
            <p>www.resumebuilder.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactApp;
