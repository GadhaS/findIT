import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would add real authentication logic later
        console.log("Logging in with", username, password);

        // Navigate to mainn page on successful login
        navigate('/mainn', { state: { username } });
    };

    return (
        <div className="login-page-container">
            <div className="bg-glow-effect-login"></div>

            <div className="login-card">
                <div className="login-header">
                    <div className="login-logo">
                        <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="50" cy="50" r="45" fill="#E0F2F5" stroke="#0077FF" strokeWidth="4" />
                            <path d="M62 62 L 78 78" stroke="#0052FF" strokeWidth="8" strokeLinecap="round" />
                            <circle cx="45" cy="45" r="22" fill="#D2EBF0" stroke="#0077FF" strokeWidth="6" />
                            <circle cx="45" cy="45" r="8" fill="#0052FF" />
                            <path d="M25 25 L30 15 L35 25 L45 30 L35 35 L30 45 L25 35 L15 30 Z" fill="#00A3FF" opacity="0.8" />
                        </svg>
                    </div>
                    <h1 className="login-title">Welcome Back!</h1>
                    <p className="login-subtitle">Please enter your details to sign in</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="forgot-password">
                        <a href="#forgot">Forgot password?</a>
                    </div>

                    <button type="submit" className="login-submit-btn">
                        Sign In
                    </button>
                </form>

                <div className="signup-prompt">
                    Don't have an account?
                    {/* Using a button styled as a link, or an onClick on a span to prevent default # hash jumping */}
                    <span
                        style={{ color: '#0077FF', fontWeight: '800', cursor: 'pointer', marginLeft: '0.5rem' }}
                        onClick={() => navigate('/signup')}
                    >
                        Sign up
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Login;
