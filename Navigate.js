import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import all your page components
import Welcome from './Welcome';
import Home from './Home';
import Login from './Login';
import Signup from './Signup';
import Mainn from './Mainn'; // Assuming this is your main app page
import Lost from './Lost'; // Added the new Lost item component
import Found from './Found'; // Added the new Found item component
import Claim from './Claim'; // Added the new Claim item component

const AppNavigator = () => {
    return (
        <Router>
            <Routes>
                {/* 1. Welcome Page is the default starting point */}
                <Route path="/" element={<Welcome />} />

                {/* 2. Navigates here when "Start" is clicked */}
                <Route path="/home" element={<Home />} />

                {/* 3. Navigates here when "Get Started" is clicked */}
                <Route path="/login" element={<Login />} />

                {/* 4. Navigates here when user clicks "Sign Up" from Login */}
                <Route path="/signup" element={<Signup />} />

                {/* 5. Navigates here after successful Login */}
                <Route path="/mainn" element={<Mainn />} />

                {/* 6. Navigates here to report a lost item */}
                <Route path="/lost" element={<Lost />} />

                {/* 7. Navigates here to report a found item */}
                <Route path="/found" element={<Found />} />

                {/* 8. Navigates here to claim an item */}
                <Route path="/claim" element={<Claim />} />
            </Routes>
        </Router>
    );
};

export default AppNavigator;
