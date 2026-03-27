import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-page-container">
            <header className="home-header">
                <div className="home-logo">
                    <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" fill="#E0F2F5" stroke="#0077FF" strokeWidth="4" />
                        <path d="M62 62 L 78 78" stroke="#0052FF" strokeWidth="8" strokeLinecap="round" />
                        <circle cx="45" cy="45" r="22" fill="#D2EBF0" stroke="#0077FF" strokeWidth="6" />
                        <circle cx="45" cy="45" r="8" fill="#0052FF" />
                        <path d="M25 25 L30 15 L35 25 L45 30 L35 35 L30 45 L25 35 L15 30 Z" fill="#00A3FF" opacity="0.8" />
                    </svg>
                    <h2>findIT</h2>
                </div>
                <nav className="home-nav-links">
                    {/* Also navigate to login from nav bar */}
                    <button className="nav-btn" onClick={() => navigate('/login')}>Login / Signup</button>
                </nav>
            </header>

            <main className="main-content-layout">
                {/* About section containing only the paragraph and Get Started button */}
                <section className="about-section">
                    <h1 className="about-title">Welcome to findIT</h1>
                    <p className="about-description">
                        FindIt is a friendly platform created for our college community where students can report items they’ve lost or things they’ve found around campus. If you’ve misplaced something in places like the library, classroom, or canteen, you can post it here, and if someone finds it, they can share the details too. By bringing all lost and found reports in one place, FindIt helps students reconnect with their belongings quickly and easily.
                    </p>

                    {/* Navigate to Login page when clicked */}
                    <button className="get-started-btn" onClick={() => navigate('/login')}>
                        Get Started!
                    </button>
                </section>
            </main>
        </div>
    );
};

export default Home;
