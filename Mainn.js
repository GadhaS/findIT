import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Mainn.css';

const Mainn = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const username = location.state?.username || 'Student';

    return (
        <div className="mainn-page-container">
            <header className="mainn-header">
                <div className="mainn-logo">
                    <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" fill="#E0F2F5" stroke="#0077FF" strokeWidth="4" />
                        <path d="M62 62 L 78 78" stroke="#0052FF" strokeWidth="8" strokeLinecap="round" />
                        <circle cx="45" cy="45" r="22" fill="#D2EBF0" stroke="#0077FF" strokeWidth="6" />
                        <circle cx="45" cy="45" r="8" fill="#0052FF" />
                        <path d="M25 25 L30 15 L35 25 L45 30 L35 35 L30 45 L25 35 L15 30 Z" fill="#00A3FF" opacity="0.8" />
                    </svg>
                    <h2>findIT</h2>
                </div>

                <div className="user-profile-section">
                    <span className="welcome-user-text">Hello, {username}!</span>
                    <button className="logout-btn" onClick={() => navigate('/login')}>Logout</button>
                </div>
            </header>

            <main className="mainn-content-layout">
                <div className="mainn-welcome-box">
                    <h1 className="mainn-title">Welcome</h1>
                    <p className="mainn-subtitle">What would you like to do today?</p>
                </div>

                <div className="dashboard-action-cards">
                    {/* Option 1: Report Lost Item */}
                    <div className="action-card report-lost" onClick={() => console.log('Navigate to report lost')}>
                        <div className="card-icon-container">
                            <span>🔍</span>
                        </div>
                        <h3 className="card-title">Lost Something?</h3>
                        <p className="card-description">Did you lose something? Create a listing so others can help you find it.</p>
                    </div>

                    {/* Option 2: Report Found Item */}
                    <div className="action-card report-found" onClick={() => console.log('Navigate to report found')}>
                        <div className="card-icon-container">
                            <span>🤝</span>
                        </div>
                        <h3 className="card-title">Found Something?</h3>
                        <p className="card-description">Found an item on campus? Help it find its way back home.</p>
                    </div>

                    {/* Option 3: Claim Item */}
                    <div className="action-card claim-item" onClick={() => console.log('Navigate to claim item')}>
                        <div className="card-icon-container">
                            <span>✨</span>
                        </div>
                        <h3 className="card-title">Claim Item</h3>
                        <p className="card-description">Browse through reported found items to claim what belongs to you.</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Mainn;
