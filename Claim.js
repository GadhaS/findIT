import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Claim.css';

const Claim = () => {
    const navigate = useNavigate();

    // Form state definition
    const [formData, setFormData] = useState({
        itemReference: '',
        contactName: '',
        contactEmail: '',
        contactPhone: '',
        claimProof: ''
    });

    // Modal state
    const [showModal, setShowModal] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitting Claim Request:", formData);

        // Show success modal
        setShowModal(true);
    };

    const closeModalAndNavigate = () => {
        setShowModal(false);
        navigate('/mainn');
    };

    return (
        <div className="claim-page-container">
            <div className="claim-card">
                <div className="claim-header">
                    <h1 className="claim-title">Is This Yours?</h1>
                    <p className="claim-subtitle">Provide details to verify ownership and claim your item.</p>
                </div>

                <form className="claim-form" onSubmit={handleSubmit}>

                    {/* Row 1: Item Reference */}
                    <div className="input-group">
                        <label htmlFor="itemReference">1. Which item are you claiming?</label>
                        <input
                            type="text"
                            id="itemReference"
                            name="itemReference"
                            placeholder="e.g., The Casio Calculator found in Library"
                            value={formData.itemReference}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    {/* Row 2: Contact Information */}
                    <div className="form-row">
                        <div className="input-group">
                            <label htmlFor="contactName">2. Your Full Name</label>
                            <input
                                type="text"
                                id="contactName"
                                name="contactName"
                                placeholder="e.g., John Doe"
                                value={formData.contactName}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="contactPhone">3. Your Phone No.</label>
                            <input
                                type="tel"
                                id="contactPhone"
                                name="contactPhone"
                                placeholder="e.g., 9876543210"
                                value={formData.contactPhone}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Row 3: Proof of Ownership */}
                    <div className="input-group" style={{ marginTop: '0.5rem' }}>
                        <label htmlFor="claimProof">4. Proof of Ownership</label>
                        <textarea
                            id="claimProof"
                            name="claimProof"
                            placeholder="Please provide specific, unlisted details about the item (e.g., a scratch on the back, wallpaper on the lock screen, what's inside the wallet, serial number, etc.)"
                            value={formData.claimProof}
                            onChange={handleInputChange}
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="claim-submit-btn">
                        Submit Claim Request
                    </button>
                </form>

                <div className="back-to-dashboard">
                    <span onClick={() => navigate('/mainn')}>← Back to Welcome Dashboard</span>
                </div>
            </div>

            {/* Custom Modal Popup (renders directly in React tree when true) */}
            <div className={`custom-claim-popup-overlay ${showModal ? 'show' : ''}`} style={{ display: showModal ? 'flex' : 'none' }}>
                <div className="custom-claim-popup-box">
                    <div className="claim-popup-icon-container">
                        <span>✓</span>
                    </div>
                    <div className="claim-popup-message">Your claim request has been placed successfully! The finder will contact you.</div>
                    <button className="claim-popup-btn" onClick={closeModalAndNavigate}>Got It!</button>
                </div>
            </div>

        </div>
    );
};

export default Claim;
