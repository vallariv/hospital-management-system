import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, UserPlus } from 'lucide-react';
import axios from 'axios';
import '../styles/Login.css';

const Register = () => {
    const navigate = useNavigate();

    // Register State
    const [formData, setFormData] = useState({
        fname: '',
        lname: '',
        email: '',
        contact: '',
        password: '',
        cpassword: '',
        gender: 'Male'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.cpassword) {
            alert('Passwords do not match');
            return;
        }

        try {
            const res = await axios.post('/api/register_patient', formData);

            if (res.data.success) {
                alert('Registration successful! Please login.');
                navigate('/login');
            } else {
                alert(res.data.message || 'Registration failed');
            }
        } catch (error) {
            console.error(error);
            alert('Error registering. Please try again.');
        }
    };

    return (
        <div className="login-container">
            {/* Left Panel - Brand */}
            <div className="login-brand-panel">
                <div className="brand-header">
                    <div className="brand-logo-icon"><Heart size={28} fill="white" /></div>
                    <span className="brand-name">MediCore</span>
                </div>

                <div className="brand-content">
                    <h1 className="brand-title">Join Our Community</h1>
                    <p className="brand-subtitle">
                        Create an account to easily book appointments, access your medical records, and stay connected with your healthcare providers.
                    </p>
                </div>

                <div className="brand-footer">
                    <p>2026 MediCore HMS. All rights reserved.</p>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="login-form-panel">
                <div className="login-form-container" style={{ maxWidth: '500px' }}>
                    <div className="login-header">
                        <h2 className="login-title">Create an Account</h2>
                        <p className="login-subtitle">Sign up as a new patient</p>
                    </div>

                    <div className="role-selector-card">
                        <form className="login-form" onSubmit={handleRegister}>
                            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div className="form-group-login">
                                    <label className="form-label">First Name</label>
                                    <input
                                        type="text"
                                        name="fname"
                                        className="form-input-login"
                                        placeholder="John"
                                        value={formData.fname}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group-login">
                                    <label className="form-label">Last Name</label>
                                    <input
                                        type="text"
                                        name="lname"
                                        className="form-input-login"
                                        placeholder="Doe"
                                        value={formData.lname}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group-login">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input-login"
                                    placeholder="john.doe@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group-login">
                                <label className="form-label">Phone Contact</label>
                                <input
                                    type="text"
                                    name="contact"
                                    className="form-input-login"
                                    placeholder="1234567890"
                                    value={formData.contact}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group-login" style={{ flexDirection: 'row', gap: '20px', alignItems: 'center' }}>
                                <label className="form-label" style={{ marginBottom: 0 }}>Gender:</label>
                                <div style={{ display: 'flex', gap: '15px' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        <input type="radio" name="gender" value="Male" checked={formData.gender === 'Male'} onChange={handleChange} /> Male
                                    </label>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        <input type="radio" name="gender" value="Female" checked={formData.gender === 'Female'} onChange={handleChange} /> Female
                                    </label>
                                </div>
                            </div>

                            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div className="form-group-login">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        className="form-input-login"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group-login">
                                    <label className="form-label">Confirm Password</label>
                                    <input
                                        type="password"
                                        name="cpassword"
                                        className="form-input-login"
                                        placeholder="••••••••"
                                        value={formData.cpassword}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn-login-submit" style={{ marginTop: '10px' }}>
                                Register Account
                            </button>
                        </form>
                    </div>

                    <div className="register-link">
                        Already have an account? <Link to="/login">Sign in here</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
