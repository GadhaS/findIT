import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Found.css';

const Found = () => {
    const navigate = useNavigate();

    // Form state definition
    const [formData, setFormData] = useState({
        itemName: '',
        category: '',
        description: '',
        locationFound: '',
        itemStoredAt: '',
        dateFound: '',
        contact: '',
        image: null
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

    const handleFileChange = (e) => {
        setFormData({
            ...formData,
            image: e.target.files[0]
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitting Found Item Report:", formData);

        // Show success modal
        setShowModal(true);
    };

    const closeModalAndNavigate = () => {
        setShowModal(false);
        navigate('/mainn');
    };

    return (
        <div className="found-page-container">
            <div className="found-card">
                <div className="found-header">
                    <h1 className="found-title">Awesome! You Found Something?</h1>
                    <p className="found-subtitle">Thank you for helping someone recover their belongings!</p>
                </div>

                <form className="found-form" onSubmit={handleSubmit}>

                    {/* Row 1: Item Name and Category */}
                    <div className="form-row">
                        <div className="input-group">
                            <label htmlFor="itemName">1. Item Name</label>
                            <input
                                type="text"
                                id="itemName"
                                name="itemName"
                                placeholder="e.g., Casio Calculator or Car Keys"
                                value={formData.itemName}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="category">2. Category</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                required
                            >
                                <option value="" disabled>Select a category</option>
                                <option value="electronics">Electronics (Phone, Laptop, Calculator)</option>
                                <option value="keys">Keys / Wallets</option>
                                <option value="documents">ID Cards / Documents</option>
                                <option value="stationary">Books / Stationary / Bottles</option>
                                <option value="clothing">Clothing / Accessories</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 2: Description */}
                    <div className="input-group">
                        <label htmlFor="description">3. Description of Condition</label>
                        <textarea
                            id="description"
                            name="description"
                            placeholder="e.g., Left side screen is slightly cracked, has a black case on it. Try not to give away every single unique detail to prevent false claims."
                            value={formData.description}
                            onChange={handleInputChange}
                            required
                        ></textarea>
                    </div>

                    {/* Row 3: Location Found and Item Storage */}
                    <div className="form-row">
                        <div className="input-group">
                            <label htmlFor="locationFound">4. Exact Location Found</label>
                            <input
                                type="text"
                                id="locationFound"
                                name="locationFound"
                                placeholder="e.g., Library 2nd floor, beside the printers"
                                value={formData.locationFound}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="itemStoredAt">5. Where is the item kept now?</label>
                            <input
                                type="text"
                                id="itemStoredAt"
                                name="itemStoredAt"
                                placeholder="e.g., Handed over to Admin Office or I have it with me"
                                value={formData.itemStoredAt}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Row 4: Date Found and Contact */}
                    <div className="form-row">
                        <div className="input-group">
                            <label htmlFor="dateFound">6. Date Found</label>
                            <input
                                type="date"
                                id="dateFound"
                                name="dateFound"
                                value={formData.dateFound}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="contact">7. Your Contact Info</label>
                            <input
                                type="text"
                                id="contact"
                                name="contact"
                                placeholder="e.g., Phone No. / Email / Hostel Room No."
                                value={formData.contact}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Row 5: Image Upload */}
                    <div className="input-group">
                        <label htmlFor="image">8. Upload Image of Item (Optional but highly recommended)</label>
                        <div className="file-upload-wrapper">
                            <input
                                type="file"
                                id="image"
                                name="image"
                                accept="image/*"
                                onChange={handleFileChange}
                            />
                        </div>
                    </div>

                    <button type="submit" className="found-submit-btn">
                        Submit Found Report
                    </button>
                </form>

                <div className="back-to-dashboard">
                    <span onClick={() => navigate('/mainn')}>← Back to Welcome Dashboard</span>
                </div>
            </div>

            {/* Custom Modal Popup (renders directly in React tree when true) */}
            <div className={`custom-found-popup-overlay ${showModal ? 'show' : ''}`} style={{ display: showModal ? 'flex' : 'none' }}>
                <div className="custom-found-popup-box">
                    <div className="found-popup-icon-container">
                        <span>✓</span>
                    </div>
                    <div className="found-popup-message">Thank you! Your Found Item has been reported successfully!</div>
                    <button className="found-popup-btn" onClick={closeModalAndNavigate}>Great!</button>
                </div>
            </div>

        </div>
    );
};

export default Found;
