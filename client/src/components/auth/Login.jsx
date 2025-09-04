// src/components/auth/Login.jsx
import React, { useState } from "react";
import "./auth.css";

const Login = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login with email:", email);
    // TODO: call your backend API for email login
  };

  const handleGithubLogin = () => {
    window.location.href = "http://localhost:5000/auth/github"; 
    // 👆 replace with your backend GitHub auth route
  };

  return (
    <div className="register-bg">
      <h1 className="register-title">Personal Finance Management System</h1>

      <div className="register-container">
        <h2 className="register-heading">Welcome Back</h2>
        <p className="register-subheading">Login to continue to your app</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="register-input"
            placeholder="email@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="register-btn">
            Sign in with email
          </button>
        </form>

        <div className="register-divider">
          <span>or continue with</span>
        </div>

        <button className="register-google-btn" onClick={handleGithubLogin}>
          {/* GitHub logo with pure CSS-friendly SVG */}
          <svg
            className="register-google-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="black"
          >
            <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.94.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.35-1.3-1.71-1.3-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.23-1.27-5.23-5.64 0-1.25.45-2.27 1.19-3.07-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.17a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.48 3.17-1.17 3.17-1.17.63 1.59.23 2.77.11 3.06.74.8 1.19 1.82 1.19 3.07 0 4.38-2.69 5.34-5.25 5.63.42.36.79 1.1.79 2.22 0 1.6-.01 2.88-.01 3.27 0 .31.21.68.8.56A10.51 10.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
          </svg>
          GitHub
        </button>

        <p className="register-policy">
          By clicking continue, you agree to our
          <a href="#" className="register-link">Terms of Service</a> and
          <a href="#" className="register-link">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
};

export default Login;
