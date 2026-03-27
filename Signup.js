import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

const Signup = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Here you would add real registration logic later
        console.log("Signing up with", email, phone);

        // After signup completion, go back to login page
        navigate('/login');
    };

    return (
        <div className="signup-page-container">
            <div className="bg-glow-effect-signup"></div>

            <div className="signup-card">
                <div className="signup-header">
                    <div className="signup-logo">
                        <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="50" cy="50" r="45" fill="#E0F2F5" stroke="#0077FF" strokeWidth="4" />
                            <path d="M62 62 L 78 78" stroke="#0052FF" strokeWidth="8" strokeLinecap="round" />
                            <circle cx="45" cy="45" r="22" fill="#D2EBF0" stroke="#0077FF" strokeWidth="6" />
                            <circle cx="45" cy="45" r="8" fill="#0052FF" />
                            <path d="M25 25 L30 15 L35 25 L45 30 L35 35 L30 45 L25 35 L15 30 Z" fill="#00A3FF" opacity="0.8" />
                        </svg>
                    </div>
                    <h1 className="signup-title">Create Account</h1>
                    <p className="signup-subtitle">Join the findIT community today</p>
                </div>

                <form className="signup-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email ID</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your college email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            placeholder="Enter your phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="new-password">Password</label>
                        <input
                            type="password"
                            id="new-password"
                            placeholder="Create password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="confirm-password">Confirm Password</label>
                        <input
                            type="password"
                            id="confirm-password"
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="signup-submit-btn">
                        Sign Up
                    </button>
                </form>

                <div className="login-prompt">
                    Already have an account?
                    {/* Navigate back to login page */}
                    <span
                        style={{ color: '#0077FF', fontWeight: '800', cursor: 'pointer', marginLeft: '0.5rem' }}
                        onClick={() => navigate('/login')}
                    >
                        Sign In
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Signup;
