import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Welcome.css';

// Passing a navigate function prop so the welcome page can trigger router changes if needed
const Welcome = () => {
    const navigate = useNavigate();

    return (
        <div className="welcome-page-wrapper">
            {/* Background Glow Effect */}
            <div className="bg-glow-effect"></div>

            <div className="welcome-card-content">
                <div className="brand-logo-container">
                    {/* Updated Powder Blue Logo */}
                    <svg className="findit-logo-svg" width="110" height="110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" fill="#E0F2F5" stroke="#0077FF" strokeWidth="4" />
                        <path d="M62 62 L 78 78" stroke="#0052FF" strokeWidth="8" strokeLinecap="round" />
                        <circle cx="45" cy="45" r="22" fill="#D2EBF0" stroke="#0077FF" strokeWidth="6" />
                        <circle cx="45" cy="45" r="8" fill="#0052FF" />
                        <path d="M25 25 L30 15 L35 25 L45 30 L35 35 L30 45 L25 35 L15 30 Z" fill="#00A3FF" opacity="0.8" />
                    </svg>
                </div>

                <h1 className="findit-app-title">findIT</h1>

                {/* The shortened punchy subtitle */}
                <p className="findit-app-subtitle" style={{ fontSize: '1.6rem', lineHeight: '1.4', color: '#1a3f7a', marginBottom: '3.5rem' }}>
                    Find what you lost, Return what you found
                </p>

                <div className="start-btn-container">
                    {/* Navigate to Home page when clicked */}
                    <button className="findit-start-btn" onClick={() => navigate('/home')}>
                        Start
                        <span className="btn-arrow">→</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Welcome;
