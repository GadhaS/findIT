import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Lost.css';

const Lost = () => {
    const navigate = useNavigate();

    // Form state definition
    const [formData, setFormData] = useState({
        itemName: '',
        category: '',
        description: '',
        location: '',
        dateLost: '',
        contact: '',
        image: null
    });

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

        // Log the submitted data (could be sent to an API here)
        console.log("Submitting Lost Item Report:", formData);

        // Requested Success Popup
        alert('Your Lost Item has been reported succesfully');

        // Optionally navigate back to Dashboard after success
        navigate('/mainn');
    };

    return (
        <div className="lost-page-container">
            <div className="lost-card">
                <div className="lost-header">
                    <h1 className="lost-title">Oops! Lost Something?</h1>
                    <p className="lost-subtitle">Don't Worry, we'll help you find it.</p>
                </div>

                <form className="lost-form" onSubmit={handleSubmit}>

                    {/* Row 1: Item Name and Category */}
                    <div className="form-row">
                        <div className="input-group">
                            <label htmlFor="itemName">1. Item Name</label>
                            <input
                                type="text"
                                id="itemName"
                                name="itemName"
                                placeholder="e.g., Blue Tupperware Bottle"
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
                                <option value="electronics">Electronics</option>
                                <option value="keys">Keys / Wallets</option>
                                <option value="documents">ID Cards / Documents</option>
                                <option value="stationary">Books / Stationary</option>
                                <option value="clothing">Clothing / Accessories</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 2: Description */}
                    <div className="input-group">
                        <label htmlFor="description">3. Description</label>
                        <textarea
                            id="description"
                            name="description"
                            placeholder="e.g., It has a Batman sticker on the front and a scratched lid."
                            value={formData.description}
                            onChange={handleInputChange}
                            required
                        ></textarea>
                    </div>

                    {/* Row 3: Location and Date */}
                    <div className="form-row">
                        <div className="input-group">
                            <label htmlFor="location">4. Location Lost</label>
                            <input
                                type="text"
                                id="location"
                                name="location"
                                placeholder="e.g., Block B Cafeteria, Table 3"
                                value={formData.location}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="dateLost">5. Date Lost</label>
                            <input
                                type="date"
                                id="dateLost"
                                name="dateLost"
                                value={formData.dateLost}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Row 4: Contact and File Upload */}
                    <div className="form-row">
                        <div className="input-group">
                            <label htmlFor="contact">6. Contact Information</label>
                            <input
                                type="text"
                                id="contact"
                                name="contact"
                                placeholder="e.g., Phone number or Email"
                                value={formData.contact}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="image">7. Upload Image (Optional)</label>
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
                    </div>

                    <button type="submit" className="lost-submit-btn">
                        Submit Report
                    </button>
                </form>

                <div className="back-to-dashboard">
                    <span onClick={() => navigate('/mainn')}>← Back to Welcome Dashboard</span>
                </div>
            </div>
        </div>
    );
};

export default Lost;