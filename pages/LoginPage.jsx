import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import FormInput from "../components/FormInput";
import Button from "../components/Button";
import { motion } from "framer-motion";

/**
 * LoginPage with real API call to backend
 * Expects backend endpoint: POST /api/login
 * Body: { email, password }
 * Response: { success: boolean, name: string }
 */
const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill in all fields!");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      // Call your backend API
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      setIsLoading(false);

      if (data.success) {
        // Save the user's name and optionally a token
        localStorage.setItem("userName", data.name);
        localStorage.setItem("userEmail", email);

        // Redirect to dashboard
        navigate("/dashboard");
      } else {
        setError(data.message || "Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setIsLoading(false);
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div className="login-container">
      <motion.div
        className="login-box"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Welcome Back 👋</h1>
        <p>Login to your Resume Builder account</p>

        <form onSubmit={handleSubmit}>
          <FormInput
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />

          <FormInput
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />

          {error && <p className="error-message">{error}</p>}

          <Button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? "Logging In..." : "Log In"}
          </Button>
        </form>

        <p className="signup-text">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
        <Link to="/">← Back to Home</Link>
      </motion.div>
    </div>
  );
};

export default LoginPage;
