import React from "react";
import { Link } from "react-router-dom";
import "../styles/Welcome.css";

const Welcome = () => {
  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <div className="welcome-logo-container">
          {/* SVG reflecting the user's uploaded logo */}
          <svg
            viewBox="0 0 200 200"
            className="welcome-logo-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Brown Circle Background */}
            <circle cx="100" cy="100" r="90" fill="#75513f" />

            {/* Steam lines */}
            <path
              d="M70,80 Q65,70 75,60 T70,40 M85,82 Q80,72 90,62 T85,42 M100,80 Q95,70 105,60 T100,40"
              fill="none"
              stroke="#333"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Stick/Spoon */}
            <path
              d="M135,45 L85,100"
              fill="none"
              stroke="#fff"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M140,50 L90,105"
              fill="none"
              stroke="#fff"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M136,44 Q142,38 144,48 L92,107 L85,100 Z"
              fill="#fff"
            />

            {/* Bowl */}
            <path
              d="M45,95 Q45,125 60,125 L140,125 Q155,125 155,95 Z"
              fill="none"
              stroke="#fff"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Bowl content / Inner lid */}
            <ellipse cx="100" cy="95" rx="55" ry="10" fill="#fff" />
            <ellipse cx="100" cy="95" rx="55" ry="10" fill="none" stroke="#fff" strokeWidth="4" />
          </svg>
        </div>

        <h1 className="welcome-title">Cookee</h1>
        <p className="welcome-subtitle">
          Your Ultimate Culinary Companion
        </p>
        
        <div className="welcome-description">
          <p>
            Welcome to <strong>Cookee</strong>! We believe that cooking is more than just making food—it's about sharing love, culture, and creativity.
          </p>
          <p>
            Whether you are discovering new global cuisines, managing your daily meals, or sharing your own secret recipes, <strong>Cookee</strong> brings food lovers together in one place.
          </p>
        </div>

        <div className="welcome-actions">
          <Link to="/signup" className="welcome-btn primary">
            Get Started
          </Link>
          <Link to="/login" className="welcome-btn secondary">
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
